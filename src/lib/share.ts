import type { HistoryPayload } from "@/lib/history";

/**
 * Share links keep the tool state in the URL fragment (`#s=…`). Browsers never send the
 * fragment to the server, so shared content stays between the people who have the link.
 * Format: "1" + base64url(deflate-raw(UTF-8 JSON)).
 */
const VERSION = "1";
const PARAM = "s";
/** Long links get cut off by chat apps and some browsers; above this we refuse rather than share a broken link. */
export const MAX_SHARE_FRAGMENT_LENGTH = 16_000;

function toBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (let i = 0; i < bytes.length; i += 0x8000) binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(text: string): Uint8Array {
  const base64 = text.replace(/-/g, "+").replace(/_/g, "/");
  const binary = atob(base64 + "=".repeat((4 - (base64.length % 4)) % 4));
  return Uint8Array.from(binary, (char) => char.charCodeAt(0));
}

async function pipe(bytes: Uint8Array, stream: CompressionStream | DecompressionStream): Promise<Uint8Array> {
  const response = new Response(new Blob([bytes as BlobPart]).stream().pipeThrough(stream));
  return new Uint8Array(await response.arrayBuffer());
}

export async function encodeSharePayload(payload: HistoryPayload): Promise<string> {
  const json = new TextEncoder().encode(JSON.stringify(payload));
  const compressed = await pipe(json, new CompressionStream("deflate-raw"));
  return VERSION + toBase64Url(compressed);
}

export async function decodeSharePayload(encoded: string): Promise<HistoryPayload | null> {
  if (!encoded.startsWith(VERSION)) return null;
  try {
    const bytes = await pipe(fromBase64Url(encoded.slice(VERSION.length)), new DecompressionStream("deflate-raw"));
    const value = JSON.parse(new TextDecoder().decode(bytes));
    return value && typeof value === "object" && typeof value.tool === "string" ? (value as HistoryPayload) : null;
  } catch {
    return null;
  }
}

export function readShareFragment(hash: string): string | null {
  const params = new URLSearchParams(hash.replace(/^#/, ""));
  return params.get(PARAM);
}

export function buildShareUrl(encoded: string, location: Pick<Location, "origin" | "pathname">): string {
  return `${location.origin}${location.pathname}#${PARAM}=${encoded}`;
}

const SENSITIVE_PATTERNS: { label: string; pattern: RegExp }[] = [
  { label: "a signed token (JWT)", pattern: /\beyJ[\w-]{5,}\.eyJ[\w-]{5,}\.[\w-]{10,}/ },
  { label: "a private key", pattern: /-----BEGIN [A-Z ]*PRIVATE KEY-----/ },
  { label: "an API key", pattern: /\b(sk-[\w-]{20,}|sk_live_\w{16,}|AKIA[0-9A-Z]{16}|gh[pousr]_\w{30,}|xox[abpr]-[\w-]{10,}|AIza[\w-]{35})/ },
  { label: "a password or secret field", pattern: /["']?(password|passwd|secret|api[_-]?key|access[_-]?token|refresh[_-]?token|client[_-]?secret)["']?\s*[:=]\s*["'][^"']{4,}/i },
];

/** Names what looks sensitive in the text (for the warning before sharing), or null. */
export function findSensitiveContent(text: string): string | null {
  return SENSITIVE_PATTERNS.find(({ pattern }) => pattern.test(text))?.label ?? null;
}
