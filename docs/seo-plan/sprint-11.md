# Sprint 11 — Push page 2 onto page 1 & JSONL validator

**Dates:** Mon 10 May → Sun 23 May 2027 (2 weeks) · Phase E — Optimise & expand
**Goal:** Use 4+ months of Search Console data to lift the pages closest to page 1, clean up what doesn't work, and add the next AI-era tools.
**Count after sprint:** tools 32 → ~33–35

Calendar: Mon 17 May Whit Monday (DE, NL). Publish on **Tue 11 May** and **Tue 18 May**.

Legend: 🧑‍💻 code task · 👤 owner task

Strategy: [03-ai-era-strategy.md](03-ai-era-strategy.md) — tools for the jobs developers have now that AI is in the picture, not just JSON.

---

## Must have

### 1. 👤 + 🧑‍💻 "Striking distance" list
Search Console → queries with average position **8–20** and the most impressions, per target country. Take the top 10.

| Query | Page | Position | Impressions | What we changed |
|---|---|---|---|---|
| | | | | |

For each: answer the query directly near the top of the page, add an example or FAQ, add internal links from 2–3 related pages using that wording, tighten the title.

### 2. 👤 + 🧑‍💻 Prune or merge
Pages with no impressions after 3+ months: improve once, merge into a stronger page (with a redirect), or remove from the sitemap. Record the decision for each.

### 3. 🧑‍💻 Speed pass
- Bundle analysis; make sure Monaco and large libraries (YAML, ajv, tokenizers, secret patterns) load only where used.
- OG image and font weight; check mobile LCP / INP on the 10 most visited pages.
- Record before/after Lighthouse scores.

## Should have

### 4. 🧑‍💻 JSONL / fine-tuning file validator (`/jsonl-validator`)
- Line-by-line errors (not one object per line, blank lines, trailing commas, comments, BOM); handles large files by streaming them in the browser.
- Format checks per provider for fine-tuning and batch files (chat `messages` shape, roles, required fields); rules dated.
- Convert JSON array ⇄ JSONL; "show first N lines" preview.
- Keywords: jsonl validator, validate jsonl online, json to jsonl, fine-tuning jsonl format error.

### 5. 🧑‍💻 Structured-data audit
Validate `SoftwareApplication`, `FAQPage` and article markup on all pages with Google's Rich Results Test; fix errors.

### 6. 🧑‍💻 Prompt template tester (`/prompt-tester`)
Fill `{{variables}}`, preview the final prompt, token count and cost, compare two versions side by side (diff). Saved in the workspace.

### 7. 🧑‍💻 Context fitter (`/context-fitter`)
Paste or drop several files → total tokens vs a chosen model's context window; strip comments / whitespace, minify, convert data to cheaper formats, and show what fits.

## Could have

### 8. 🧑‍💻 Base32 / hex / binary / text converter (`/text-converter`)
Moved from Sprint 8. Text ⇄ hex ⇄ binary ⇄ Base32 ⇄ decimal bytes; UTF-8 / UTF-16 option. Keywords: text to hex, hex to text, text to binary, base32 decode.

---

## Review checklist
- [ ] 10 striking-distance pages improved
- [ ] Prune / merge decisions made
- [ ] Speed pass done with scores recorded
- [ ] `/jsonl-validator` live
- [ ] Structured data has no errors
