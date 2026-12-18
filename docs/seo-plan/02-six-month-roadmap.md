# Objectparse — 6-month roadmap

**Period:** Mon 21 Dec 2026 → Sun 20 Jun 2027 · 13 two-week sprints
**Markets:** United States, United Kingdom, Canada, Australia, Germany, Netherlands
**Goal:** get AdSense approved, grow organic search traffic from these markets, and turn that traffic into ad revenue.

Research behind this plan: [01-research.md](01-research.md). Sprint 1 detail: [sprint-01.md](sprint-01.md).
**Product direction (18 Dec 2026):** [03-ai-era-strategy.md](03-ai-era-strategy.md) — Objectparse is the place developers get their work done now that AI is in the picture, not a JSON-only site. Sprints 2–13 below include those changes.

---

## 1. Strategy in one page

1. **Be approvable first.** Legal pages, `ads.txt`, Google's consent message for UK/EU, correct domain, no empty ad boxes. (Sprint 1)
2. **Win the long tail, not the head terms.** jwt.io, jsonformatter.org and base64decode.org own the big keywords. We target specific searches ("fix invalid json", "jwt expiration checker", "base64 to pdf") where a new site can reach page 1.
3. **Build clusters, not random tools.** Every new tool belongs to one of four clusters and links to its neighbours:

   | Cluster | Today | Adds over 6 months |
   |---|---|---|
   | **JSON** | Formatter / validator / repair | JSON ⇄ CSV, JSON ⇄ YAML, JSON diff, JSON Schema validator, JSON → TypeScript / Go / C# |
   | **Auth & security** (highest ad value) | JWT decode / encode / verify | JWT generator, JWT secret generator, hash & HMAC generator, PEM ⇄ JWK, JWKS viewer, SAML decoder, OAuth / Auth Inspector |
   | **Encoding** | Base64 family (5 tools) | URL encode / decode, HTML entities, Base32, hex / binary / text |
   | **Time & generators** | — | Unix timestamp converter, UUID generator, cron explainer, regex tester |
   | **AI era** (the growth bet) | — | AI output fixer, diff checker, token counter, structured output checker, JSON → Zod / Pydantic, secret scanner, redactor, tool / function schema checker, AI API cost calculator, curl → code, package checker, MCP inspector, stream viewer, JSONL validator, prompt tester, context fitter |

   From Sprint 2 the registry groups tools into the six **shelves** of the strategy (check AI code · secrets & data · AI cost & context · build with AI · AI answers → code · everyday essentials); the clusters above map onto them.

4. **Every tool page is also an article.** 400+ words of original explanation, worked examples and FAQs, so reviewers and Google see real content around the tool.
5. **Guides catch problems people search.** Error messages ("unexpected token in JSON", "jwt malformed", "invalid signature") and how-tos per language ("decode jwt in python") — each linking to a tool.
6. **Measure, then double down.** From February, Search Console data per country decides what we build next.
7. **Developers build their own and shape the site.** Share links (Sprint 2), workspace and recipes (Sprint 8), feedback (Sprint 7), feedback-driven fixes (Sprint 12), community decisions (Sprint 13).

## 2. Calendar: seasons, holidays and time zones

Developer searches follow the working week. Publish new pages **Monday or Tuesday**; deploy risky changes **Friday evening to Sunday (UTC)**, when traffic is lowest.

| Dates | Event | What it means for us |
|---|---|---|
| 21 Dec – 1 Jan | Christmas / New Year | Traffic low everywhere. Build foundations. |
| 4 Jan | Developers back at work | Rebound. Have new pages indexed by now. |
| January | Advertisers' new-year budgets ramp slowly | Ad rates usually lowest of the year; fine — we aren't approved yet. |
| 18 Jan (US), 26 Jan (AU) | MLK Day, Australia Day | One-day dips. |
| Late Jan – early Feb | Australian summer break ends | AU traffic picks up. |
| 15 Feb (US) | Presidents' Day | Small US dip. |
| Late March | Quarter-end ad spend | Ad rates usually climb before quarter end. |
| 26 – 29 Mar | Easter (UK, DE, NL, AU, CA) | Avoid launches/outreach that week. |
| March (typical) | Google core updates often roll out in spring | Watch rankings; don't panic over a week of movement. |
| 25 Apr (AU), 27 Apr (NL) | Anzac Day, King's Day | One-day dips. |
| 1, 6, 17 May (DE); 3, 31 May (UK); 31 May (US) | May holidays | Lighter weeks in Europe. |
| June | Quarter-end + AU financial year end (30 Jun) | Ad rates usually high — good month for revenue tuning. |

**Working hours in UTC** — AU 22:00–06:00 · DE/NL 08:00–16:00 · UK 09:00–17:00 · US/CA East 14:00–22:00 · US/CA West 17:00–01:00.
Weekday traffic is close to round-the-clock, so uptime and speed matter at all hours.

## 3. Phases

| Phase | Sprints | Dates | Theme |
|---|---|---|---|
| **A. Foundation** | 1 | 21 Dec – 3 Jan | AdSense-ready, indexed, measurable |
| **B. Breadth for approval** | 2 – 3 | 4 Jan – 31 Jan | Reach ~15 tools + ~8 guides, **apply for AdSense** |
| **C. Auth & JSON depth** | 4 – 7 | 1 Feb – 28 Mar | High-value auth cluster, JSON converters, error-message guides |
| **D. Authority & reach** | 8 – 10 | 29 Mar – 9 May | Backlinks, launches, encoding & devops tools, ad layout |
| **E. Optimise & expand** | 11 – 13 | 10 May – 20 Jun | Data-driven improvements, German pages test, RPM tuning, next plan |

## 4. Sprint by sprint

Each sprint has its own file with detailed tasks, acceptance checks and calendar notes (linked in each heading). Refine the file at the start of the sprint using the latest Search Console data.

### Phase A — Foundation

**Sprint 1 · 21 Dec – 3 Jan** — see [sprint-01.md](sprint-01.md)
Real domain · Privacy / Terms / About / Contact · `ads.txt` · Google consent message · Search Console · **Unix timestamp converter** · **URL encode/decode** · hide empty ad slots · JWT & JSON long-tail sections.
_Tools: 7 → 9._

### Phase B — Breadth for approval

**[Sprint 2](sprint-02.md) · 4 – 17 Jan**
- Tools: **Hash generator** (MD5, SHA-1, SHA-256, SHA-512) with **HMAC** mode · **UUID / GUID generator** (v4, v7, bulk) · **JWT generator & secret generator**.
- **AI output fixer** in `/json` (code fences, chatter, cut-off output) · **share links** for `/json` and `/jwt`.
- Guide: "Why your LLM returns invalid JSON".
- "Related tools" block on every tool page (cluster interlinking).
- Guides: "How to decode a JWT in JavaScript and Python" · "JWT expired / invalid signature: causes and fixes".
- Search Console: first look at impressions by country; record baseline.
_Tools: 9 → 12. Guides: 3 → 5._

**[Sprint 3](sprint-03.md) · 18 – 31 Jan**
- Tools: **JSON ⇄ CSV** · **JSON ⇄ YAML** · **diff checker** for text, code and JSON · **token counter**.
- Guides: "Unexpected token in JSON: what it means and how to fix it" · "base64 vs base64url" · "JSON vs YAML (and which uses fewer AI tokens)".
- AdSense readiness review against the checklist in 01-research §5 → **apply for AdSense (target: Fri 29 Jan)**.
_Tools: 12 → 16. Guides: 5 → 8._

### Phase C — Auth, JSON & AI-era depth

**[Sprint 4](sprint-04.md) · 1 – 14 Feb**
- Tools: **JSON Schema validator + structured output checker** (AI mode) · **JSON → TypeScript, Zod, Pydantic** (then Go, C# as options of the same tool).
- Guides: "Your LLM's JSON is valid but the data is wrong" · "Where to store a JWT (cookies vs localStorage)".
- If AdSense is rejected: fix the stated reason first, reapply when fixed; this takes priority over new tools.
_Tools: 16 → 18._

**[Sprint 5](sprint-05.md) · 15 – 28 Feb**
- Tools: **PEM ⇄ JWK converter** · **JWKS viewer / fetcher** · **secret scanner** · **redactor**.
- JWT tool: "verify with JWKS URL" option (should have).
- Guides: "RS256 vs HS256" · "I pasted an API key into ChatGPT (or committed it): what to do now".
- First Search Console review: which pages get impressions but low clicks → rewrite titles/descriptions.
_Tools: 18 → 22._

**[Sprint 6](sprint-06.md) · 1 – 14 Mar**
- Tools: **SAML response decoder** · **tool / function schema checker** (OpenAI, Anthropic, Gemini, MCP) · **AI API cost calculator** · decide on **Auth Inspector**.
- Guides: "Decode a SAML response" · "Invalid schema for function: additionalProperties must be false".
- If approved: place first ad units (one leaderboard, one in-content) on the top 5 pages only; measure Core Web Vitals impact.
_Tools: 22 → 25–26._

**[Sprint 7](sprint-07.md) · 15 – 28 Mar**
- Language how-to guides, one per language, each linking to JWT / Base64 / JSON tools: JavaScript/Node, Python now; Java, C#, Go in Sprint 9.
- AI-era articles: "How to check AI-generated code before you ship it" · "How much does the OpenAI / Claude / Gemini API cost per month?".
- **Feedback v1** on every tool page (once the approach is decided).
- Content refresh: expand the 5 pages with most impressions (more examples, FAQs matching real search queries from Search Console).
- Avoid launches in Easter week (26–29 Mar).

### Phase D — Authority & reach

**[Sprint 8](sprint-08.md) · 29 Mar – 11 Apr**
- **Workspace + recipes v1** (chain tools into saved, shareable workflows; 5 starter recipes).
- Tools: **curl → code** · **HTML entity encode/decode** (Base32 / text converter moves to Sprint 11).
- Backlinks (low effort, legitimate): submit to developer-tool directories and "awesome" lists on GitHub (incl. AI developer-tool lists); open-source a small helper (e.g. the AI output fixer or secret-scanner patterns) with a link back.
_Tools: 25 → ~27._

**[Sprint 9](sprint-09.md) · 12 – 25 Apr**
- Tools: **Cron expression explainer / builder** · **package checker** (does the package an AI suggested exist?).
- Launch posts led by recipes and the AI-era tools: "Show HN" and a dev.to / Hashnode article (privacy angle or "what I check before shipping AI code"), timed for **Tuesday 09:00 ET** (afternoon UK/EU, late evening AU). Every post invites feedback.
- Language guides: Java, C#, Go.
_Tools: 27 → ~29._

**[Sprint 10](sprint-10.md) · 26 Apr – 9 May**
- Ads: test placements (sidebar vs in-content), auto-ads on/off, on a few pages at a time; keep CLS green.
- Tools: **Regex tester with plain-English explanation** (high volume, high competition; build it well or skip) · **MCP inspector** · **stream viewer** (should have).
- Content: error-message pages for the top errors seen in Search Console queries, plus two AI-era errors.
_Tools: 29 → ~32._

### Phase E — Optimise & expand

**[Sprint 11](sprint-11.md) · 10 – 23 May**
- Double down: for the top 10 queries by impressions where average position is 8–20, improve the page (content, examples, title) to push onto page 1.
- Prune or merge pages with no impressions after 3 months.
- Speed pass: bundle size, Monaco lazy-load, image/OG weight.
- Tools: **JSONL / fine-tuning file validator**; should have: **prompt template tester**, **context fitter**.

**[Sprint 12](sprint-12.md) · 24 May – 6 Jun**
- Experiment: **German landing pages** for the 3 pages with the most German impressions (`/de/...` with `hreflang`). Keep only if they gain impressions within 4 weeks.
- Ad revenue tuning for June quarter-end: confirm best placements from Sprint 10 and roll them out site-wide.
- **Feedback-driven fixes:** build the top 3 requests from developers; publish a "Built from your feedback" changelog.

**[Sprint 13](sprint-13.md) · 7 – 20 Jun**
- 6-month review: traffic, revenue (RPM by country), rankings, returning visitors, recipes and feedback, what worked, what didn't.
- Community decisions: recipe gallery, tool request board, newsletter, brand name.
- Write the next 6-month plan.
- Buffer for anything that slipped.

## 5. Targets

Traffic for a new domain is hard to predict, so **targets for traffic and revenue are set from the January baseline** in Search Console. What we can commit to:

| By end of | Tools live | Guides | Other |
|---|---|---|---|
| Sprint 1 (3 Jan) | 9 | 3–4 | All AdSense compliance items done; Search Console verified |
| Sprint 3 (31 Jan) | 16 | 8 | AdSense application submitted; AI output fixer + share links live |
| Sprint 7 (28 Mar) | ~25 | ~18 | AdSense approved and ads live on top pages; feedback v1 live |
| Sprint 10 (9 May) | ~32 | ~26 | 10+ quality backlinks; launch done; recipes live |
| Sprint 13 (20 Jun) | ~35 | ~28+ | 6-month review + community decisions + next plan |

**Leading indicators to watch every two weeks (Search Console, filter by country):**
- Pages indexed vs submitted (aim: every published page indexed within 2 weeks).
- Total impressions — should grow every sprint.
- Number of queries in positions 1–10 and 11–20.
- Click-through rate on pages with many impressions (aim to beat ~2–3%; rewrite titles if lower).
- After approval: page RPM per country (AdSense → Reports → by country).

## 6. Working rhythm

**Every day** you say what we're doing today; the default is the next unfinished task in the current `sprint-NN.md`.
**Monday / Tuesday:** publish new tools and guides.
**Wednesday:** quick Search Console check (new queries, indexing errors).
**Friday – Sunday:** deploys with more risk, refactors, performance work.
**Last day of each sprint:** review checklist, write the next `sprint-NN.md` from this roadmap, adjusted to the data.

## 7. Risks

| Risk | Mitigation |
|---|---|
| AdSense rejected ("low value content") | Fix the named reason; add depth to tool pages; reapply. Up to 2 attempts are budgeted in Phase C. |
| UK/EU visitors see no ads | Google consent message live from Sprint 1. |
| Google core update moves rankings | Don't react to single-week drops; keep building quality pages. |
| AI answers in search reduce clicks on simple how-to queries | Interactive tools are less affected than articles; keep guides tied to a tool. |
| Heavy pages hurt Core Web Vitals once ads load | Limit ad units per page; reserve space only where an ad actually loads; speed pass in Sprint 11. |
| Plan is based on estimated keyword data | Replace estimates with Search Console numbers from Sprint 2 onward. |
| AI-era queries are newer and smaller today | Keep the classic tools for steady traffic; treat the AI shelf as the growth bet and judge it in the Phase C/D reviews. |
| Provider rules and prices change (schemas, MCP, model prices) | "Last checked" dates on those pages; prices checked monthly, rules each quarter. |
| More tools per sprint than before | Every sprint keeps must / should / could; slipped items go to Sprint 13's buffer, never at the cost of AdSense work. |
| Wrong production domain breaks indexing | Fixed and checked in Sprint 1, task 1. |
