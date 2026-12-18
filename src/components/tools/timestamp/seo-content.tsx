import Link from "next/link";
import { ToolSeoContent } from "@/components/seo/tool-seo-content";
import type { FaqItem } from "@/components/seo/faq-section";

export const TIMESTAMP_FAQS: FaqItem[] = [
  {
    question: "What is a Unix timestamp?",
    answer:
      "A Unix timestamp (also called epoch time or POSIX time) is the number of seconds that have passed since 00:00:00 UTC on 1 January 1970, not counting leap seconds. It is the same number everywhere in the world at the same instant, which is why APIs, databases, and log files use it.",
  },
  {
    question: "How do I know if a timestamp is in seconds or milliseconds?",
    answer:
      "Count the digits. A current timestamp in seconds has 10 digits (e.g. 1767225600); in milliseconds it has 13 (e.g. 1767225600000). This converter detects the unit automatically, and you can override it with the unit menu — microseconds (16 digits) and nanoseconds (19 digits) are supported too.",
  },
  {
    question: "How do I convert a JWT exp, iat, or nbf claim to a date?",
    answer:
      "JWT time claims are Unix timestamps in seconds. Paste the number into the Timestamp → Date tab, or open the token in our JWT decoder and click the clock link next to any exp, iat, or nbf claim to land here with the value already filled in.",
  },
  {
    question: "Why does the converted date differ from what my colleague sees?",
    answer:
      "The timestamp is the same instant for everyone, but 'local time' is shown in each viewer's own time zone. Compare the UTC or ISO 8601 (UTC) rows instead — those are identical on every machine.",
  },
  {
    question: "What is the year 2038 problem?",
    answer:
      "Systems that store Unix time as a signed 32-bit integer overflow at 03:14:07 UTC on 19 January 2038 (timestamp 2147483647) and wrap around to 1901. Modern platforms use 64-bit integers, which push that limit billions of years into the future.",
  },
  {
    question: "Does this converter send my data anywhere?",
    answer:
      "No. Every conversion runs in your browser with JavaScript's built-in Date and Intl APIs. Nothing you type is uploaded or logged.",
  },
];

export function TimestampSeoContent() {
  return (
    <ToolSeoContent
      aboutTitle="Unix timestamp converter: epoch time to date and back"
      about={
        <>
          <p>
            <strong>Unix time</strong> counts the seconds since the &quot;Unix epoch&quot; — midnight UTC on 1
            January 1970. Because it is a single number with no time zone attached, it is the default way to store and
            exchange moments in time in databases, REST APIs, log files, cron jobs, and authentication tokens. The
            trade-off is that a value like <code>1767225600</code> means nothing to a human at a glance.
          </p>
          <p>
            This epoch converter turns any timestamp into a readable date in UTC, in your own local time zone, and in
            ISO 8601 format, and shows how far away that moment is (&quot;in 2 hours&quot;, &quot;3 days ago&quot;). It
            works the other way too: type a date such as <code>2027-01-01 09:30</code> and get the Unix time in
            seconds and milliseconds, ready to paste into code or a SQL query.
          </p>
          <p>
            <strong>Seconds, milliseconds, and beyond.</strong> Different languages count in different units.
            Unix shells, PHP, Python&apos;s <code>time.time()</code> and JWT claims use seconds; JavaScript&apos;s{" "}
            <code>Date.now()</code> and Java&apos;s <code>System.currentTimeMillis()</code> use milliseconds; some
            databases and tracing systems use microseconds or nanoseconds. The converter detects the unit from the
            number of digits, so you can paste whatever you have.
          </p>
          <p>
            <strong>Working with JWTs?</strong> The <code>exp</code>, <code>iat</code>, and <code>nbf</code> claims in
            a JSON Web Token are Unix timestamps in seconds. Decode a token in the{" "}
            <Link href="/jwt">JWT decoder</Link> and follow the link next to any time claim to check exactly when it
            was issued or when it expires. If an API returns dates inside a JSON payload, the{" "}
            <Link href="/json">JSON formatter</Link> makes them easy to find first.
          </p>
        </>
      }
      howToTitle="How to convert a Unix timestamp to a date"
      howTo={
        <ol className="list-decimal space-y-2 pl-5">
          <li>
            On the <strong>Timestamp → Date</strong> tab, paste the epoch value. The unit (seconds, milliseconds,
            microseconds, or nanoseconds) is detected automatically.
          </li>
          <li>
            Read the result in UTC, your local time, ISO 8601, or as relative time. Click the copy icon on any row to
            copy it.
          </li>
          <li>
            To go the other way, open <strong>Date → Timestamp</strong>, type a date (ISO 8601 works best), choose
            whether it is local time or UTC, and copy the Unix seconds or milliseconds.
          </li>
          <li>
            Press <strong>Now</strong> at any time to fill in the current moment. The current Unix time is always
            shown at the top of the tool.
          </li>
        </ol>
      }
      faqItems={TIMESTAMP_FAQS}
    />
  );
}
