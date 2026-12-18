import { jsonrepair } from "jsonrepair";

/**
 * Pulls JSON out of text as it comes back from AI chats and APIs: markdown code fences,
 * prose before/after the JSON, several JSON blocks in one answer, JSON wrapped in a string,
 * and output cut off mid-stream. Runs before `jsonrepair`, which turns prose + JSON into a
 * junk array instead of extracting the JSON.
 */
export interface AiExtraction {
  /** Candidate JSON texts, in the order they appear. Empty when nothing was extracted. */
  blocks: string[];
  /** Plain-language notes on what was stripped, shared by every block. */
  notes: string[];
  /** True when a block (or the fence around it) ends before its JSON is closed. */
  truncated: boolean[];
}

const INVISIBLE = /[\uFEFF\u200B\u200C\u200D\u2060]/g;
const FENCE = /```[ \t]*([\w+-]*)[^\n]*\n([\s\S]*?)(```|$)/g;
const JSON_FENCE_LANGS = new Set(["", "json", "jsonc", "json5", "jsonl", "js", "javascript", "ts", "typescript", "python", "py"]);

/** Index just past the bracket that closes the one at `start`, or -1 if the text ends first. Skips brackets inside strings. */
function findBalancedEnd(text: string, start: number): number {
  const stack: string[] = [];
  let inString: string | null = null;
  for (let i = start; i < text.length; i++) {
    const char = text[i];
    if (inString) {
      if (char === "\\") i++;
      else if (char === inString) inString = null;
      continue;
    }
    if (char === '"' || char === "'") inString = char;
    else if (char === "{" || char === "[") stack.push(char === "{" ? "}" : "]");
    else if (char === "}" || char === "]") {
      if (stack.pop() !== char) return -1;
      if (stack.length === 0) return i + 1;
    }
  }
  return -1;
}

function isUnbalanced(text: string): boolean {
  const trimmed = text.trim();
  const first = trimmed.search(/[{[]/);
  if (first === -1) return false;
  return findBalancedEnd(trimmed, first) === -1;
}

/** A balanced span counts as JSON if it parses, or repairs and looks like data (has a quote or colon), so "[INFO]" or "[1]" in prose is skipped. */
function looksLikeJsonSpan(span: string): boolean {
  try {
    JSON.parse(span);
    return true;
  } catch {
    if (!/["':]/.test(span)) return false;
    try {
      jsonrepair(span);
      return true;
    } catch {
      return false;
    }
  }
}

function describeOutside(text: string): string {
  const oneLine = text.trim().replace(/\s+/g, " ");
  return oneLine.length > 48 ? `${oneLine.slice(0, 45)}…` : oneLine;
}

function extractFromFences(text: string): AiExtraction | null {
  const blocks: string[] = [];
  const truncated: boolean[] = [];
  let outside = "";
  let lastEnd = 0;
  let sawUnclosedFence = false;
  let fenceLang = "";

  for (const match of text.matchAll(FENCE)) {
    const [whole, lang, body, closing] = match;
    const index = match.index ?? 0;
    outside += text.slice(lastEnd, index);
    lastEnd = index + whole.length;
    if (!JSON_FENCE_LANGS.has(lang.toLowerCase())) continue;
    const trimmed = body.trim();
    if (!/^[{["]/.test(trimmed)) continue;
    blocks.push(trimmed);
    fenceLang ||= lang;
    const unclosed = closing === "";
    if (unclosed) sawUnclosedFence = true;
    truncated.push(unclosed || isUnbalanced(trimmed));
  }
  if (blocks.length === 0) return null;
  outside += text.slice(lastEnd);

  const notes = [`Removed the markdown code fence (\`\`\`${fenceLang})`];
  if (outside.trim()) notes.push(`Removed the text around the code block ("${describeOutside(outside)}")`);
  if (blocks.length > 1) notes.push(`Found ${blocks.length} JSON code blocks in this answer`);
  if (sawUnclosedFence) notes.push("The code block was never closed, so the answer was probably cut off");
  return { blocks, notes, truncated };
}

function extractFromProse(text: string): AiExtraction | null {
  const blocks: string[] = [];
  const truncated: boolean[] = [];
  let firstStart = -1;
  let lastEnd = -1;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (char !== "{" && char !== "[") continue;
    const end = findBalancedEnd(text, i);
    if (end === -1) {
      // Unclosed from here to the end: treat as cut-off output, but only if it looks like data.
      const rest = text.slice(i).trim();
      if (/["':]/.test(rest)) {
        blocks.push(rest);
        truncated.push(true);
        if (firstStart === -1) firstStart = i;
        lastEnd = text.length;
      }
      break;
    }
    const span = text.slice(i, end);
    if (looksLikeJsonSpan(span)) {
      blocks.push(span);
      truncated.push(false);
      if (firstStart === -1) firstStart = i;
      lastEnd = end;
      i = end - 1;
    }
  }
  if (blocks.length === 0) return null;

  const before = text.slice(0, firstStart);
  const after = text.slice(lastEnd);
  const between = blocks.length > 1;
  if (!before.trim() && !after.trim() && !between) return null;

  const notes: string[] = [];
  if (before.trim()) notes.push(`Removed the text before the JSON ("${describeOutside(before)}")`);
  if (after.trim()) notes.push(`Removed the text after the JSON ("${describeOutside(after)}")`);
  if (between) notes.push(`Found ${blocks.length} separate JSON values in this text`);
  return { blocks, notes, truncated };
}

function extractFromString(text: string): AiExtraction | null {
  const trimmed = text.trim();
  if (!trimmed.startsWith('"')) return null;
  try {
    const inner = JSON.parse(trimmed);
    if (typeof inner === "string" && /^\s*[{[]/.test(inner)) {
      return {
        blocks: [inner.trim()],
        notes: ["Unwrapped JSON that was sent as an escaped string (common in tool-call arguments)"],
        truncated: [isUnbalanced(inner)],
      };
    }
  } catch {
    // Not a complete JSON string.
  }
  return null;
}

export function extractJsonFromAiOutput(input: string): AiExtraction | null {
  const text = input.replace(INVISIBLE, "");
  const extraction = extractFromFences(text) ?? extractFromString(text) ?? extractFromProse(text);
  if (extraction) {
    if (text.length !== input.length) extraction.notes.unshift("Removed invisible characters (byte-order mark or zero-width spaces)");
    return extraction;
  }
  return null;
}

/** Cheap check for the toolbar hint: code fences, or text that doesn't start like JSON but contains a JSON-looking object or array. */
export function looksLikeAiOutput(text: string): boolean {
  const trimmed = text.trim();
  if (!trimmed) return false;
  if (trimmed.includes("```")) return true;
  return !/^[{["\d\-tfn]/.test(trimmed) && /[{[][\s\S]*["':]/.test(trimmed);
}

export { isUnbalanced as isTruncatedJson };
