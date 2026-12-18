# Sprint 9 — Cron explainer, package checker & launch week

**Dates:** Mon 12 Apr → Sun 25 Apr 2027 (2 weeks) · Phase D — Authority & reach
**Goal:** Launch Objectparse to developer communities as the toolbox for developers working with AI — led by recipes and the AI-era tools — get a burst of referral traffic and links, and continue the language guides.
**Count after sprint:** tools 27 → ~29 · guides → ~21

Calendar: **launch on Tue 20 Apr, 09:00 US Eastern** = 13:00 UTC = 14:00 UK / 15:00 DE-NL / 23:00 AEST the same evening. Sun 25 Apr Anzac Day (AU) is after the launch.

Legend: 🧑‍💻 code task · 👤 owner task

Strategy: [03-ai-era-strategy.md](03-ai-era-strategy.md) — tools for the jobs developers have now that AI is in the picture, not just JSON.

---

## Must have

### 1. 🧑‍💻 Cron expression explainer / builder (`/cron`)
- Paste a cron expression (yours or one an AI wrote) → plain-English explanation + next 10 run times in local time and UTC; warn when the explanation doesn't match a common intent (e.g. "every 5 minutes" written as `5 * * * *`).
- Builder UI (minute / hour / day / month / weekday). Support 5-field, 6-field (seconds) and common variants (Quartz, AWS EventBridge) with clear labels.
- Keywords: cron expression generator, crontab explained, cron every 5 minutes, cron schedule.

### 2. 🧑‍💻 Package checker (`/package-checker`)
- AI assistants sometimes suggest packages that don't exist, and attackers register those names ("slopsquatting"). Paste imports, a `package.json` or a `requirements.txt` → for each package: exists?, first published, last release, weekly downloads, maintainers, similar-name warning.
- npm and PyPI first. **Check first** that their public APIs can be called from the browser (CORS); if not, decide on a tiny proxy or drop the tool — record the decision here: ____
- Keywords: check if npm package exists, ai hallucinated package, slopsquatting, verify python package.

### 3. 👤 + 🧑‍💻 Launch posts (Tue 20 Apr)
- Lead with the new positioning: **tools for the jobs developers have now that AI is in the picture**, shown through recipes ("Safe to paste into AI", "Fix AI output") and the AI-era tools, all running in the browser.
- Article on dev.to / Hashnode — pick one: "We checked which online developer tools upload what you paste" (privacy angle, method and results) or "What I check before shipping AI-generated code" (practical checklist using our tools).
- "Show HN" post for the site (honest, short, explains the in-browser design and recipes).
- Optional: relevant subreddits (e.g. web dev, LLM / AI developer communities) **only where self-promotion is allowed**.
- Every post invites feedback and tool requests (Sprint 7 feedback channel).
- 👤 Be online for a few hours after posting to answer comments.

### 4. 🧑‍💻 Language guides
Java, C#, Go — same format as Sprint 7 (PHP later if Search Console shows demand).

## Should have

### 5. 🧑‍💻 Launch-day readiness
Check pages load fast under a traffic spike (static pages where possible), the consent message works, and nothing errors in the console.

---

## Launch results (fill in)
| Channel | Visits (first 7 days) | Comments / feedback | Tool requests | Links gained |
|---|---|---|---|---|
| dev.to / Hashnode | | | | |
| Show HN | | | | |
| Other | | | | |

## Review checklist
- [ ] `/cron` live
- [ ] `/package-checker` live (or decision recorded)
- [ ] Launch posts published on 20 Apr
- [ ] 3 more language guides (total 5)
- [ ] Launch results recorded
