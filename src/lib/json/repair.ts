import { jsonrepair, JSONRepairError } from "jsonrepair";
import { diffChars } from "diff";
import type { RepairChange, RepairResult } from "./types";
import { parseJson } from "./parse";
import { extractJsonFromAiOutput, isTruncatedJson } from "./ai-extract";

/** jsonrepair doesn't document handling JS-only constants, so we normalize them ourselves first. */
function normalizeJsConstants(text: string): string {
  return text.replace(/\bNaN\b|\bundefined\b|-?\bInfinity\b/g, "null");
}

/** Python-style constants outside strings (common in model output) → JSON. Returns null when there were none. */
function normalizePythonConstants(text: string): string | null {
  const map: Record<string, string> = { True: "true", False: "false", None: "null" };
  let out = "";
  let changed = false;
  let inString: string | null = null;
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (inString) {
      out += char;
      if (char === "\\") {
        out += text[i + 1] ?? "";
        i++;
      } else if (char === inString) inString = null;
      continue;
    }
    if (char === '"' || char === "'") {
      inString = char;
      out += char;
      continue;
    }
    const word = /^(True|False|None)\b/.exec(text.slice(i, i + 6));
    if (word && !/[\w$]/.test(text[i - 1] ?? "")) {
      out += map[word[1]];
      i += word[1].length - 1;
      changed = true;
      continue;
    }
    out += char;
  }
  return changed ? out : null;
}

function classifyChange(before: string, after: string): string {
  if (before === "" && /^["\]}\s]+$/.test(after) && /[\]}]/.test(after)) {
    return "Closed the unfinished string, arrays and objects at the end";
  }
  if (before === "'" && after === '"') return "Converted a single quote to a double quote";
  if (before === "," && after === "") return "Removed a trailing comma";
  if (before === "" && after === ",") return "Added a missing comma";
  if (before === "" && after === ":") return 'Added a missing colon';
  if (before === "" && (after === "}" || after === "]")) return `Added a missing closing "${after}"`;
  if (/^[A-Za-z_]\w*$/.test(before) && after.startsWith('"') && after.endsWith('"')) {
    return "Quoted an unquoted key or value";
  }
  if (before === "" && after === '"') return "Added a quote around an unquoted key or value";
  if (before === '"' && after === "") return "Removed a stray quote";
  if (before.length > 0 && after.length === 0) return `Removed "${before}"`;
  if (before.length === 0 && after.length > 0) return `Added "${after}"`;
  return `Changed "${before}" to "${after}"`;
}

function summarizeChanges(before: string, after: string): RepairChange[] {
  const changes = diffChars(before, after);
  const result: RepairChange[] = [];
  for (let i = 0; i < changes.length; i++) {
    const change = changes[i];
    if (!change.removed && !change.added) continue;
    const next = changes[i + 1];
    if (change.removed && next?.added) {
      result.push({ description: classifyChange(change.value, next.value), before: change.value, after: next.value });
      i++;
    } else if (change.removed) {
      result.push({ description: classifyChange(change.value, ""), before: change.value, after: "" });
    } else {
      result.push({ description: classifyChange("", change.value), before: "", after: change.value });
    }
  }
  return groupRepeats(result);
}

/** "Converted a single quote to a double quote" ×6 → one entry with a count. */
function groupRepeats(changes: RepairChange[]): RepairChange[] {
  const counts = new Map<string, number>();
  for (const change of changes) counts.set(change.description, (counts.get(change.description) ?? 0) + 1);
  const seen = new Set<string>();
  const grouped: RepairChange[] = [];
  for (const change of changes) {
    if (seen.has(change.description)) continue;
    seen.add(change.description);
    const count = counts.get(change.description) ?? 1;
    grouped.push(count > 1 ? { ...change, description: `${change.description} (×${count})` } : change);
  }
  return grouped;
}

function note(description: string): RepairChange {
  return { description, before: "", after: "" };
}

/**
 * Repairs JSON, first pulling it out of AI-style output (code fences, surrounding prose,
 * escaped strings, several blocks). `blockIndex` picks which extracted block to repair.
 */
export function repairJson(text: string, blockIndex = 0): RepairResult {
  const extraction = extractJsonFromAiOutput(text);
  const blocks = extraction?.blocks ?? [];
  const index = Math.min(Math.max(blockIndex, 0), Math.max(blocks.length - 1, 0));
  const source = blocks.length > 0 ? blocks[index] : text;
  const extractionNotes = (extraction?.notes ?? []).map(note);
  const truncated = blocks.length > 0 ? extraction!.truncated[index] : isTruncatedJson(text);
  const blockInfo = blocks.length > 1 ? { blocks: blocks.map((block) => block.slice(0, 80)), blockIndex: index } : {};

  const pythonNormalized = normalizePythonConstants(source);
  const preRepair = pythonNormalized ?? source;
  if (pythonNormalized) extractionNotes.push(note("Converted Python values (True, False, None) to JSON (true, false, null)"));
  const normalized = normalizeJsConstants(preRepair);
  try {
    const repairedText = jsonrepair(normalized);
    const parsed = parseJson(repairedText);
    if (!parsed.valid || parsed.value === undefined) {
      return { success: false, changes: extractionNotes, error: "The repaired text is still not valid JSON.", ...blockInfo };
    }
    const changes = [...extractionNotes, ...summarizeChanges(preRepair, repairedText)];
    if (truncated) {
      const closedIndex = changes.findIndex((change) => change.description.startsWith("Closed the unfinished"));
      if (closedIndex !== -1) changes.splice(closedIndex, 1);
      changes.push(
        note("The JSON was cut off before it ended (for example, the model hit its output limit). Unfinished strings, arrays and objects were closed; anything after the cut is missing.")
      );
    }
    return {
      success: true,
      repairedText,
      value: parsed.value,
      changes,
      fromAiOutput: extractionNotes.length > 0,
      ...blockInfo,
    };
  } catch (error) {
    const message = error instanceof JSONRepairError ? error.message : "Could not automatically repair this JSON.";
    return { success: false, changes: extractionNotes, error: message, ...blockInfo };
  }
}
