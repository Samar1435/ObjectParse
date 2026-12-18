import Link from "next/link";
import { ToolSeoContent } from "@/components/seo/tool-seo-content";
import type { FaqItem } from "@/components/seo/faq-section";

export const URL_ENCODE_FAQS: FaqItem[] = [
  {
    question: "What is URL encoding (percent-encoding)?",
    answer:
      "URL encoding replaces characters that aren't allowed in a URL, or that have a special meaning there, with a % sign followed by two hex digits of each UTF-8 byte. A space becomes %20, an ampersand becomes %26, and é becomes %C3%A9.",
  },
  {
    question: "What's the difference between encodeURIComponent and encodeURI?",
    answer:
      "encodeURIComponent escapes every reserved character, including / ? : # & = — use it for a single query value or path segment. encodeURI leaves those characters alone so a complete URL keeps its structure — use it only on a whole URL that just needs spaces and non-ASCII characters escaped.",
  },
  {
    question: "Should a space be encoded as %20 or +?",
    answer:
      "Both appear in the wild. %20 is correct everywhere in a URL. The + form comes from HTML form encoding (application/x-www-form-urlencoded) and is only understood as a space inside query strings. Tick 'Spaces as +' when you need form-style output; when decoding, the 'Treat + as a space' option handles it.",
  },
  {
    question: "Why do I get a 'malformed percent-encoding' error?",
    answer:
      "Every % must be followed by two hex digits, and the bytes together must form valid UTF-8. A literal % that was never encoded (like '50% off') or a truncated sequence such as %E2%82 will fail. Encode the literal % as %25.",
  },
  {
    question: "How do I read the parameters in a long URL?",
    answer:
      "Paste the URL into the Query string parser tab. It splits out the protocol, host, path, and fragment, and lists every query parameter in a table with both the decoded and raw value — duplicates and empty values included.",
  },
  {
    question: "Is my data sent to a server?",
    answer:
      "No. Encoding, decoding, and parsing all use your browser's built-in functions. Nothing you paste leaves your device.",
  },
];

export function UrlEncodeSeoContent() {
  return (
    <ToolSeoContent
      aboutTitle="URL encoder and decoder online"
      about={
        <>
          <p>
            URLs can only contain a limited set of ASCII characters, and several of those — <code>?</code>,{" "}
            <code>&amp;</code>, <code>=</code>, <code>/</code>, <code>#</code> — have special meaning. To put arbitrary
            text such as a search phrase, an email address, or a redirect URL into a link, it has to be{" "}
            <strong>percent-encoded</strong>: each unsafe byte is written as <code>%</code> plus two hex digits. This
            tool encodes and decodes that format instantly, handles full Unicode through UTF-8, and explains which of
            JavaScript&apos;s encoding functions to use.
          </p>
          <p>
            <strong>encodeURIComponent vs encodeURI.</strong> Most bugs with URL encoding come from choosing the wrong
            function. <code>encodeURIComponent</code> is for a <em>piece</em> of a URL — a single query-string value or
            path segment — and escapes everything that could break the URL&apos;s structure, including{" "}
            <code>&amp;</code> and <code>/</code>. <code>encodeURI</code> is for a <em>whole</em> URL and deliberately
            leaves those structural characters alone. Encoding a whole URL with <code>encodeURIComponent</code> turns{" "}
            <code>https://</code> into <code>https%3A%2F%2F</code>; encoding a query value with <code>encodeURI</code>{" "}
            lets an <code>&amp;</code> inside the value split it into two parameters.
          </p>
          <p>
            <strong>Decode query strings.</strong> The query string parser takes a full URL — from an OAuth redirect,
            an analytics link with UTM tags, or a failing API call in your logs — and breaks it into a table of
            parameters with their decoded values. It&apos;s the fastest way to see what a long tracking or callback URL
            actually carries.
          </p>
          <p>
            Related tools: tokens in URLs are often Base64URL-encoded — decode them with the{" "}
            <Link href="/base64">Base64 decoder</Link>, or if it&apos;s a JWT, paste it into the{" "}
            <Link href="/jwt">JWT decoder</Link>.
          </p>
        </>
      }
      howToTitle="How to URL-encode or decode text"
      howTo={
        <ol className="list-decimal space-y-2 pl-5">
          <li>
            On the <strong>Encode</strong> tab, paste your text. Choose <strong>Component</strong> for a query value
            or path segment, or <strong>Full URL</strong> to keep <code>:/?#&amp;=</code> intact.
          </li>
          <li>Tick &quot;Spaces as +&quot; if the receiving side expects HTML form encoding.</li>
          <li>
            On the <strong>Decode</strong> tab, paste percent-encoded text to turn it back into readable characters.
            Malformed sequences are reported instead of silently mangled.
          </li>
          <li>
            Use the <strong>Query string parser</strong> tab to split a full URL into its parts and list every
            parameter.
          </li>
        </ol>
      }
      faqItems={URL_ENCODE_FAQS}
    />
  );
}
