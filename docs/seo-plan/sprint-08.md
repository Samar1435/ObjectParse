# Sprint 8 — Workspace & recipes v1, curl → code, first backlinks

**Dates:** Mon 29 Mar → Sun 11 Apr 2027 (2 weeks) · Phase D — Authority & reach
**Goal:** Ship the first "build your own" features (workspace + recipes) so developers come back, add curl → code, and start earning legitimate links.
**Count after sprint:** tools 25 → ~27

Calendar: **Mon 29 Mar is Easter Monday** (UK, DE, NL, AU, CA) — first day is quiet; publish on **Tue 30 Mar** and **Tue 6 Apr**.

Legend: 🧑‍💻 code task · 👤 owner task

Strategy: [03-ai-era-strategy.md](03-ai-era-strategy.md) — tools for the jobs developers have now that AI is in the picture, not just JSON.

---

## Must have

### 1. 🧑‍💻 Workspace and history
- Every tool keeps recent inputs in the browser (extend `src/lib/history.ts`): reopen, pin, rename, delete, clear all.
- A `/workspace` page listing pinned items across all tools.
- Nothing leaves the browser; a clear "stored only on this device" note and one-click clear.

### 2. 🧑‍💻 Recipes v1 (`/recipes`)
- Chain tools into a saved workflow: each tool exposes a simple "step" (input → output + messages). Start with the tools that already hand off to each other (Base64, JSON fixer, schema check, codegen, secret scanner, redactor, token counter).
- Build, run, save (browser), and share as a link (reuses the Sprint 2 share-link helper).
- Ship 5 starter recipes, each with a short page:
  - *Safe to paste into AI:* secret scan → redact → token count → copy
  - *Fix AI output:* AI output fixer → schema check → TypeScript / Zod types
  - *Decode an API payload:* Base64 → JSON format
  - *Check a JWT from logs:* redact other fields → JWT decode → timestamp
  - *Compare AI's change:* diff (original vs AI version)
- **Done when:** a recipe can be built, saved, shared and re-opened by link on another browser.

### 3. 🧑‍💻 curl → code (`/curl-to-code`)
- Paste a `curl` command (from docs, browser DevTools or an AI answer) → `fetch`, axios, Python `requests`, Go `net/http`, PHP.
- Shows headers, body and auth separately; flags secrets in the command and offers to mask them (secret scanner).
- Keywords: curl to python, curl to fetch, curl to javascript, convert curl command.

### 4. 🧑‍💻 HTML entity encoder / decoder (`/html-entities`)
- Named, decimal and hex entities; "encode only unsafe characters" vs "encode all non-ASCII".
- Keywords: html entity encoder, html decode online, escape html.
- (Base32 / hex / binary / text converter moves to Sprint 11 as a "could have".)

### 5. 👤 + 🧑‍💻 Backlinks (legitimate only — no paid links, no link farms)
- Submit to developer-tool directories and lists (e.g. relevant GitHub "awesome" lists via pull request — including AI / LLM developer-tool lists — open-source tool directories, AlternativeTo listing as an alternative to jwt.io / jsonformatter.org).
- 🧑‍💻 Open-source one small piece (best candidates: the AI output fixer or the secret-scanner patterns) as a GitHub repo / npm package with a link back.
- Keep a list below.

| Where | Date | Status | Link live? |
|---|---|---|---|
| | | | |

## Should have

### 6. 🧑‍💻 Hub page refresh
Add the new tools to their shelf hub pages; add a "Recipes" link to the header nav.

---

## Review checklist
- [ ] Workspace + history live on all tools
- [ ] `/recipes` live with 5 starter recipes, shareable by link
- [ ] `/curl-to-code` live
- [ ] `/html-entities` live
- [ ] At least 5 backlink submissions made
- [ ] One open-source repo or package published
