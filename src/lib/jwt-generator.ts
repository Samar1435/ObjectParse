import { exportPKCS8, exportSPKI, generateKeyPair } from "jose";
import { encodeBytesToBase64, bytesToPlainHex } from "@/lib/base64";
import type { JwtAlgorithm } from "@/lib/jwt";

export type SecretFormat = "hex" | "base64" | "base64url";

export function generateSecret(bits: number, format: SecretFormat): string {
  const bytes = crypto.getRandomValues(new Uint8Array(bits / 8));
  if (format === "hex") return bytesToPlainHex(bytes);
  return encodeBytesToBase64(bytes, { urlSafe: format === "base64url" });
}

export async function generatePemKeyPair(alg: JwtAlgorithm): Promise<{ privateKey: string; publicKey: string }> {
  const { privateKey, publicKey } = await generateKeyPair(alg, { extractable: true, modulusLength: 2048 });
  return { privateKey: await exportPKCS8(privateKey), publicKey: await exportSPKI(publicKey) };
}

/** Secrets that show up in tutorials and AI-generated code, and in attackers' wordlists. */
const KNOWN_WEAK_SECRETS = new Set([
  "secret",
  "secretkey",
  "secret-key",
  "secret_key",
  "jwt_secret",
  "jwtsecret",
  "jwt-secret",
  "your-256-bit-secret",
  "your_jwt_secret",
  "your-secret-key",
  "your_secret_key",
  "supersecret",
  "changeme",
  "password",
  "mysecret",
  "my-secret",
  "shhhhh",
  "keyboard cat",
  "test",
]);

const MIN_HMAC_BYTES: Record<string, number> = { HS256: 32, HS384: 48, HS512: 64 };

export interface SecretWarning {
  level: "danger" | "warning";
  message: string;
}

/** RFC 7518 §3.2: an HMAC key must be at least as long as the hash output. */
export function checkHmacSecret(secret: string, alg: JwtAlgorithm): SecretWarning | null {
  if (!secret) return null;
  if (KNOWN_WEAK_SECRETS.has(secret.trim().toLowerCase())) {
    return {
      level: "danger",
      message:
        "This is a well-known example secret. Attackers try these first and can forge any token signed with it. Generate a random secret instead.",
    };
  }
  const bytes = new TextEncoder().encode(secret).length;
  const minimum = MIN_HMAC_BYTES[alg];
  if (minimum && bytes < minimum) {
    return {
      level: "warning",
      message: `${alg} needs a secret of at least ${minimum} bytes (RFC 7518); this one has ${bytes}. Short secrets can be brute-forced offline from any token.`,
    };
  }
  return null;
}

export interface ClaimsForm {
  iss: string;
  sub: string;
  aud: string;
  /** Seconds from now until expiry; null for no exp. */
  expiresInSeconds: number | null;
  includeIat: boolean;
  /** Seconds from now before the token becomes valid; null for no nbf. */
  notBeforeSeconds: number | null;
  includeJti: boolean;
  customJson: string;
}

export function buildPayload(form: ClaimsForm, now = Math.floor(Date.now() / 1000), jti?: string): Record<string, unknown> {
  let custom: Record<string, unknown> = {};
  if (form.customJson.trim()) {
    const parsed = JSON.parse(form.customJson);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      throw new Error("Custom claims must be a JSON object, like {\"role\": \"admin\"}.");
    }
    custom = parsed;
  }
  const payload: Record<string, unknown> = {};
  if (form.iss.trim()) payload.iss = form.iss.trim();
  if (form.sub.trim()) payload.sub = form.sub.trim();
  if (form.aud.trim()) {
    const audiences = form.aud.split(",").map((value) => value.trim()).filter(Boolean);
    payload.aud = audiences.length === 1 ? audiences[0] : audiences;
  }
  if (form.includeIat) payload.iat = now;
  if (form.notBeforeSeconds !== null) payload.nbf = now + form.notBeforeSeconds;
  if (form.expiresInSeconds !== null) payload.exp = now + form.expiresInSeconds;
  if (form.includeJti && jti) payload.jti = jti;
  return { ...payload, ...custom };
}
