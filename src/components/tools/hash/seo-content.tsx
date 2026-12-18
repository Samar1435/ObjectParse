import Link from "next/link";
import { ToolSeoContent } from "@/components/seo/tool-seo-content";
import type { FaqItem } from "@/components/seo/faq-section";

export const HASH_FAQS: FaqItem[] = [
  {
    question: "Is MD5 secure?",
    answer:
      "No, not for security. Researchers can create two different inputs with the same MD5 hash in seconds, and SHA-1 collisions have been demonstrated too. Both are still fine as checksums to spot accidental corruption, but use SHA-256 or stronger for signatures, integrity checks against attackers, and anything security-related.",
  },
  {
    question: "What's the difference between hashing and encryption?",
    answer:
      "Encryption is reversible: with the key you get the original data back. A hash is one-way: you can't recover the input from the hash, you can only hash a candidate input again and compare. That's why hashes are used to verify downloads and store password fingerprints, while encryption is used to keep data secret.",
  },
  {
    question: "Should I hash passwords with SHA-256?",
    answer:
      "No. SHA-256 is designed to be fast, which lets attackers try billions of guesses per second. Store passwords with a slow, salted password-hashing function such as Argon2id, scrypt or bcrypt, using your language's well-tested library.",
  },
  {
    question: "How do I hash a file and check its checksum?",
    answer:
      "Click \"Hash a file\" and pick the file. All hashes are calculated in your browser — the file isn't uploaded. Then paste the checksum published by the download site into the compare box: it tells you which algorithm matches, or that the file differs.",
  },
  {
    question: "What is HMAC and when do I need it?",
    answer:
      "HMAC combines a hash with a secret key, so only someone with the key can produce or check the signature. Webhook providers (Stripe, GitHub, Slack and others) sign request bodies with HMAC-SHA256, and JWTs signed with HS256 use it too. A plain hash can't prove who created it; an HMAC can.",
  },
  {
    question: "Why does my hash differ from the one my code produces?",
    answer:
      "Usually the input differs by invisible characters: a trailing newline (echo adds one, echo -n doesn't), Windows CRLF line endings, a different text encoding, or surrounding spaces. This tool hashes exactly the UTF-8 bytes you type. Also check whether your code outputs hex or Base64.",
  },
  {
    question: "Is my data sent to a server?",
    answer:
      "No. SHA hashes and HMACs use your browser's built-in Web Crypto API, and MD5 runs in JavaScript on the page. Text, files and keys never leave your device.",
  },
];

export function HashSeoContent() {
  return (
    <ToolSeoContent
      aboutTitle="Hash generator: MD5, SHA-1, SHA-256, SHA-384, SHA-512 and HMAC"
      about={
        <>
          <p>
            A <strong>hash function</strong> turns any input — a word, a JSON payload, a 4 GB ISO file — into a short,
            fixed-length fingerprint. The same input always gives the same hash, and changing a single byte changes
            the hash completely. Developers use hashes to verify downloads, detect changed files, build cache keys,
            deduplicate data, and sign API requests.
          </p>
          <p>
            This generator shows every common algorithm at once, so you don&apos;t have to know in advance which one
            a system uses. Type or paste text, or hash a file, and copy the result as hex or Base64. Paste a checksum
            into the compare box and it tells you which algorithm matches — handy when a download page just says
            &quot;checksum&quot; without naming it.
          </p>
          <p>
            <strong>Which algorithm should I use?</strong> For anything security-related, use <strong>SHA-256</strong>{" "}
            or stronger. MD5 and SHA-1 are broken for security (collisions can be produced on purpose) and are marked
            &quot;checksums only&quot; in the results; they are still common for spotting accidental corruption and in
            older systems.
          </p>
          <p>
            <strong>HMAC</strong> adds a secret key, which turns a hash into a signature. Use the HMAC tab to check a
            webhook signature, debug an API that signs requests, or see how an HS256{" "}
            <Link href="/jwt">JWT</Link> signature is built. If you need a strong random key, the HMAC tab and the{" "}
            <Link href="/jwt-generator">secret generator</Link> create one with your browser&apos;s secure random
            number generator.
          </p>
          <p>
            <strong>Code from an AI assistant?</strong> AI-written code often hashes passwords with plain SHA-256 or
            MD5, or hard-codes a short HMAC secret. Both are easy to attack: use a password-hashing function (Argon2id,
            scrypt, bcrypt) for passwords and a random key of at least 32 bytes for HMAC.
          </p>
        </>
      }
      howToTitle="How to generate a hash or HMAC"
      howTo={
        <ol className="list-decimal space-y-2 pl-5">
          <li>
            On the <strong>Hash</strong> tab, type or paste your text — or click <strong>Hash a file</strong>. MD5,
            SHA-1, SHA-256, SHA-384 and SHA-512 appear instantly.
          </li>
          <li>Choose hex or Base64 output (and uppercase hex if your system expects it), then copy the value.</li>
          <li>
            To verify a checksum, paste it into the compare box. A green row shows the algorithm that matches.
          </li>
          <li>
            For a signature, open the <strong>HMAC</strong> tab, enter the secret key (as text, hex or Base64) and the
            message. Copy the HMAC-SHA256 (or SHA-384, SHA-512, SHA-1) result.
          </li>
        </ol>
      }
      extraSections={[
        {
          title: "Verify a webhook signature with HMAC-SHA256",
          content: (
            <>
              <p>
                Most webhook providers send a header such as <code>X-Signature</code> containing the HMAC-SHA256 of the
                raw request body, made with a secret only you and the provider know. To debug a failing check:
              </p>
              <ul>
                <li>Paste the webhook secret into the key field (choose hex or Base64 if the provider gives it that way).</li>
                <li>
                  Paste the <strong>raw</strong> body exactly as received — not re-formatted JSON. Formatting changes
                  the bytes and therefore the signature.
                </li>
                <li>Compare the HMAC-SHA256 result with the header, in hex or Base64 to match the provider.</li>
              </ul>
              <p>
                If the values match here but not in your code, your server is probably parsing and re-serializing the
                JSON body before verifying it. Verify against the raw bytes instead.
              </p>
            </>
          ),
        },
      ]}
      faqItems={HASH_FAQS}
    />
  );
}
