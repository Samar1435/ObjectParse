# Sprint 3 — Converters, diff checker, token counter & AdSense application

**Dates:** Mon 18 Jan → Sun 31 Jan 2027 (2 weeks) · Phase B — Breadth for approval
**Goal:** Reach ~16 tools and ~8 guides, pass the AdSense checklist, and **apply for AdSense by Fri 29 Jan**.
**Count after sprint:** tools 12 → 16 · guides 5 → 8

Calendar: Mon 18 Jan US holiday (MLK Day) and Tue 26 Jan Australia Day — publish on **Tue 19 Jan** and **Mon 25 Jan**. Australian summer break ends; AU traffic starts rising.

Legend: 🧑‍💻 code task · 👤 owner task

Strategy: [03-ai-era-strategy.md](03-ai-era-strategy.md) — tools for the jobs developers have now that AI is in the picture, not just JSON.

---

## Must have

### 1. 🧑‍💻 JSON ⇄ CSV converter (`/json-to-csv`)
- JSON array → CSV with nested-object flattening (`a.b.c` columns), delimiter choice (`,` `;` tab), header toggle, download .csv.
- CSV → JSON with type detection (numbers, booleans, null).
- Table preview of the result. "Open in JSON formatter" button.
- Keywords: json to csv, convert json to csv online, csv to json, json to excel.

### 2. 🧑‍💻 JSON ⇄ YAML converter (`/json-to-yaml`)
- Both directions, indent choice, comments warning (YAML comments are lost going to JSON).
- Keywords: json to yaml, yaml to json, yaml converter online.
- Needs a YAML library (e.g. `yaml`); check bundle size and load it only on this page.

### 3. 🧑‍💻 Diff checker for text, code and JSON (`/diff`, plus `/json-diff` landing page)
- The first "check what AI wrote" tool: paste the original and the AI's version, see exactly what changed.
- Line and word diff for any text or code; ignore-whitespace and ignore-case options; side-by-side and inline views.
- JSON mode (auto-detected): semantic diff that ignores key order and formatting, with added / removed / changed paths.
- Use the `diff` package already in `package.json`.
- Keywords: diff checker, compare text online, compare code, json compare, json diff online.

### 4. 🧑‍💻 Token counter (`/token-counter`)
- Paste text, code or data → token count for major model families, characters, words, and an estimated cost per 1M calls (feeds the Sprint 6 cost calculator).
- Data mode: same data shown as JSON, minified JSON, YAML, CSV and TOON with token counts side by side (reuses the converters above) — "which format is cheapest in a prompt?"
- Use an open tokenizer where one exists (OpenAI-style BPE); where a provider's tokenizer isn't public, label the number as an estimate. Load the tokenizer only on this page.
- Keywords: token counter, llm token counter, openai token counter, claude token count, json vs yaml tokens.

### 5. 🧑‍💻 Three guides
- "Unexpected token in JSON: what it means and how to fix it" (covers the browser and Node error texts; link `/json` repair).
- "Base64 vs Base64url: differences and when to use each" (link `/base64`, `/jwt`).
- "JSON vs YAML: differences, pros and cons — and which uses fewer AI tokens" (link `/json-to-yaml`, `/token-counter`; use our own measured numbers).

### 6. 🧑‍💻 + 👤 AdSense readiness review
Go through every item of the checklist in [01-research.md §5](01-research.md) and tick it below. Fix anything red before applying.

- [ ] Privacy, Terms, About, Contact pages live and in footer
- [ ] `ads.txt` live at the root domain
- [ ] Google consent message live for EEA / UK / Switzerland
- [ ] Every tool page has 400+ words of original text + FAQ
- [ ] ~16 tools and ~8 guides live
- [ ] Production `SITE_URL` correct; HTTPS; no broken links (run a link check)
- [ ] Site indexed in Search Console (most pages under "Indexed")
- [ ] No empty ad placeholders
- [ ] Mobile layout checked on a real phone

### 7. 👤 Apply for AdSense — target **Fri 29 Jan**
- AdSense → Sites → add / request review for the domain.
- Write the date applied in "Outcome" below. Review usually takes days to a few weeks.

## Should have

### 8. 🧑‍💻 Link check and 404 page
Add a helpful 404 page (search + tool list). Fix any broken internal links found in task 5.

### 9. 🧑‍💻 Title and description pass
Every tool title follows "Primary keyword — secondary keyword | Objectparse" and is under ~60 characters; descriptions under ~155 characters and mention "runs in your browser".

---

## Outcome (fill in)
- AdSense applied on: ____
- Decision: ____ (approved / rejected — reason)

## Review checklist
- [ ] `/json-to-csv`, `/json-to-yaml`, `/diff` (+ `/json-diff`), `/token-counter` live
- [ ] 3 guides published (total ~8)
- [ ] Readiness checklist all green
- [ ] AdSense application submitted
