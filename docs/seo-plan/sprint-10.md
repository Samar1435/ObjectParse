# Sprint 10 — Ad layout tests, regex explainer, MCP inspector & stream viewer

**Dates:** Mon 26 Apr → Sun 9 May 2027 (2 weeks) · Phase D — Authority & reach
**Goal:** Find the ad setup that earns the most per visitor without hurting speed or rankings, add one big-volume tool, and two tools for developers building AI agents.
**Count after sprint:** tools 29 → ~32

Calendar: Tue 27 Apr King's Day (NL) · Mon 3 May UK bank holiday · Thu 6 May Ascension (DE, NL). Publish on **Tue 4 May** at the latest; lighter European traffic both weeks.

Legend: 🧑‍💻 code task · 👤 owner task

Strategy: [03-ai-era-strategy.md](03-ai-era-strategy.md) — tools for the jobs developers have now that AI is in the picture, not just JSON.

---

## Must have

### 1. 🧑‍💻 + 👤 Ad placement tests (only if approved)
Run one change at a time, each for ~1 week, on a group of similar pages; compare page RPM and Core Web Vitals.

| Test | Pages | RPM before | RPM after | CLS / LCP ok? | Keep? |
|---|---|---|---|---|---|
| In-content unit below the tool vs above the SEO text | top tool pages | | | | |
| Sidebar unit on desktop | top tool pages | | | | |
| Auto ads on guides only | guides | | | | |

Rules: never put ads where they can be mistaken for tool buttons; never inside the tool's input/output area.

### 2. 🧑‍💻 Regex tester with plain-English explanation (`/regex`)
- JavaScript regex with flags, live match highlighting, groups table, replace preview, common-pattern library (email, URL, UUID, ISO date).
- What makes it different: a plain-English, part-by-part explanation of the pattern — for reading regex an AI wrote before trusting it — and a "test cases" box (should match / shouldn't match) that turns red when the regex is wrong.
- High competition — only ship if it's genuinely good; otherwise move to the next plan.
- Keywords: regex tester, regex explainer, regex online, javascript regex tester.

### 3. 🧑‍💻 MCP inspector (`/mcp-inspector`)
- Paste a `tools/list` response, a tool definition or a JSON-RPC log (one message per line) → validates each message and tool definition, flags tools a client would silently drop (bad name, invalid schema), explains JSON-RPC error codes (`-32600`, `-32601`, `-32602`…), and spots non-JSON lines (a sign of logging to stdout on stdio transport).
- Reuses the `/tool-schema` rules (MCP target). Rules dated, re-checked each quarter.
- Keywords: mcp inspector online, mcp tool schema validator, mcp json-rpc error, mcp tool not showing.

### 4. 🧑‍💻 Error-message pages
From Search Console queries, pick the top 3 error messages people search that land on us (e.g. "jwt malformed", "unexpected end of JSON input", "invalid character in base64"), plus 2 AI-era ones: "Unexpected token \` in JSON" (markdown fences from AI output) and "MCP tool not showing up in Claude / Cursor". Write a focused page for each.

## Should have

### 5. 🧑‍💻 Stream viewer (`/stream-viewer`)
- Paste a raw streamed AI response (SSE `data:` lines, or chunks) → rebuild the final text / JSON / tool-call arguments; a slider shows the partial result at any point.
- Keywords: parse partial json, streaming json viewer, sse to json.

### 6. 👤 Phase D review
Backlinks gained, launch traffic, recipes usage, feedback received, RPM by country, impressions trend vs baseline.

---

## Review checklist
- [ ] At least 2 ad tests completed and recorded
- [ ] `/regex` live (or consciously deferred)
- [ ] `/mcp-inspector` live
- [ ] 5 error-message pages published
- [ ] `/stream-viewer` live (if done)
- [ ] Phase D review written
