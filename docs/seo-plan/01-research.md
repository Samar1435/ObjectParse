# Objectparse — SEO & AdSense research

_Researched 18 Dec 2026. Target markets: United States, United Kingdom, Canada, Australia, Germany, Netherlands._

> **Data caveat.** This research uses free sources only (public search results, published CPC surveys, Google help pages).
> Search volumes and CPCs below are **directional estimates, not measured numbers**. Free sources disagree widely
> (one survey puts US AdSense CPC at ~$0.68, another at $1–5). Sprint 1 sets up Google Search Console so that from
> January we plan with **our own impression and click data per country**, and Google Ads Keyword Planner
> (free with a Google Ads account) can be added for real volume ranges.

---

## 1. Where the site stands today

**Live tools:** Base64 (encode/decode), Base64 → Image, Base64 → PDF, Base64 → Hex, Base64 → File, JSON (format / validate / repair / search), JWT (decode / encode / verify HMAC, RSA, ECDSA). Hidden: Auth Inspector.
**Guides:** JWT guide, JSON formatter guide, Base64 guide.

**Strengths already in the code**
- Each tool page has its own title, description, keywords, canonical URL, SEO text, FAQ section and `SoftwareApplication` + `FAQPage` structured data.
- Sitemap and robots.txt are generated; Open Graph images exist.
- "Runs entirely in your browser" privacy angle — a real differentiator (a 2026 comparison found some online Base64/JWT tools send pasted data to their servers).
- AdSense script, `google-adsense-account` meta tag and Search Console verification tag are in place.

**Gaps that block or hurt AdSense approval and ranking**

| Gap | Why it matters |
|---|---|
| No Privacy Policy, About, Contact, Terms pages | Commonly cited reasons for rejection; a privacy policy is mandatory when serving Google ads. |
| No `ads.txt` | Ads can be limited or not served even after approval. |
| Cookie banner only covers local history, not ads | Google **requires a Google-certified CMP (TCF)** to serve ads to users in the EEA and UK — that is Germany, the Netherlands and the UK, three of our six markets. Without it those visitors get few or no ads. |
| `NEXT_PUBLIC_SITE_URL` falls back to `objectparse.example.com` | If unset in production, canonicals, sitemap and OG URLs point at the wrong domain — a serious SEO bug. Must be confirmed. |
| Only 7 public tools and 3 guides | Tool sites are often rejected for "low value content": a tool box with little text looks empty to the reviewer. More tools **and** more written depth help. |

## 2. Markets: what each country is worth

Ranked by published AdSense CPC estimates (all sources weak; use for ordering only):

| Market | Est. CPC (survey) | Notes for a developer-tools site |
|---|---|---|
| United States | highest (~$0.68+, some sources $1–5) | Largest developer audience; most search volume by far. Default target for English copy. |
| Canada | ~$0.49 | Same content as US. Same time zones (ET → PT). |
| Australia | ~$0.46 | Same content; opposite season (summer holidays Dec–Jan). Time zone AEST/AEDT UTC+10/+11. |
| Germany | ~$0.43–0.80 | Tech niche CPCs reported as high. Developers mostly search dev tools **in English**; German landing pages are an experiment for Month 6, not a must. |
| United Kingdom | ~$0.35 | Below the others on surveys but fintech/SaaS advertisers raise CPC in tech. Needs the consent tool. |
| Netherlands | no figure found | Very high English proficiency; English pages are enough. Needs the consent tool. |

**Implications**
- One English site serves all six markets. No translation needed to start.
- **UK, DE, NL need the Google-certified consent message** or that traffic earns little. This is a Sprint 1 task.
- Highest-paying ads in our space come from **identity/auth, security, API and cloud vendors** (Auth0/Okta-type, API platforms). That makes the **JWT / auth / security cluster the most valuable content to grow**, ahead of generic converters.

## 3. Time zones and seasonality

**Weekday vs weekend.** Developer activity is strongly weekday-heavy: Stack Overflow saw ~64% more questions on a weekday than a weekend day, and other dev sites report Friday already ~15% below Monday–Thursday.
**Publish new pages Monday–Tuesday**, so they are crawled and live for the full working week.

**Working-hour coverage across our markets (UTC)**

| Market | Local work hours | UTC |
|---|---|---|
| Australia (AEDT, summer) | 09:00–17:00 | 22:00–06:00 (previous day) |
| Germany / Netherlands (CET) | 09:00–17:00 | 08:00–16:00 |
| United Kingdom (GMT) | 09:00–17:00 | 09:00–17:00 |
| US / Canada East (ET) | 09:00–17:00 | 14:00–22:00 |
| US / Canada West (PT) | 09:00–17:00 | 17:00–01:00 |

Traffic will be almost continuous on weekdays; deploys are safest **Friday evening–Sunday UTC** (lowest traffic).

**Year cycle for B2B / developer searches**

| Period | Expected effect |
|---|---|
| Mid-Dec → 1 Jan | Sharp dip (holidays; up to −35% internet traffic on 24 Dec in some countries). **Now** — best time to fix foundations. |
| Early January | Rebound and new-year spike as developers return. New pages should be indexed **before** this. |
| Feb–Jun | Steady; strongest stretch of the year for our plan. |
| Easter week (Apr 2027) | Small dip in UK, DE, NL, AU. |
| Jul–Aug | Summer dip in Europe; US steady. Outside this 6-month plan. |
| Australia | Inverse: long summer break Dec–late Jan. |

## 4. Keyword opportunities

**How competition was judged.** Without paid tools, difficulty is judged by **who owns page 1**. Head terms are held by long-established exact-match sites (jwt.io, jsonformatter.org, jsonlint.com, base64decode.org, W3Schools, plus many clones). A new domain will not out-rank those for head terms in 6 months. The realistic path is **long-tail and specific-intent keywords**, then tools where competition is thinner.

Rating key — **Volume:** relative estimate (H / M / L). **Competition:** H = dominated by big exact-match sites; M = mixed; L = few strong dedicated pages. **Value:** likely ad value for our niche.

### 4a. Existing tools — long-tail to target on current pages

| Keyword | Page | Vol. | Comp. | Value | Note |
|---|---|---|---|---|---|
| json formatter / json validator | /json | H | H | M | Keep in title; don't expect page 1 soon. |
| fix invalid json / json repair online | /json | M | M | M | We already auto-repair (jsonrepair). Strong angle; give it its own section or page. |
| json validator with line numbers / json error line column | /json | L | L | M | Matches an existing feature exactly. |
| jwt decoder / jwt debugger | /jwt | H | H | H | jwt.io owns this. Keep, but chase the long-tail below. |
| decode jwt without secret | /jwt, guide | M | M | H | Informational + tool intent. |
| jwt expiration checker / jwt exp timestamp to date | /jwt | L–M | L | H | Easy feature + section; pairs with a timestamp tool. |
| verify jwt signature online rs256 / es256 | /jwt | L–M | M | H | We already verify RSA/ECDSA. |
| jwt with public key / jwks | /jwt | L | L | H | Leads to JWKS / PEM tools (Month 3). |
| base64 to pdf | /base64-to-pdf | M | M | M | Already built; good specific intent. |
| base64 to image / base64 image decoder | /base64-to-image | M | M | M | Already built. |
| base64 to file / base64 to hex | existing pages | L–M | L–M | M | Already built. |
| base64 decode / encode | /base64 | H | H | L–M | base64decode.org dominates. |
| decode base64 locally / private base64 decoder | /base64 | L | L | M | Privacy differentiator. |

### 4b. New tools — ranked by fit, ease and value

| Tool (main keyword) | Cluster | Vol. | Comp. | Value | Effort | Why |
|---|---|---|---|---|---|---|
| **Unix timestamp converter** / epoch converter | Time | H | M–H | M | S | Every JWT has `exp`/`iat`; natural internal link from /jwt. |
| **URL encode / decode** | Encoding | H | M–H | M | S | Sits next to Base64; very common need. |
| **JWT generator / JWT secret generator** | Auth | M | L–M | H | S | We already have encode + `jose`. |
| **Hash generator** (SHA-256, MD5, SHA-1) / **HMAC generator** | Security | H | M | H | S | Security advertisers; pairs with JWT HMAC. |
| **UUID / GUID generator** | Generators | H | M | M | S | Very high volume, simple. |
| **JSON to CSV** / CSV to JSON | JSON | H | M | M | M | Big long-tail family. |
| **JSON to YAML** / YAML to JSON | JSON | M | M | M | S | Config-file audience (DevOps → cloud ads). |
| **JSON diff / compare** | JSON | M | M | M | S | `diff` package already installed. |
| **JSON to TypeScript** / JSON to Go / JSON to C# | JSON | M | M | H | M | Developer-heavy intent. |
| **JSON Schema validator** | JSON | M | L–M | H | M | Thin competition, API/enterprise intent. |
| **PEM ↔ JWK converter / JWKS viewer** | Auth | L | L | H | M | Few good tools; identity-vendor ads. |
| **SAML decoder** / OAuth token inspector | Auth | L–M | L | H | M | Enterprise SSO audience; Auth Inspector work can feed this. |
| **HTML entity encode/decode** | Encoding | M | M | L | S | Cheap filler for the encoding cluster. |
| **Cron expression explainer** | DevOps | M | M | M | M | Popular, interactive. |
| **Regex tester** | Text | H | H | M | L | High volume but big incumbents; later. |

### 4c. Informational content (guides) — long-tail with low competition

- "how to decode a jwt in javascript / python / java / c# / go" (one guide each, each links to /jwt)
- "jwt vs session cookies", "where to store jwt", "jwt expired error fix", "invalid signature jwt"
- "base64 encode in javascript / python / bash", "why is base64 bigger", "base64url vs base64"
- "json parse error unexpected token", "trailing comma in json", "json vs yaml"

Error-message searches ("unexpected token in JSON at position", "jwt malformed") have clear intent, weak competition and feed straight into our tools.

## 5. AdSense approval checklist

From Google's consent requirements and commonly reported rejection reasons for tool sites:

1. Privacy Policy (must mention Google ads cookies, consent, data stays in browser), About, Contact, Terms — linked in the footer and sitemap.
2. `public/ads.txt` with `google.com, pub-6962737749515625, DIRECT, f08c47fec0942fa0`.
3. Google-certified consent message (AdSense → Privacy & messaging → European regulations) for EEA/UK/Switzerland.
4. Every tool page has substantial original text: what it does, how to use it, worked examples, FAQs (already partly done).
5. More breadth before applying: aim for ~12+ tools and ~10+ guides.
6. Correct production `SITE_URL`, HTTPS, working navigation, no broken links, decent Core Web Vitals (the Monaco editor is heavy; check mobile).
7. Site verified in Search Console and indexed before applying.
8. Don't show empty ad placeholders before approval.

## 6. Strategy summary

1. **Weeks 1–2:** compliance + technical foundations so the site is approvable and measurable.
2. **Months 1–3:** widen the tool set around clusters we already own (JSON, JWT/auth, encoding), interlink everything, apply for AdSense once the checklist is green.
3. **Months 3–5:** go deep on the high-value **auth/security** cluster and error-message guides.
4. **Month 6:** use Search Console data to double down on what ranks; test German landing pages; tune ad layout for RPM.

The detailed 6-month roadmap is in [02-six-month-roadmap.md](02-six-month-roadmap.md).

## Sources

- [Google: consent management requirements for EEA, UK and Switzerland](https://support.google.com/adsense/answer/13554116?hl=en)
- [Google: AdSense eligibility](https://support.google.com/adsense/answer/9724?hl=en)
- [Top countries with highest AdSense CPC 2026 (survey estimates)](https://www.nigeriaprivateschools.com/index.php/en/post-detail/2677/Top-Countries-with-the-Highest-Cost-Per-Click-%28CPC%29-for-Google-AdSense-in-2026)
- [High-paying AdSense countries (CPC ranges)](https://bloggingjoy.com/adsense-high-cpc-countries)
- [Why AdSense rejects tool sites](https://neatforge.pages.dev/guides/adsense-rejection-reasons-tool-sites)
- [AdSense low-value content community guide](https://support.google.com/adsense/community-guide/241032356/how-can-you-solve-the-low-value-content-adsense-disapproval-challenge?hl=en)
- [AdSense approval checklist 2026 (DEV)](https://dev.to/toolbox_starnomina/google-adsense-approval-the-complete-website-checklist-for-2026-2550)
- [Comparison of 31 online JSON/Base64/JWT tools and what they upload](https://www.tabnews.com.br/nativeconvert/formatadores-json-e-decodificadores-base64-e-jwt-online-enviam-o-que-voce-cola-testamos-31)
- [Stack Overflow: weekday vs weekend activity](https://stackoverflow.blog/2022/09/27/stack-overflow-trends-weekday-vs-weekend-site-activity/)
- [Cloudflare: holiday internet traffic rhythm](https://blog.cloudflare.com/when-the-world-logs-off-christmas-new-years-and-the-internets-holiday-rhythm)
- [GitHub Octoverse: breaks and holidays](https://github.blog/news-insights/the-library/breaks-and-holidays/)
- [B2B seasonal traffic patterns](https://blog.helpdocs.io/the-seasonal-shifts-in-knowledge-base-traffic-why-it-happens-how-to-adapt/)
