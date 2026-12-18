# Sprint 6 — SAML, AI tool schemas, AI cost calculator & first ads

**Dates:** Mon 1 Mar → Sun 14 Mar 2027 (2 weeks) · Phase C — Auth, JSON & AI-era depth
**Goal:** Reach the enterprise SSO audience (highest-paying advertisers), add two tools for developers building with AI — a tool / function schema checker and an AI API cost calculator — and, if approved, put the first ads live without hurting speed.
**Count after sprint:** tools 22 → 25–26 · guides 12 → 14

Calendar: normal weeks. Spring is a common time for Google core updates — watch rankings but don't react to a single week.

Legend: 🧑‍💻 code task · 👤 owner task

Strategy: [03-ai-era-strategy.md](03-ai-era-strategy.md) — tools for the jobs developers have now that AI is in the picture, not just JSON.

---

## Must have

### 1. 🧑‍💻 SAML response decoder (`/saml-decoder`)
- Paste a SAMLResponse (Base64, or URL-encoded from a POST/redirect) → decoded, pretty-printed XML.
- Summary panel: issuer, subject / NameID, audience, NotBefore / NotOnOrAfter (linked to `/timestamp`), attributes table, whether it's signed / encrypted.
- Handle deflated redirect-binding requests too.
- Keywords: saml decoder, decode saml response, saml response viewer, saml assertion decoder.

### 2. 🧑‍💻 Tool / function schema checker (`/tool-schema`)
- Paste a tool / function definition or a plain JSON Schema; pick a target: **OpenAI (strict)**, **Anthropic**, **Gemini**, **MCP**.
- Lists what the target will reject and why, e.g. strict mode needs `additionalProperties: false` and every property in `required`; unsupported keywords (`allOf`, `not`, `if/then/else`, some `format`s); MCP tool names must match `^[a-zA-Z0-9_-]{1,64}$`.
- "Fix it" produces a corrected version; "Convert to…" another provider's format.
- Every rule shows **"Last checked: <date>"** with a link to the provider's docs; re-check the rules each quarter.
- Keywords: function calling schema validator, openai tool schema, structured outputs schema, json schema to openai function, mcp tool schema.

### 3. 🧑‍💻 AI API cost calculator (`/ai-cost-calculator`)
- Input tokens, output tokens, requests per day (or paste text → uses the token counter) → cost per request / day / month across major models; side-by-side comparison; cached-input and batch discounts where providers offer them.
- Prices in one data file with a "Prices checked: <date>" line; **👤 check prices monthly** (add to the Wednesday routine).
- Keywords: openai api cost calculator, claude api pricing calculator, llm cost calculator, gpt token cost.

### 4. 🧑‍💻 Decide on Auth Inspector
The hidden `/auth-inspector` tool exists. Either finish it (clear copy, safety notes, SEO content) and publish as "OAuth / OIDC token inspector", or leave it hidden and note why. Write the decision here: ____

### 5. 🧑‍💻 Two guides
- "How to decode and read a SAML response" (link `/saml-decoder`).
- "Invalid schema for function: additionalProperties must be false — and other tool schema errors" (link `/tool-schema`).
- Backlog for later: "OAuth 2.0 tokens explained: access token, refresh token, ID token".

### 6. 🧑‍💻 + 👤 First ad placements (only if AdSense approved)
- 👤 Create ad units in AdSense: one leaderboard, one in-content; put the slot IDs in the host's env variables (`NEXT_PUBLIC_ADSENSE_SLOT_*`) and redeploy.
- 🧑‍💻 Place them on the **top 5 pages by traffic only**.
- Before / after Lighthouse mobile on those pages; CLS must stay "good".
- Leave auto-ads off for now (tested in Sprint 10).

## Should have

### 7. 👤 Revenue tracking setup
In AdSense, check reports by country and by page are visible. Start a simple log (week, page views, RPM by country) in this file or a sheet.

---

## Review checklist
- [ ] `/saml-decoder` live
- [ ] `/tool-schema` live with dated rules
- [ ] `/ai-cost-calculator` live with dated prices
- [ ] Auth Inspector decision recorded
- [ ] 2 guides published
- [ ] Ads on top 5 pages (if approved) with CLS still good
