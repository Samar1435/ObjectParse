import type { Metadata } from "next";
import Link from "next/link";
import { GuideShell } from "@/components/layout/guide-shell";
import { JsonLd } from "@/components/seo/json-ld";
import { SITE_URL } from "@/lib/site-config";

const SLUG = "fix-llm-json";
const TITLE = "Why Your LLM Returns Invalid JSON — and How to Fix It";
const DESCRIPTION =
  "Code fences, chatty answers, Python values and cut-off output: why ChatGPT, Claude and other models return JSON that won't parse, and how to prevent and repair it.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "llm invalid json",
    "fix llm json output",
    "chatgpt json parse error",
    "llm json markdown code block",
    "unexpected token ` in json",
    "structured outputs vs json mode",
    "repair json from llm",
  ],
  alternates: { canonical: `/guides/${SLUG}` },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `/guides/${SLUG}`, type: "article" },
  twitter: { title: TITLE, description: DESCRIPTION },
};

const FENCED = `Sure! Here's the product data:

\`\`\`json
{"name": "Desk lamp", "price": 39.99, "in_stock": True}
\`\`\`

Let me know if you need anything else.`;

const FINISH_REASON = `// OpenAI Chat Completions
if (completion.choices[0].finish_reason === "length") {
  // The answer hit max_tokens: the JSON is incomplete.
}

// Anthropic Messages API
if (message.stop_reason === "max_tokens") {
  // Same problem: raise max_tokens or ask for less data.
}`;

const JS_PARSE = `import { jsonrepair } from "jsonrepair";
import { z } from "zod";

const Product = z.object({
  name: z.string(),
  price: z.number(),
  in_stock: z.boolean(),
});

function extractJson(text) {
  const fenced = text.match(/\`\`\`(?:json)?\\s*([\\s\\S]*?)(?:\`\`\`|$)/);
  if (fenced) return fenced[1];
  const start = text.search(/[{[]/);
  const end = Math.max(text.lastIndexOf("}"), text.lastIndexOf("]"));
  if (start === -1) return text;
  return end > start ? text.slice(start, end + 1) : text.slice(start);
}

export function parseModelJson(text) {
  const raw = extractJson(text);
  let value;
  try {
    value = JSON.parse(raw);
  } catch {
    value = JSON.parse(jsonrepair(raw)); // safety net, not the plan
  }
  return Product.parse(value); // throws if the shape is wrong
}`;

const PY_PARSE = `import json, re
from json_repair import repair_json   # pip install json-repair
from pydantic import BaseModel

class Product(BaseModel):
    name: str
    price: float
    in_stock: bool

def parse_model_json(text: str) -> Product:
    fenced = re.search(r"\`\`\`(?:json)?\\s*(.*?)(?:\`\`\`|$)", text, re.S)
    raw = fenced.group(1) if fenced else text
    try:
        data = json.loads(raw)
    except json.JSONDecodeError:
        data = repair_json(raw, return_objects=True)
    return Product.model_validate(data)   # raises if the shape is wrong`;

const TOOL_ARGS = `// The arguments of a tool / function call arrive as a JSON *string*
const call = completion.choices[0].message.tool_calls[0];
const args = JSON.parse(call.function.arguments);`;

export default function FixLlmJsonGuidePage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: TITLE,
    description: DESCRIPTION,
    url: `${SITE_URL}/guides/${SLUG}`,
    author: { "@type": "Organization", name: "Objectparse" },
    proficiencyLevel: "Intermediate",
  };

  return (
    <GuideShell title={TITLE} description={DESCRIPTION} relatedToolSlug="json" relatedToolTitle="JSON (Fix AI output)">
      <JsonLd data={articleJsonLd} />
      <p>
        You asked the model for JSON, and <code>JSON.parse</code> threw <code>Unexpected token</code>. This is one of
        the most common problems in apps built on large language models. The model isn&apos;t a JSON serializer: it
        writes text that usually looks like JSON, wrapped in whatever it thinks a helpful answer looks like. This guide
        lists the ways model output breaks JSON, how to stop most of them at the source, and how to repair the rest
        safely. To fix a single answer right now, paste the whole thing into the{" "}
        <Link href="/json">JSON tool</Link> and click <strong>Fix AI output</strong>.
      </p>

      <h2>The six ways model output breaks JSON</h2>
      <ol>
        <li>
          <strong>Markdown code fences.</strong> Chat models are trained to put code in <code>```json</code> blocks.
          The first backtick gives you <code>Unexpected token &apos;`&apos;</code>.
        </li>
        <li>
          <strong>Text around the JSON.</strong> &quot;Sure! Here&apos;s the data:&quot; before, &quot;Let me know if
          you need anything else&quot; after.
        </li>
        <li>
          <strong>Python and JavaScript values.</strong> <code>True</code>, <code>False</code>, <code>None</code>,{" "}
          <code>NaN</code>, single-quoted strings and unquoted keys — valid in Python or JavaScript, invalid in JSON.
        </li>
        <li>
          <strong>Trailing commas and comments.</strong> <code>{"[1, 2, 3,]"}</code> and <code>{"// explanation"}</code>{" "}
          lines inside the object.
        </li>
        <li>
          <strong>Cut-off output.</strong> The answer reached the output-token limit and stopped mid-string, leaving
          unclosed brackets. This one also means <em>data is missing</em>, which repair can&apos;t bring back.
        </li>
        <li>
          <strong>JSON inside a string.</strong> Tool-call arguments, and some agent frameworks, pass JSON as an
          escaped string (<code>{'"{\\"id\\": 1}"'}</code>) that needs a second parse.
        </li>
      </ol>
      <p>A typical answer that combines three of them:</p>
      <pre>
        <code>{FENCED}</code>
      </pre>

      <h2>Prevent it: ask the API for JSON, not the prompt</h2>
      <p>
        Writing &quot;respond only with JSON&quot; in the prompt helps, but it&apos;s a request, not a guarantee. The
        reliable fixes are in the API:
      </p>
      <ul>
        <li>
          <strong>Structured outputs with a JSON Schema.</strong> OpenAI, Anthropic, Google Gemini and most other
          providers can constrain the output to a schema you supply, so the model can only produce tokens that keep
          the JSON valid. This removes fences, chatter and syntax errors.
        </li>
        <li>
          <strong>Tool (function) calling.</strong> Define a tool whose input schema is the shape you want; the
          model&apos;s answer arrives as structured tool arguments instead of free text.
        </li>
        <li>
          <strong>JSON mode</strong> (where offered) guarantees syntactically valid JSON but not your schema: field
          names and types can still drift. Prefer schema-based structured outputs when available.
        </li>
      </ul>
      <p>
        Whatever you use, <strong>check why the answer ended</strong>. If it stopped because of the token limit, the
        JSON is incomplete no matter how well it parses after repair:
      </p>
      <pre>
        <code>{FINISH_REASON}</code>
      </pre>
      <p>
        And remember that tool-call arguments are a string by design — parse them once more:
      </p>
      <pre>
        <code>{TOOL_ARGS}</code>
      </pre>

      <h2>Repair it: a safety net in JavaScript and Python</h2>
      <p>
        Older models, local models and providers without structured outputs still return messy text. Put a small,
        predictable pipeline between the model and your code: <strong>extract → parse → repair if needed →
        validate</strong>.
      </p>
      <pre>
        <code>{JS_PARSE}</code>
      </pre>
      <pre>
        <code>{PY_PARSE}</code>
      </pre>
      <p>
        The last line matters most. Valid JSON can still be wrong: a missing field, a price as a string, an end date
        before the start date. A schema check with <a href="https://zod.dev">Zod</a> or{" "}
        <a href="https://docs.pydantic.dev">Pydantic</a> turns those into clear errors instead of bugs further down.
      </p>

      <h2>When repair isn&apos;t enough: retry with the error</h2>
      <p>
        If extraction and repair fail, or validation rejects the data, send one retry that includes the error, for
        example: &quot;Your previous answer failed validation: <code>price</code> must be a number. Return only the
        corrected JSON.&quot; Limit retries to one or two and log every failure — a rising failure rate is an early
        sign that a prompt or model change broke something. Each retry adds latency and cost, which is another reason
        to fix the cause with structured outputs.
      </p>

      <h2>Checklist</h2>
      <ul>
        <li>Use structured outputs or tool calling with a JSON Schema wherever the provider supports it.</li>
        <li>Check <code>finish_reason</code> / <code>stop_reason</code> for the token limit before trusting the data.</li>
        <li>Parse tool-call arguments as JSON — they are strings.</li>
        <li>Strip fences and surrounding text, then parse; repair only as a fallback.</li>
        <li>Validate the result against a schema (Zod, Pydantic) — valid JSON isn&apos;t the same as correct data.</li>
        <li>Retry once with the error message; log failures.</li>
      </ul>
      <p>
        Debugging a single answer? Paste it into the <Link href="/json">JSON tool</Link>: <strong>Fix AI output</strong>{" "}
        shows exactly what was wrong — fences, text, Python values, or a cut-off answer — before you accept the fix.
        For the general JSON syntax rules, see the <Link href="/guides/json-formatter-guide">JSON formatter guide</Link>.
      </p>
    </GuideShell>
  );
}
