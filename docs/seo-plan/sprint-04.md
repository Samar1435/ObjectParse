# Sprint 4 — Schema & structured output checker, types from JSON

**Dates:** Mon 1 Feb → Sun 14 Feb 2027 (2 weeks) · Phase C — Auth, JSON & AI-era depth
**Goal:** Handle the AdSense decision, and add two tools developers need when building with AI: checking model output against a schema, and typing it in code.
**Count after sprint:** tools 16 → 18 (+2 landing pages: Zod, Pydantic) · guides 8 → 10

Calendar: normal working weeks everywhere. Publish **Mon 1 Feb** and **Mon 8 Feb**.

Legend: 🧑‍💻 code task · 👤 owner task

Strategy: [03-ai-era-strategy.md](03-ai-era-strategy.md) — tools for the jobs developers have now that AI is in the picture, not just JSON.

---

## Priority 0 — AdSense outcome (if decided)

- **Approved:** don't place ads yet beyond the defaults; placement work is Sprint 6. Note the approval date in Sprint 3's outcome.
- **Rejected:** this sprint's first job is fixing the stated reason (usually "low value content" or "site down / not found"). Typical fixes: more text on thin pages, remove placeholder pages, fix crawl errors. Reapply when fixed. New tools wait until this is done.

## Must have

### 1. 🧑‍💻 JSON Schema validator + structured output checker (`/json-schema-validator`)
- Two editors: schema and data. Validate against draft 2020-12 / 2019-09 / draft-07 (e.g. `ajv`, loaded only on this page).
- Error list with JSON path and line; click to jump.
- "Generate schema from this JSON" button (infer types, required keys).
- **AI mode:** paste a model's raw answer as the data — it runs the Sprint 2 AI output fixer first, then validates. Saved schemas (browser only) so developers can re-check every new output against "my schema".
- Optional simple rules beyond the schema (e.g. `end_date` after `start_date`, value in a list) for "valid JSON, wrong data" cases.
- Keywords: json schema validator, validate json against schema, json schema generator, validate llm output, structured output validator.

### 2. 🧑‍💻 JSON → TypeScript, Zod, Pydantic (`/json-to-typescript`, `/json-to-zod`, `/json-to-pydantic`)
- Start from the existing codegen panel (`src/components/tools/json/codegen-panel.tsx`); one shared generator, one page per target for search.
- TypeScript: interfaces (nested types, optional keys from arrays of objects, `unknown` for null); options `interface` vs `type`, root name, readonly.
- Zod and Pydantic: the schemas developers use to validate AI output in code; page text shows how to use them with structured outputs.
- Design it so Go / C# outputs can be added later as tabs (Sprint 7 or later).
- Keywords: json to typescript, json to ts interface, json to zod, json to pydantic, generate zod schema from json.

### 3. 🧑‍💻 Two guides
- "Your LLM's JSON is valid but the data is wrong: how to check structured output" (link `/json-schema-validator`, `/json-to-zod`).
- "Where to store a JWT: cookies vs localStorage vs memory" (link `/jwt`, `/jwt-generator`).
- Backlog for later: "How to validate JSON against a JSON Schema".

## Should have

### 4. 🧑‍💻 Shelf hub pages
One page per shelf that already has 3+ tools (likely `/json-tools`, `/security-tools`, `/encoding-tools`, `/ai-tools`), listing its tools and guides with a short intro each. These give Google a clear site structure and can rank for "json tools online" / "ai developer tools" type searches.

### 5. 👤 Search Console: first query review
Export top queries per page. Note any query with many impressions that our page doesn't directly answer — add it to the Sprint 5 / 7 backlog.

---

## Review checklist
- [ ] AdSense outcome handled (approved / fixed and reapplied)
- [ ] `/json-schema-validator` live with AI mode
- [ ] `/json-to-typescript`, `/json-to-zod`, `/json-to-pydantic` live
- [ ] 2 guides published
- [ ] Hub pages live (if done)
