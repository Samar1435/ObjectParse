import { encodeBytesToBase64, hexToBytes, decodeBase64ToBytes, bytesToPlainHex } from "@/lib/base64";

export type HashAlgorithm = "MD5" | "SHA-1" | "SHA-256" | "SHA-384" | "SHA-512";
export type HmacAlgorithm = Exclude<HashAlgorithm, "MD5">;
export type DigestFormat = "hex" | "base64";
export type KeyEncoding = "text" | "hex" | "base64";

export const HASH_ALGORITHMS: HashAlgorithm[] = ["MD5", "SHA-1", "SHA-256", "SHA-384", "SHA-512"];
export const HMAC_ALGORITHMS: HmacAlgorithm[] = ["SHA-256", "SHA-384", "SHA-512", "SHA-1"];

/* ---------- MD5 (RFC 1321). Web Crypto has no MD5, so it is implemented here. ---------- */

const MD5_SHIFTS = [
  7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20,
  4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15,
  21,
];
const MD5_K = Array.from({ length: 64 }, (_, i) => Math.floor(Math.abs(Math.sin(i + 1)) * 2 ** 32) >>> 0);

export function md5(bytes: Uint8Array): Uint8Array {
  const bitLength = bytes.length * 8;
  const paddedLength = (((bytes.length + 8) >> 6) + 1) << 6;
  const buffer = new Uint8Array(paddedLength);
  buffer.set(bytes);
  buffer[bytes.length] = 0x80;
  const view = new DataView(buffer.buffer);
  view.setUint32(paddedLength - 8, bitLength >>> 0, true);
  view.setUint32(paddedLength - 4, Math.floor(bitLength / 2 ** 32), true);

  let a0 = 0x67452301;
  let b0 = 0xefcdab89;
  let c0 = 0x98badcfe;
  let d0 = 0x10325476;
  const words = new Uint32Array(16);

  for (let offset = 0; offset < paddedLength; offset += 64) {
    for (let i = 0; i < 16; i++) words[i] = view.getUint32(offset + i * 4, true);
    let a = a0;
    let b = b0;
    let c = c0;
    let d = d0;
    for (let i = 0; i < 64; i++) {
      let f: number;
      let g: number;
      if (i < 16) {
        f = (b & c) | (~b & d);
        g = i;
      } else if (i < 32) {
        f = (d & b) | (~d & c);
        g = (5 * i + 1) % 16;
      } else if (i < 48) {
        f = b ^ c ^ d;
        g = (3 * i + 5) % 16;
      } else {
        f = c ^ (b | ~d);
        g = (7 * i) % 16;
      }
      const temp = d;
      d = c;
      c = b;
      const sum = (a + f + MD5_K[i] + words[g]) >>> 0;
      b = (b + ((sum << MD5_SHIFTS[i]) | (sum >>> (32 - MD5_SHIFTS[i])))) >>> 0;
      a = temp;
    }
    a0 = (a0 + a) >>> 0;
    b0 = (b0 + b) >>> 0;
    c0 = (c0 + c) >>> 0;
    d0 = (d0 + d) >>> 0;
  }

  const out = new Uint8Array(16);
  const outView = new DataView(out.buffer);
  [a0, b0, c0, d0].forEach((word, i) => outView.setUint32(i * 4, word, true));
  return out;
}

/* ---------- Digests ---------- */

export async function digest(algorithm: HashAlgorithm, bytes: Uint8Array): Promise<Uint8Array> {
  if (algorithm === "MD5") return md5(bytes);
  return new Uint8Array(await crypto.subtle.digest(algorithm, bytes as BufferSource));
}

export function formatDigest(bytes: Uint8Array, format: DigestFormat, uppercase = false): string {
  if (format === "base64") return encodeBytesToBase64(bytes);
  const hex = bytesToPlainHex(bytes);
  return uppercase ? hex.toUpperCase() : hex;
}

export function decodeKey(key: string, encoding: KeyEncoding): Uint8Array {
  if (encoding === "hex") return hexToBytes(key.replace(/\s+/g, ""));
  if (encoding === "base64") return decodeBase64ToBytes(key.trim());
  return new TextEncoder().encode(key);
}

export async function hmac(algorithm: HmacAlgorithm, keyBytes: Uint8Array, message: Uint8Array): Promise<Uint8Array> {
  // Web Crypto rejects zero-length HMAC keys; RFC 2104 pads short keys with zeros, so a single zero byte is equivalent.
  const effectiveKey = keyBytes.length === 0 ? new Uint8Array(1) : keyBytes;
  const cryptoKey = await crypto.subtle.importKey(
    "raw",
    effectiveKey as BufferSource,
    { name: "HMAC", hash: algorithm },
    false,
    ["sign"]
  );
  return new Uint8Array(await crypto.subtle.sign("HMAC", cryptoKey, message as BufferSource));
}

/** Normalizes a pasted hash for comparison: lower-case hex without spaces/colons, or Base64 as-is. */
export function normalizeHashForCompare(value: string): string {
  const trimmed = value.trim().replace(/[\s:]/g, "");
  return /^[0-9a-fA-F]+$/.test(trimmed) ? trimmed.toLowerCase() : trimmed;
}

/** Identifies which algorithm a hex hash most likely came from, by length. */
export function guessAlgorithmFromHash(value: string): HashAlgorithm | null {
  const normalized = normalizeHashForCompare(value);
  if (!/^[0-9a-f]+$/.test(normalized)) return null;
  const byLength: Record<number, HashAlgorithm> = { 32: "MD5", 40: "SHA-1", 64: "SHA-256", 96: "SHA-384", 128: "SHA-512" };
  return byLength[normalized.length] ?? null;
}
