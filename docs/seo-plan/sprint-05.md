# Sprint 5 — Keys, JWKS, secret scanner & redactor

**Dates:** Mon 15 Feb → Sun 28 Feb 2027 (2 weeks) · Phase C — Auth, JSON & AI-era depth
**Goal:** Own the "keys and secrets" niche: PEM / JWK / JWKS tools that few sites do well, plus the two tools developers need before pasting code and logs into AI — a secret scanner and a redactor. Highest-value ad shelf.
**Count after sprint:** tools 18 → 22 · guides 10 → 12

Calendar: Mon 15 Feb US holiday (Presidents' Day) — publish **Tue 16 Feb** and **Mon 22 Feb**.

Legend: 🧑‍💻 code task · 👤 owner task

Strategy: [03-ai-era-strategy.md](03-ai-era-strategy.md) — tools for the jobs developers have now that AI is in the picture, not just JSON.

---

## Must have

### 1. 🧑‍💻 PEM ⇄ JWK converter (`/pem-to-jwk`)
- PEM (public/private, PKCS#1, PKCS#8, SPKI, X.509 cert) → JWK, and JWK → PEM. RSA and EC keys.
- Show `kid` (thumbprint, RFC 7638), `alg`, `use`. Key-pair generator (RSA 2048/4096, P-256/384) for testing.
- All in-browser via `jose` / Web Crypto; say clearly that keys never leave the browser.
- Keywords: pem to jwk, jwk to pem, convert pem to jwk online, generate rsa key pair jwk.

### 2. 🧑‍💻 JWKS viewer (`/jwks`)
- Paste a JWKS JSON or enter a JWKS URL (e.g. `https://…/.well-known/jwks.json`) → table of keys (kid, kty, alg, use, size).
- "Verify a JWT with this JWKS": paste token → picks key by `kid`, verifies.
- Note: fetching a URL from the browser needs CORS on the remote; show a clear message when blocked.
- Keywords: jwks viewer, jwks json, verify jwt with jwks, well-known jwks.

### 3. 🧑‍💻 Secret scanner (`/secret-scanner`)
- Paste code, a `.env` file, a config or a log → finds API keys (OpenAI, Anthropic, AWS, GitHub, Stripe, Google…), tokens, JWTs, private keys, connection strings and passwords, with line numbers and how sure the match is (pattern + entropy).
- Each finding: what it is, why it matters, and a link to the provider's "rotate / revoke key" page.
- "Send to redactor" button. Clear promise on the page: scanning happens in your browser; nothing is uploaded.
- Keywords: secret scanner online, find api keys in code, check code for secrets, leaked api key checker.

### 4. 🧑‍💻 Redactor (`/redact`)
- Mask secrets, emails, IPs, card-like numbers and phone numbers; for JSON, also chosen paths (`user.email`, `*.token`).
- Options: replace with `[REDACTED]`, a stable fake value (same input → same fake, so the AI can still follow the data), or a hash.
- Saved redaction rules (browser only). One-click "copy safe version for AI".
- Keywords: redact json, mask api keys in logs, remove pii from text, anonymize logs.

### 5. 🧑‍💻 Two guides
- "RS256 vs HS256: which JWT algorithm should you use?"
- "I pasted an API key into ChatGPT (or committed it): what to do now" (link `/secret-scanner`, `/redact`).

## Should have

### 6. 🧑‍💻 JWT tool: "verify with JWKS URL" option
Add to `/jwt` verify panel, sharing code with `/jwks`.

### 7. 🧑‍💻 Guide: "What is a JWKS? How JWT key rotation works"

### 8. 👤 + 🧑‍💻 Title / description rewrite from Search Console
Find pages with many impressions but CTR below ~2%. Rewrite their titles and descriptions to match the exact queries people use. Record before/after CTR to check in Sprint 7.

| Page | Old CTR | New title | CTR after 4 weeks |
|---|---|---|---|
| | | | |

---

## Review checklist
- [ ] `/pem-to-jwk` live
- [ ] `/jwks` live
- [ ] `/secret-scanner` and `/redact` live
- [ ] `/jwt` verifies with a JWKS URL (if done)
- [ ] 2 guides published
- [ ] Low-CTR pages rewritten
