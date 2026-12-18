# Sprint 1 — AdSense readiness & SEO foundations

**Dates:** Mon 21 Dec 2026 → Sun 3 Jan 2027 (2 weeks)
**Goal:** By the January traffic rebound, the site is legally ready for ads in all six target markets, correctly indexed, measurable per country, and has two new quick-win tools live.

Background and reasoning: [01-research.md](01-research.md).

Legend: 🧑‍💻 code task (repo) · 👤 owner task (needs your Google / hosting accounts)

---

## Must have

### 1. 👤 Confirm production domain and `NEXT_PUBLIC_SITE_URL`
- Set `NEXT_PUBLIC_SITE_URL` in the hosting provider to the real domain (`https://…`, no trailing slash) and redeploy.
- **Done when:** page source of the live homepage shows the real domain in `<link rel="canonical">`, `og:url`, and `/sitemap.xml` URLs (not `objectparse.example.com`).

### 2. 🧑‍💻 Legal & trust pages
Create `/privacy`, `/terms`, `/about`, `/contact`.
- **Privacy Policy** must cover: tools run in the browser and pasted data is not uploaded; the local history cookie; Google AdSense and third-party advertising cookies; how to opt out (Google Ads Settings); consent for EEA/UK users; contact address.
- **About:** who builds Objectparse and why (privacy-first developer tools).
- **Contact:** an email address or simple mailto form (no server needed).
- Link all four from the site footer and add them to `sitemap.ts`.
- **Done when:** all four pages render, appear in the footer on every page and in `/sitemap.xml`.

### 3. 🧑‍💻 `ads.txt`
- Add `public/ads.txt` containing:
  ```
  google.com, pub-6962737749515625, DIRECT, f08c47fec0942fa0
  ```
- **Done when:** `https://<domain>/ads.txt` returns that line as plain text.

### 4. 👤 Google-certified consent message (UK, Germany, Netherlands)
- AdSense → Privacy & messaging → European regulations → create a GDPR message for the site and publish it.
- 🧑‍💻 Make sure the existing history-cookie banner doesn't collide with Google's message (stack or merge; one prompt on screen at a time).
- **Done when:** visiting from an EU/UK IP (or with a VPN) shows Google's consent message.

### 5. 👤 Google Search Console
- Verify the property (the verification tag is already deployed), submit `/sitemap.xml`, request indexing for the homepage and the 7 tool pages.
- **Done when:** Search Console shows the sitemap as "Success" and pages begin to appear under Pages → Indexed.

### 6. 🧑‍💻 New tool: Unix timestamp converter (`/timestamp`)
- Epoch ⇄ human date, seconds and milliseconds, local time + UTC + ISO 8601, a "now" button, relative time ("in 2 hours").
- Register in `tools-registry.ts`; same page pattern as other tools (metadata, SEO text ≥ 400 words, FAQ, JSON-LD).
- Link from the JWT tool next to `exp` / `iat` / `nbf` claims ("open in timestamp converter").
- Target keywords: unix timestamp converter, epoch converter, timestamp to date, jwt exp to date.

### 7. 🧑‍💻 New tool: URL encoder / decoder (`/url-encode`)
- Encode/decode with `encodeURIComponent` vs `encodeURI` explained, query-string parser table.
- Same page pattern; link from the Base64 group and home grid.
- Target keywords: url encode online, url decode, percent encoding, decode query string.

### 8. 🧑‍💻 Hide empty ad slots until approval
- Check `AdSlot`: when a slot ID is empty, render nothing (no reserved blank boxes).
- **Done when:** no empty ad placeholders are visible on any page.

## Should have

### 9. 🧑‍💻 JWT page long-tail sections
Add sections + FAQs to the JWT SEO content for: "decode JWT without secret", "check JWT expiration", "verify RS256 / ES256 signature online". Each matches a feature we already have.

### 10. 🧑‍💻 JSON page "repair invalid JSON" section
Section + FAQ for "fix invalid JSON / json repair online / trailing comma / unexpected token" showing before/after examples.

### 11. 🧑‍💻 Performance check
Run Lighthouse (mobile) on `/`, `/json`, `/jwt`. Note LCP / CLS / INP. If the Monaco editor blocks first paint, lazy-load it. Record results in this file.

## Could have

### 12. 🧑‍💻 Guide: "How to decode a JWT in JavaScript and Python"
~1,200 words with code samples, linking to `/jwt` and `/timestamp`.

---

## Out of scope for Sprint 1
AdSense application (after Sprint 2, once ~12 tools and more guides exist) · German pages · backlinks campaign.

## Sprint 1 review checklist
- [ ] Real domain in canonicals and sitemap
- [ ] Privacy / Terms / About / Contact live and in footer
- [ ] `ads.txt` live
- [ ] Google consent message live for EEA/UK
- [ ] Search Console verified, sitemap submitted
- [ ] `/timestamp` live
- [ ] `/url-encode` live
- [ ] No empty ad slots
- [ ] Lighthouse results recorded
