# Sprint 7 — Language guides, AI-era articles, feedback v1 & content refresh

**Dates:** Mon 15 Mar → Sun 28 Mar 2027 (2 weeks) · Phase C — Auth, JSON & AI-era depth
**Goal:** Capture "how to … in <language>" searches and the new AI-era problem searches, open the first feedback channel, and strengthen the pages that already get impressions.
**Count after sprint:** tools ~25 · guides 14 → ~18

Calendar: **Easter: Good Friday 26 Mar → Easter Monday 29 Mar** (UK, DE, NL, AU, CA). Publish everything by **Tue 23 Mar**; no launches or outreach that week. Quarter-end: ad rates usually rise in late March.

Legend: 🧑‍💻 code task · 👤 owner task

Strategy: [03-ai-era-strategy.md](03-ai-era-strategy.md) — tools for the jobs developers have now that AI is in the picture, not just JSON.

---

## Must have

### 1. 🧑‍💻 Two language guides (pick from Search Console data; default set below)
Each ~1,200 words, covering JWT decode/verify, Base64 encode/decode and JSON parse/pretty-print in that language, linking to the matching tools.
- JavaScript / Node.js
- Python
(Java, C#, Go follow in Sprint 9.)

### 2. 🧑‍💻 Two AI-era problem articles
Each ~1,200 words, original, with a checklist or worked example, linking to the tools that solve the problem.
- "How to check AI-generated code before you ship it" (link `/diff`, `/secret-scanner`, `/json-schema-validator`; package checker once live).
- "How much does the OpenAI / Claude / Gemini API cost per month?" (link `/ai-cost-calculator`, `/token-counter`; dated prices).

### 3. 🧑‍💻 Feedback v1 (only once we've decided how — see strategy §6)
- Default proposal: a small "Was this useful? / What's missing?" box at the bottom of every tool page, plus a "Request a tool" link in the footer.
- Answers stored with a simple form service or a small endpoint; no personal data required; Privacy Policy updated before it goes live.
- 👤 Decide the storage option and who reads the feedback weekly.

### 4. 🧑‍💻 + 👤 Refresh the top 5 pages by impressions
For each: add examples and FAQ entries that match the real queries in Search Console, update the "last updated" date, check the title still matches the top query.

### 5. 👤 Check Sprint 5 title rewrites
Fill in "CTR after 4 weeks" in [sprint-05.md](sprint-05.md). Keep the winners, revert the losers.

## Should have

### 6. 🧑‍💻 JSON → Go / C# tabs on `/json-to-typescript`
If Search Console shows demand. Separate pages only if queries are big enough to justify them.

### 7. 👤 Phase C review
Count tools / guides, AdSense status, impressions trend per country since the baseline, and how the AI-era tools (AI output fixer, token counter, schema checkers, secret scanner, cost calculator) perform against the classic ones. Note anything that changes the plan for Phase D.

---

## Review checklist
- [ ] 2 language guides + 2 AI-era articles published (before Easter)
- [ ] Feedback v1 live (or decision recorded)
- [ ] Top 5 pages refreshed
- [ ] CTR test results recorded
- [ ] Phase C review written
