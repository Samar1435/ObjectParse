import {
  Binary,
  Fingerprint,
  Hash as HashIcon,
  KeySquare,
  Braces,
  Clock,
  FileArchive,
  FileImage,
  FileText,
  Hash,
  KeyRound,
  Link2,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

export type ToolStatus = "available" | "coming-soon" | "hidden";

export type ToolGroupKey = "base64" | "auth" | "utilities";

/**
 * The six shelves of the AI-era strategy (docs/seo-plan/03-ai-era-strategy.md). Related tools
 * and the homepage are organised by shelf; shelves with no live tools stay hidden.
 */
export type ShelfKey = "check" | "secure" | "cost" | "build-ai" | "code" | "essentials";

export interface ShelfDefinition {
  key: ShelfKey;
  label: string;
  description: string;
}

export const shelves: ShelfDefinition[] = [
  { key: "check", label: "Check what AI wrote", description: "See what changed, and check code and data before you trust it." },
  { key: "secure", label: "Security, tokens & secrets", description: "Decode, create and check JWTs, hashes, signatures and secrets." },
  { key: "cost", label: "AI cost & context", description: "Count tokens and keep prompts small enough to fit and cheap to run." },
  { key: "build-ai", label: "Build with AI", description: "Fix model output and check schemas for apps, agents and MCP servers." },
  { key: "code", label: "AI answers to working code", description: "Turn snippets and samples into types and code you can run." },
  { key: "essentials", label: "Everyday essentials", description: "Format, encode, decode and convert the data you handle every day." },
];

export interface ToolDefinition {
  slug: string;
  title: string;
  description: string;
  icon: LucideIcon;
  status: ToolStatus;
  /** When set, this tool is nested under the named group's nav dropdown instead of appearing as its own top-level nav link. */
  group?: ToolGroupKey;
  shelf: ShelfKey;
}

export interface ToolGroupDefinition {
  key: ToolGroupKey;
  label: string;
}

export const toolGroups: ToolGroupDefinition[] = [
  { key: "base64", label: "Encode / Decode" },
  { key: "auth", label: "JWT & Security" },
  { key: "utilities", label: "Generators & Time" },
];

export const toolsRegistry: ToolDefinition[] = [
  {
    slug: "base64",
    title: "Base64",
    description:
      "Encode and decode text or files, with automatic URL-safe detection and a one-click handoff for decoded JSON.",
    icon: Binary,
    status: "available",
    group: "base64",
    shelf: "essentials",
  },
  {
    slug: "base64-to-image",
    title: "Base64 to Image",
    description: "Decode a Base64 string into a viewable, downloadable image, or encode an image to Base64.",
    icon: FileImage,
    status: "available",
    group: "base64",
    shelf: "essentials",
  },
  {
    slug: "base64-to-pdf",
    title: "Base64 to PDF",
    description: "Decode a Base64 string into a previewable, downloadable PDF, or encode a PDF to Base64.",
    icon: FileText,
    status: "available",
    group: "base64",
    shelf: "essentials",
  },
  {
    slug: "base64-to-hex",
    title: "Base64 to Hex",
    description: "Convert Base64 to a byte-level hex dump for inspection, or build Base64 from raw hex.",
    icon: Hash,
    status: "available",
    group: "base64",
    shelf: "essentials",
  },
  {
    slug: "base64-to-file",
    title: "Base64 to File",
    description: "Decode Base64 into any file type with automatic format detection, or encode any file to Base64.",
    icon: FileArchive,
    status: "available",
    group: "base64",
    shelf: "essentials",
  },
  {
    slug: "url-encode",
    title: "URL Encoder / Decoder",
    description: "Percent-encode or decode text with encodeURIComponent or encodeURI, and parse any query string into a table.",
    icon: Link2,
    status: "available",
    group: "base64",
    shelf: "essentials",
  },
  {
    slug: "json",
    title: "JSON",
    description:
      "Format, validate, auto-repair, search, and inspect JSON — with precise line and column error locations.",
    icon: Braces,
    status: "available",
    shelf: "essentials",
  },
  {
    slug: "jwt",
    title: "JWT",
    description: "Decode, encode, and verify JSON Web Tokens — HMAC, RSA, and ECDSA.",
    icon: KeyRound,
    status: "available",
    group: "auth",
    shelf: "secure",
  },
  {
    slug: "jwt-generator",
    title: "JWT Generator",
    description:
      "Build and sign a JWT from a form — HS256, RS256, ES256 — and generate strong random secrets to replace JWT_SECRET = 'secret'.",
    icon: KeySquare,
    status: "available",
    group: "auth",
    shelf: "secure",
  },
  {
    slug: "hash",
    title: "Hash & HMAC",
    description: "MD5, SHA-1, SHA-256, SHA-384 and SHA-512 for text or files, checksum verification, and HMAC signatures.",
    icon: HashIcon,
    status: "available",
    group: "auth",
    shelf: "secure",
  },
  {
    slug: "timestamp",
    title: "Timestamp",
    description: "Convert Unix epoch timestamps to dates in UTC, local time and ISO 8601 — and dates back to epoch.",
    icon: Clock,
    status: "available",
    group: "utilities",
    shelf: "essentials",
  },
  {
    slug: "uuid",
    title: "UUID Generator",
    description: "Random v4 and time-ordered v7 UUIDs, one or a thousand at a time, plus a validator that reads version and creation time.",
    icon: Fingerprint,
    status: "available",
    group: "utilities",
    shelf: "essentials",
  },
  {
    slug: "auth-inspector",
    title: "Auth Inspector",
    description: "Log into multiple apps in this tab, auto-capture each token when you land back here, and decode them.",
    icon: ShieldCheck,
    status: "hidden",
    shelf: "secure",
  },
];
