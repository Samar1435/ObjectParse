# Sprint 2 — Security generators, AI output fixer & share links

**Dates:** Mon 4 Jan → Sun 17 Jan 2027 (2 weeks) · Phase B — Breadth for approval
**Goal:** Add three high-value auth/security tools, make the JSON tool handle AI output, add share links, connect every tool to its neighbours, and record the first Search Console baseline.
**Count after sprint:** tools 9 → 12 · guides → 5

Calendar: developers are back from 4 Jan; US holiday Mon 18 Jan falls just after the sprint. Publish new tools **Mon 11 Jan / Tue 12 Jan**.

Legend: 🧑‍💻 code task · 👤 owner task (your Google / hosting accounts)

Strategy: [03-ai-era-strategy.md](03-ai-era-strategy.md) — tools for the jobs developers have now that AI is in the picture, not just JSON.

---

## Must have

### 1. 🧑‍💻 Hash generator with HMAC mode (`/hash`)
- Algorithms: MD5, SHA-1, SHA-256, SHA-384, SHA-512 (Web Crypto; small MD5 helper since Web Crypto lacks it).
- Input: text or file; output hex and Base64; uppercase toggle; compare-with-expected-hash box.
- HMAC tab: key + message → HMAC-SHA256/384/512. Link to the JWT tool ("HS256 signatures are HMAC-SHA256").
- SEO: 400+ words, FAQ (is MD5 secure? hash vs encryption? hash a file?), JSON-LD.
- Keywords: sha256 generator, md5 hash generator, hash generator online, hmac generator, sha256 hmac online.

### 2. 🧑‍💻 UUID / GUID generator (`/uuid`)
- v4 and v7, bulk (1–1,000), uppercase / no-hyphens / braces options, copy all, download .txt.
- Validator: paste a UUID → version, variant, and (v7) embedded timestamp linked to `/timestamp`.
- Keywords: uuid generator, guid generator, uuid v4, uuid v7, bulk uuid.

### 3. 🧑‍💻 JWT generator & secret generator (`/jwt-generator`)
- Build header + payload from a form (iss, sub, aud, exp via date picker, iat, custom claims), sign HS256/384/512 or RS/ES with a pasted key (reuse `jose`).
- Secret generator: random 256/384/512-bit secrets in hex / Base64 / Base64url. Frame it for the AI era: AI-built apps often ship `JWT_SECRET = 'secret'`; the page explains why that is dangerous and gives a real one in one click.
- "Open in JWT decoder" button; link from `/jwt`.
- Keywords: jwt generator, create jwt online, jwt secret generator, generate jwt token, strong jwt secret.
- Decide: separate page (recommended, own keyword) vs a tab of `/jwt`.

### 4. 🧑‍💻 AI output fixer: upgrade the JSON tool (`/json`)
- Detect and fix input as it comes out of AI chats and APIs: ```` ```json ```` code fences, prose before / after the JSON, output cut off mid-stream (close open strings, arrays, objects), JSON returned as an escaped string, several JSON blocks in one answer (let the user pick).
- Every fix listed in plain words ("Removed a markdown code fence", "Closed 2 unfinished objects: the output was cut off") — builds on the existing repair list in `src/lib/json/repair.ts`.
- Page text + FAQ section: "Fixing JSON from ChatGPT, Claude and other AI models".
- Keywords: fix llm json, repair json from chatgpt, ai json output invalid, remove markdown from json.
- **Done when:** a pasted ChatGPT / Claude answer containing fenced, truncated JSON formats cleanly in one click.

### 5. 🧑‍💻 Share links (JSON and JWT first)
- "Share" button: compress the input into the `#` part of the URL (never sent to our server); opening the link restores the tool state.
- Warn before sharing when the input looks like it holds a secret or a signed token.
- Size limit with a clear message for very large inputs.
- Build it as a shared helper so every later tool gets it for free.

### 6. 🧑‍💻 "Related tools" block on every tool page
- Driven by a `shelf` field in `tools-registry.ts`, using the six shelves from the strategy: `check` (check what AI wrote), `secure` (secrets & data), `cost` (AI cost & context), `build-ai` (build with AI), `code` (AI answers → code), `essentials` (everyday tools).
- Shows 3–5 tools from the same cluster + 1–2 from others; also links the matching guide.
- **Done when:** every tool page links to at least 3 other tools and 1 guide.

### 7. 👤 Search Console baseline
- Record for the last 28 days, filtered by each country (US, UK, CA, AU, DE, NL): impressions, clicks, average position, pages indexed.
- Save the numbers in the "Baseline" table below.

## Should have

### 8. 🧑‍💻 Guide: "How to decode a JWT in JavaScript and Python"
(if not done in Sprint 1) ~1,200 words, code samples, links to `/jwt`, `/timestamp`, `/jwt-generator`.

### 9. 🧑‍💻 Guide: "JWT expired or invalid signature: causes and fixes"
Cover `TokenExpiredError`, `jwt malformed`, `invalid signature`, clock skew, wrong algorithm, wrong key. Each fix links to the tool that shows the problem.

### 10. 🧑‍💻 Guide: "Why your LLM returns invalid JSON, and how to fix it"
Fences, chatter, truncation, single quotes, JSON mode vs structured outputs. Links to `/json` (AI output fixer).

### 11. 🧑‍💻 Homepage and nav update
Group tools by shelf on the homepage grid (empty shelves hidden until they have tools); add new tools to the header nav. Homepage intro starts moving from "JSON tools" to the wider message ("tools for developers working with AI"); keep it factual until the AI-era tools exist (AdSense reviewers read it).

## Could have

### 12. 🧑‍💻 Sitemap `lastModified` from real dates
Use a per-page date instead of build time so Google sees real freshness.

---

## Baseline (fill in)

| Country | Impressions | Clicks | Avg. position | Notes |
|---|---|---|---|---|
| US | | | | |
| UK | | | | |
| CA | | | | |
| AU | | | | |
| DE | | | | |
| NL | | | | |
| **Pages indexed** | | | | |

## Review checklist
- [ ] `/hash` live
- [ ] `/uuid` live
- [ ] `/jwt-generator` live
- [ ] `/json` fixes AI output (fences, chatter, truncation)
- [ ] Share links on `/json` and `/jwt`
- [ ] Related-tools block on every tool page
- [ ] Baseline recorded
- [ ] 2–3 new guides published

## Progress (18 Dec 2026)

**Done (code):**

| # | Task | Where |
|---|------|-------|
| 1 | Hash & HMAC generator: all algorithms at once, file hashing, checksum compare that names the matching algorithm, HMAC with text/hex/Base64 keys | `/hash` |
| 2 | UUID generator: v4 and v7 (monotonic), bulk 1–1000, .txt download, validator that reads version, variant and creation time | `/uuid` |
| 3 | JWT generator + secret generator: form-built claims, HS/RS/ES/PS algorithms, warnings for known and too-short secrets, `.env` line, "Open in JWT decoder" | `/jwt-generator` |
| 4 | "Fix AI output" in the JSON tool: removes fences and prose, converts Python values, reports cut-off answers, block picker when an answer has several JSON blocks | `/json` |
| 5 | Share links (`#s=`, compressed, never sent to the server) on `/json` and `/jwt`, with a warning before sharing tokens, keys or secrets. Signing keys are never put in a link | `/json`, `/jwt` |
| 6 | Related tools and guides chosen by shelf | every tool page |
| 9 | Guide: JWT expired / invalid signature | `/guides/jwt-errors` |
| 10 | Guide: why your LLM returns invalid JSON | `/guides/fix-llm-json` |
| 11 | Homepage grouped by shelf; nav groups Encode / Decode, JSON, JWT & Security, Generators & Time | `/`, header |

Task 8 (decode JWT in JS/Python) already existed.

**Checked:** `tsc`, eslint on all changed files, and `npm run build` all pass. In the production build (browser):
- Hash results match the standard test vectors (`abc`, and RFC 4231 HMAC case 2).
- UUID v7 output is ordered, and the RFC 9562 example decodes to 2022-02-22T19:22:22Z.
- The JWT generator's HS256 signature checks out with Web Crypto.
- ES256 key pairs generate, and "Open in decoder" works.
- An AI answer cut off mid-JSON (with Python `True` and a code fence) is turned into valid JSON.
- Share links round-trip, including a link pasted while already on the page.
- All new pages are in the sitemap, footer and guides index.

**Left for the owner:** #7 Search Console baseline. Fill in the Baseline table above once the domain is verified.

**Not done:** #12 (sitemap `lastModified` from real dates). Every URL still uses the build time.
