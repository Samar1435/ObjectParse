export interface GuideDefinition {
  slug: string;
  navTitle: string;
  title: string;
  description: string;
  relatedToolSlug: string;
  /** Other tool pages this guide should be suggested on. */
  alsoRelevantTo?: string[];
  /** Planned guide with no page yet: kept out of the sitemap and all site links until it is written. */
  draft?: boolean;
}

const allGuides: GuideDefinition[] = [
  {
    slug: "fix-llm-json",
    navTitle: "Fix invalid JSON from LLMs",
    title: "Why Your LLM Returns Invalid JSON — and How to Fix It",
    description:
      "Code fences, chatty answers, Python values and cut-off output: why ChatGPT, Claude and other models return JSON that won't parse, and how to prevent and repair it.",
    relatedToolSlug: "json",
  },
  {
    slug: "jwt-errors",
    navTitle: "JWT expired / invalid signature",
    title: "JWT Expired or Invalid Signature: Causes and Fixes",
    description:
      "What TokenExpiredError, jwt malformed, invalid signature and nbf errors mean, the usual causes (clock skew, wrong key, wrong algorithm), and how to fix each.",
    relatedToolSlug: "jwt",
    alsoRelevantTo: ["jwt-generator", "timestamp"],
  },
  {
    slug: "json-formatter-guide",
    navTitle: "JSON Formatter Guide",
    title: "JSON Formatter Guide: Syntax Rules, Common Errors & Fixes",
    description:
      "Learn JSON syntax rules, the most common validation errors developers hit, and how to fix broken JSON fast.",
    relatedToolSlug: "json",
  },
  {
    slug: "jwt-guide",
    navTitle: "Understanding JWTs",
    title: "Understanding JWTs: Structure, Signing Algorithms & Security",
    description:
      "How a JSON Web Token is built, the difference between HMAC, RSA, and ECDSA signing, and common JWT security mistakes.",
    relatedToolSlug: "jwt",
    alsoRelevantTo: ["jwt-generator", "hash"],
  },
  {
    slug: "decode-jwt-javascript-python",
    navTitle: "Decode a JWT in JS & Python",
    title: "How to Decode a JWT in JavaScript and Python",
    description:
      "Decode and verify JSON Web Tokens in the browser, Node.js, and Python — with and without a library, plus how to read exp and iat.",
    relatedToolSlug: "jwt",
    alsoRelevantTo: ["timestamp"],
  },
  {
    slug: "base64-guide",
    navTitle: "Base64 Encoding Explained",
    title: "Base64 Encoding Explained: How It Works & When to Use It",
    description:
      "What Base64 actually does, why it isn't encryption, and where it shows up in data URIs, emails, and APIs.",
    relatedToolSlug: "base64",
    alsoRelevantTo: ["base64-to-image", "base64-to-pdf", "base64-to-hex", "base64-to-file", "url-encode", "hash"],
  },
];

/** Published guides only (each has a page under src/app/guides/<slug>). */
export const guidesRegistry: GuideDefinition[] = allGuides.filter((guide) => !guide.draft);

export function guidesForTool(slug: string): GuideDefinition[] {
  return guidesRegistry.filter((guide) => guide.relatedToolSlug === slug || guide.alsoRelevantTo?.includes(slug));
}
