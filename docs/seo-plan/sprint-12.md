# Sprint 12 — German pages test, revenue tuning & feedback-driven fixes

**Dates:** Mon 24 May → Sun 6 Jun 2027 (2 weeks) · Phase E — Optimise & expand
**Goal:** Test whether German-language pages earn extra traffic, roll out the best ad setup before the June quarter-end, and build what developers asked for.

Calendar: **Mon 31 May** — UK spring bank holiday and US Memorial Day. Publish on **Tue 25 May** and **Tue 1 Jun**. June: quarter-end and Australia's financial year end (30 Jun) — ad rates are usually high.

Legend: 🧑‍💻 code task · 👤 owner task

Strategy: [03-ai-era-strategy.md](03-ai-era-strategy.md) — tools for the jobs developers have now that AI is in the picture, not just JSON.

---

## Must have

### 1. 🧑‍💻 German landing pages experiment
- Pick the 3 pages with the most impressions from Germany.
- Create `/de/<slug>` versions: translated page text, FAQ and metadata written for German searches (e.g. "JSON formatieren", "JWT dekodieren", "Base64 dekodieren"); the tool UI can stay English at first.
- Add `hreflang` links (`en` ↔ `de`, plus `x-default`) and include them in the sitemap.
- **Success test (check in Sprint 13 + 4 weeks after):** the `/de/` pages gain German impressions without the English pages losing them. If not, remove them.

### 2. 🧑‍💻 + 👤 Roll out the winning ad setup
Apply the placements that won in Sprint 10 site-wide; keep the "no ads in the tool area" rule. Confirm CLS stays good.

### 3. 👤 + 🧑‍💻 Feedback-driven fixes
Read all feedback and tool requests since Sprint 7 and the launch. Pick the top 3 (most requested / quickest win), build them, and list them in a public "Built from your feedback" changelog entry.

| Request | Times asked | Decision | Shipped? |
|---|---|---|---|
| | | | |

## Should have

### 4. 🧑‍💻 Netherlands check
Netherlands developers search in English, so no Dutch pages. Just check NL impressions / RPM in the reports and note anything unusual.

### 5. 🧑‍💻 Two more guides from the backlog
Highest-impression queries with no matching page; prefer AI-era problems from the strategy list (e.g. "AI suggested a package that doesn't exist", "How to fit a large codebase into the context window").

---

## Review checklist
- [ ] 3 German pages live with hreflang
- [ ] Winning ad setup live site-wide
- [ ] Top 3 feedback requests shipped and announced
- [ ] Country report reviewed (incl. NL)
