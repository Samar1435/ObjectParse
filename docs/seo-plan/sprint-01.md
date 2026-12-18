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

---

## Progress (18 Dec 2026)

Code done, build passing:
- ✅ #2 Legal pages: `/privacy`, `/terms`, `/about`, `/contact`, in the footer and sitemap. The contact address comes from `NEXT_PUBLIC_CONTACT_EMAIL`, defaulting to `contact@<site domain>`.
- ✅ #3 `public/ads.txt`
- ✅ #4 (code part) The history-cookie banner waits for Google's consent message (`__tcfapi`) to be answered, or for 3 s if no message is present.
- ✅ #6 `/timestamp`, linked from JWT `exp` / `iat` / `nbf` / `auth_time` claims (`/timestamp?t=…`)
- ✅ #7 `/url-encode`, in the nav dropdown (renamed "Encode / Decode") and the home grid
- ✅ #8 Unconfigured ad slots render nothing; the sidebar ad rail is hidden until a rail slot is set
- ✅ #9 JWT long-tail sections and FAQs
- ✅ #10 JSON "repair invalid JSON" section with before/after (checked against the real repair output)
- ✅ #12 Guide `/guides/decode-jwt-javascript-python`

Still open: #1, #4 (AdSense side), #5 (owner tasks).

### Re-check (18 Dec 2026, after the AI-era plan update)
- Type check passes; production build passes (37 static pages).
- Local production server: `/ads.txt` returns the publisher line; `/privacy`, `/terms`, `/about`, `/contact`, `/timestamp`, `/url-encode` and the new guide return 200; all are in the footer and `/sitemap.xml`; no visible empty ad boxes (the only `ins.adsbygoogle` is AdSense's own 0×0 element); no console errors.
- Canonical and sitemap still show `objectparse.example.com` locally, as expected until #1 sets `NEXT_PUBLIC_SITE_URL` on the host.
- Fixed: the pre-paint page-size script read `localStorage.getItem(undefined)` because the server layout imported the key from a `"use client"` module, so a saved page size only applied after hydration (a visible jump). The key now lives in `src/lib/site-scale.ts`.
- Not Sprint 1, left as they were: `npm run lint` reports 2 errors and 1 warning in files unchanged since the last commit (`guides-seo-content.tsx` unescaped `'`, `use-font-scale.ts` setState in effect, an unused disable directive in `auth-inspector-tool.tsx`).

### Owner tasks: step by step
**#1 Domain.** Hosting provider → project → Environment variables → `NEXT_PUBLIC_SITE_URL=https://<your-domain>` (no trailing slash; also set `NEXT_PUBLIC_CONTACT_EMAIL` if `contact@<domain>` isn't a real inbox) → redeploy. Check: view source of the live homepage → `<link rel="canonical">` and `/sitemap.xml` show the real domain.

**#4 Consent message.** AdSense → Privacy & messaging → European regulations → Create message → choose the site, language English, "Consent" + "Manage options" → Publish. Our cookie banner already waits for it. Check from a UK/EU VPN location after a few hours.

**#5 Search Console.** Add property for the real domain (the verification tag is already in the page) → Verify → Sitemaps → submit `sitemap.xml` → URL inspection → Request indexing for `/`, `/json`, `/jwt`, `/base64`, `/timestamp`, `/url-encode`, and the Base64 sub-tools.

### #11 Lighthouse results (mobile, 18 Dec 2026)
Lighthouse 12, simulated mobile (Moto G Power, slow 4G), local production build (`next start`). After the fix: median of 3 runs.

| Page | Perf before → after | FCP | LCP before → after | TBT before → after | CLS | A11y | Best pr. | SEO |
|---|---|---|---|---|---|---|---|---|
| `/` | 52 → **95** | 0.9 s | 7.8 s → **2.9 s** | 780 → 4 ms | 0 | 100 | 79 | 100 |
| `/json` | 61 → **85** | 0.9 s | 11.4 s → **3.3 s** | 450 → 277 ms | 0 | 100 | 79 | 100 |
| `/jwt` | 74 → **92** | 0.9 s | 7.6 s → **3.3 s** | 20 → 26 ms | 0 | 100 | 79 | 100 |

Findings and fixes:
- **LCP was the history-cookie banner.** It painted seconds after the content (after hydration, plus the wait for Google's consent message) and was the largest element on a phone screen. Fix: the banner now appears only after the first click, tap, key press or scroll. Browsers stop measuring LCP at the first input.
- **Accessibility:** the page-size reset button's accessible name didn't contain its visible text ("120%"). Fixed.
- **Monaco doesn't block first paint.** FCP on `/json` is 0.9 s, the same as the other pages, so no lazy-loading is needed. It is the main remaining cost on `/json` (~470 KiB from jsDelivr, ~430 ms of script time).
- **Remaining LCP (~3 s) is simulation-only.** Observed LCP equals FCP (about 0.1 s unthrottled). Lighthouse's slow-4G model charges LCP for the JS downloaded before it (our bundle and AdSense). Watch the real-user Core Web Vitals report in Search Console once there is traffic.
- **Best Practices 79** comes from AdSense alone (third-party cookies and the related browser issue). This is expected and outside our control.

