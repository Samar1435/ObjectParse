import Link from "next/link";
import { ToolSeoContent } from "@/components/seo/tool-seo-content";
import type { FaqItem } from "@/components/seo/faq-section";

export const UUID_FAQS: FaqItem[] = [
  {
    question: "Should I use UUID v4 or v7?",
    answer:
      "Use v7 for database primary keys and anything you sort or index: it starts with a timestamp, so new rows land at the end of the index instead of at random positions. Use v4 when the ID must not reveal when it was created, for example public tokens or invite links.",
  },
  {
    question: "What's the difference between a UUID and a GUID?",
    answer:
      "Nothing practical. GUID (globally unique identifier) is Microsoft's name for the same 128-bit format. Windows tools often show GUIDs in uppercase and wrapped in braces, like {3F2504E0-4F89-11D3-9A0C-0305E82C3301} — use the Uppercase and Braces options to match.",
  },
  {
    question: "Can two generated UUIDs collide?",
    answer:
      "In practice, no. A v4 UUID has 122 random bits: you would need to generate about 2.7 quintillion of them to reach a 50% chance of a single duplicate. v7 has 74 random bits per millisecond plus the timestamp. Collisions come from broken random number generators, not from the format.",
  },
  {
    question: "Are these UUIDs safe to use as secrets?",
    answer:
      "A v4 UUID from a cryptographically secure generator (like this one) is hard to guess, but it isn't designed as a secret: it's often logged, shown in URLs and stored in plain text. For API keys, password-reset tokens and signing keys, use a dedicated random token of 32 bytes or more — see the secret generator.",
  },
  {
    question: "Can I tell when a UUID was created?",
    answer:
      "For time-based versions (v1, v6 and v7), yes. Paste it into the Validate & decode tab to read the version and its creation time, then open that time in the timestamp converter. v4 UUIDs are fully random and carry no time.",
  },
  {
    question: "Is anything sent to a server?",
    answer:
      "No. UUIDs are generated in your browser with crypto.randomUUID and crypto.getRandomValues, and validation runs locally too.",
  },
];

export function UuidSeoContent() {
  return (
    <ToolSeoContent
      aboutTitle="UUID generator: v4 and v7, single or in bulk"
      about={
        <>
          <p>
            A <strong>UUID</strong> (universally unique identifier) is a 128-bit ID written as 36 characters, like{" "}
            <code>0193f1c2-7a4e-7cc3-98c4-dc0c0c07398f</code>. Any system can create one without asking a central
            server, which is why UUIDs are used for database keys, request IDs, file names, message IDs and
            distributed systems.
          </p>
          <p>
            This generator creates <strong>version 4</strong> (random) and <strong>version 7</strong> (time-ordered)
            UUIDs, from one to a thousand at a time. Choose uppercase, no hyphens, or GUID-style braces, then copy
            them or download a .txt file for seeding a database or test fixtures.
          </p>
          <p>
            <strong>Why v7 matters now.</strong> Version 7, standardised in RFC 9562 (2024), puts a millisecond
            timestamp at the front, so IDs sort by creation time. Databases such as PostgreSQL and MySQL keep their
            indexes compact when new keys arrive in order, which makes v7 a better default primary key than v4.
            Bulk v7 batches generated here stay in strict order even within the same millisecond.
          </p>
          <p>
            The <strong>Validate &amp; decode</strong> tab checks pasted UUIDs and tells you their version, variant
            and — for v1, v6 and v7 — when they were created, linked to the{" "}
            <Link href="/timestamp">timestamp converter</Link>. Useful when you find an unfamiliar ID in a log, or
            when AI-generated test data contains &quot;UUIDs&quot; that aren&apos;t actually valid.
          </p>
        </>
      }
      howToTitle="How to generate UUIDs"
      howTo={
        <ol className="list-decimal space-y-2 pl-5">
          <li>Pick v4 (random) or v7 (time-ordered). A new UUID is generated straight away.</li>
          <li>For several at once, enter a number up to 1000 and press Generate (or Enter).</li>
          <li>Toggle uppercase, hyphens and braces to match the format your system expects.</li>
          <li>Copy the result, or download all of them as a .txt file — one UUID per line.</li>
        </ol>
      }
      extraSections={[
        {
          title: "Generate a UUID in code",
          content: (
            <>
              <p>Most platforms have UUIDs built in — no package needed for v4:</p>
              <pre>{`// JavaScript (browsers and Node.js 19+)
crypto.randomUUID();

# Python
import uuid
str(uuid.uuid4())       # v4
str(uuid.uuid7())       # v7, Python 3.14+

-- PostgreSQL
SELECT gen_random_uuid();   -- v4
SELECT uuidv7();            -- v7, PostgreSQL 18+`}</pre>
              <p>
                On older versions, use a maintained library (for example the <code>uuid</code> package on npm) rather
                than writing your own generator: home-made UUIDs often use <code>Math.random()</code>, which is not
                cryptographically secure.
              </p>
            </>
          ),
        },
      ]}
      faqItems={UUID_FAQS}
    />
  );
}
