export type UuidVersion = "v4" | "v7";

export interface UuidFormatOptions {
  uppercase: boolean;
  hyphens: boolean;
  braces: boolean;
}

function bytesToUuid(bytes: Uint8Array): string {
  const hex = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

export function uuidV4(): string {
  return crypto.randomUUID();
}

/**
 * UUID v7 (RFC 9562): 48-bit Unix time in milliseconds, then random bits. Sorts by creation
 * time, which keeps database indexes compact. Within one millisecond, the 12-bit `rand_a`
 * field is used as a counter (RFC 9562 §6.2, method 1) so a bulk batch stays in order.
 */
let lastMs = -1;
let counter = 0;
export function uuidV7(now = Date.now()): string {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  let ms = now;
  if (ms <= lastMs) {
    counter++;
    if (counter > 0xfff) {
      lastMs++;
      counter = 0;
    }
    ms = lastMs;
  } else {
    lastMs = ms;
    counter = bytes[6] & 0x07; // random start, leaving headroom for the counter
  }
  const high = Math.floor(ms / 2 ** 16);
  const low = ms % 2 ** 16;
  bytes[0] = (high >>> 24) & 0xff;
  bytes[1] = (high >>> 16) & 0xff;
  bytes[2] = (high >>> 8) & 0xff;
  bytes[3] = high & 0xff;
  bytes[4] = (low >>> 8) & 0xff;
  bytes[5] = low & 0xff;
  bytes[6] = 0x70 | ((counter >>> 8) & 0x0f);
  bytes[7] = counter & 0xff;
  bytes[8] = (bytes[8] & 0x3f) | 0x80; // RFC 9562 variant (10xx)
  return bytesToUuid(bytes);
}

export function generateUuids(version: UuidVersion, count: number): string[] {
  const safeCount = Math.min(Math.max(Math.floor(count) || 1, 1), 1000);
  return Array.from({ length: safeCount }, () => (version === "v7" ? uuidV7() : uuidV4()));
}

export function formatUuid(uuid: string, options: UuidFormatOptions): string {
  let out = options.hyphens ? uuid : uuid.replace(/-/g, "");
  out = options.uppercase ? out.toUpperCase() : out.toLowerCase();
  return options.braces ? `{${out}}` : out;
}

/* ---------- Inspection ---------- */

export interface UuidInfo {
  input: string;
  valid: boolean;
  normalized?: string;
  version?: number;
  variant?: string;
  /** Creation time in Unix milliseconds, for time-based versions (1, 6, 7). */
  timestampMs?: number;
  note?: string;
  error?: string;
}

const VERSION_NOTES: Record<number, string> = {
  1: "Time + MAC address based (can reveal the machine that created it)",
  2: "DCE security (rare)",
  3: "Name-based, MD5",
  4: "Random",
  5: "Name-based, SHA-1",
  6: "Time-based, reordered v1 (sortable)",
  7: "Unix-time based (sortable)",
  8: "Custom / vendor-specific",
};

// 100-ns intervals between the Gregorian epoch (1582-10-15) and the Unix epoch.
const GREGORIAN_OFFSET = BigInt("122192928000000000");

export function inspectUuid(raw: string): UuidInfo {
  const input = raw.trim();
  const stripped = input.replace(/^(urn:uuid:)/i, "").replace(/^[{(]|[})]$/g, "");
  const hex = stripped.replace(/-/g, "").toLowerCase();
  if (!/^[0-9a-f]{32}$/.test(hex)) {
    return { input, valid: false, error: "Not a UUID: expected 32 hex digits (with or without hyphens)." };
  }
  const normalized = `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
  if (/^0+$/.test(hex)) return { input, valid: true, normalized, note: "Nil UUID (all zeros)" };
  if (/^f+$/.test(hex)) return { input, valid: true, normalized, note: "Max UUID (all ones)" };

  const version = parseInt(hex[12], 16);
  const variantNibble = parseInt(hex[16], 16);
  const variant =
    variantNibble < 8 ? "NCS (legacy)" : variantNibble < 12 ? "RFC 9562 / RFC 4122" : variantNibble < 14 ? "Microsoft (legacy)" : "Reserved";

  let timestampMs: number | undefined;
  if (version === 7) {
    timestampMs = parseInt(hex.slice(0, 12), 16);
  } else if (version === 1 || version === 6) {
    const timeHex =
      version === 1 ? hex.slice(13, 16) + hex.slice(8, 12) + hex.slice(0, 8) : hex.slice(0, 12) + hex.slice(13, 16);
    const ticks = BigInt(`0x${timeHex}`);
    timestampMs = Number((ticks - GREGORIAN_OFFSET) / BigInt(10000));
  }

  return {
    input,
    valid: true,
    normalized,
    version,
    variant,
    timestampMs,
    note: VERSION_NOTES[version] ?? "Unknown version",
  };
}
