import type { Metadata } from "next";
import Link from "next/link";
import { GuideShell } from "@/components/layout/guide-shell";
import { JsonLd } from "@/components/seo/json-ld";
import { SITE_URL } from "@/lib/site-config";

const SLUG = "decode-jwt-javascript-python";
const TITLE = "How to Decode a JWT in JavaScript and Python";
const DESCRIPTION =
  "Decode and verify JSON Web Tokens in the browser, Node.js, and Python — with and without a library, plus how to read exp and iat.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "decode jwt javascript",
    "decode jwt python",
    "jwt decode node",
    "pyjwt decode",
    "jose jwtVerify",
    "decode jwt without library",
  ],
  alternates: { canonical: `/guides/${SLUG}` },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `/guides/${SLUG}`, type: "article" },
  twitter: { title: TITLE, description: DESCRIPTION },
};

const BROWSER_DECODE = `function decodeJwt(token) {
  const payload = token.split(".")[1];
  // Base64URL -> Base64, then restore the padding atob() expects
  const base64 = payload.replace(/-/g, "+").replace(/_/g, "/");
  const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), "=");
  // atob() returns bytes as a "binary string"; TextDecoder handles UTF-8 (names, emoji…)
  const bytes = Uint8Array.from(atob(padded), (c) => c.charCodeAt(0));
  return JSON.parse(new TextDecoder().decode(bytes));
}

const claims = decodeJwt(token);
console.log(claims.sub, claims.exp);`;

const NODE_DECODE = `const [headerB64, payloadB64] = token.split(".");

const header = JSON.parse(Buffer.from(headerB64, "base64url").toString("utf8"));
const payload = JSON.parse(Buffer.from(payloadB64, "base64url").toString("utf8"));`;

const JOSE_DECODE = `import { decodeJwt, decodeProtectedHeader } from "jose";

const header = decodeProtectedHeader(token); // { alg: "RS256", kid: "…" }
const claims = decodeJwt(token);             // payload — NOT verified`;

const JOSE_VERIFY_RS256 = `import { createRemoteJWKSet, jwtVerify } from "jose";

const JWKS = createRemoteJWKSet(new URL("https://YOUR_ISSUER/.well-known/jwks.json"));

const { payload } = await jwtVerify(token, JWKS, {
  issuer: "https://YOUR_ISSUER/",
  audience: "your-api",
  algorithms: ["RS256"],
});`;

const JOSE_VERIFY_HS256 = `import { jwtVerify } from "jose";

const secret = new TextEncoder().encode(process.env.JWT_SECRET);
const { payload } = await jwtVerify(token, secret, { algorithms: ["HS256"] });`;

const PY_STDLIB = `import base64
import json

def decode_jwt_payload(token: str) -> dict:
    payload = token.split(".")[1]
    payload += "=" * (-len(payload) % 4)  # restore stripped padding
    return json.loads(base64.urlsafe_b64decode(payload))

claims = decode_jwt_payload(token)
print(claims["sub"], claims.get("exp"))`;

const PY_PYJWT_DECODE = `import jwt  # pip install "pyjwt[crypto]"

header = jwt.get_unverified_header(token)
claims = jwt.decode(token, options={"verify_signature": False})`;

const PY_PYJWT_VERIFY = `import jwt

# HS256 — shared secret
claims = jwt.decode(token, SECRET, algorithms=["HS256"], audience="your-api")

# RS256 / ES256 — public key fetched from the issuer's JWKS
jwks_client = jwt.PyJWKClient("https://YOUR_ISSUER/.well-known/jwks.json")
signing_key = jwks_client.get_signing_key_from_jwt(token)
claims = jwt.decode(
    token,
    signing_key.key,
    algorithms=["RS256"],
    audience="your-api",
    issuer="https://YOUR_ISSUER/",
)`;

const EXP_JS = `const expiresAt = new Date(claims.exp * 1000); // exp is in seconds
const isExpired = Date.now() >= claims.exp * 1000;`;

const EXP_PY = `from datetime import datetime, timezone

expires_at = datetime.fromtimestamp(claims["exp"], tz=timezone.utc)
is_expired = datetime.now(timezone.utc) >= expires_at`;

export default function DecodeJwtJsPythonGuidePage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: TITLE,
    description: DESCRIPTION,
    url: `${SITE_URL}/guides/${SLUG}`,
    author: { "@type": "Organization", name: "Objectparse" },
    proficiencyLevel: "Beginner",
  };

  return (
    <GuideShell title={TITLE} description={DESCRIPTION} relatedToolSlug="jwt" relatedToolTitle="JWT decoder">
      <JsonLd data={articleJsonLd} />
      <p>
        A JSON Web Token looks like gibberish, but reading one takes only a few lines of code in any language. This
        guide shows how to decode a JWT in the browser, in Node.js, and in Python — first with no library at all, then
        with the standard libraries (<code>jose</code> for JavaScript, <code>PyJWT</code> for Python) — and, most
        importantly, how to <strong>verify</strong> it before you trust what it says. If you just want to look inside a
        token right now, paste it into the <Link href="/jwt">JWT decoder</Link>; it runs entirely in your browser.
      </p>

      <h2>Decoding vs. verifying: the one rule to remember</h2>
      <p>
        A JWT has three parts separated by dots: <code>header.payload.signature</code>. The header and payload are
        JSON encoded with <strong>Base64URL</strong> — a URL-safe variant of Base64 that uses <code>-</code> and{" "}
        <code>_</code> instead of <code>+</code> and <code>/</code> and drops the <code>=</code> padding. Decoding
        simply reverses that encoding. It needs no key, and anyone holding the token can do it.
      </p>
      <p>
        Verifying checks the signature with the issuer&apos;s secret (HS256) or public key (RS256, ES256). Only a
        verified token proves who issued it and that nobody edited the claims. So:{" "}
        <strong>decode freely for debugging and display, but always verify on the server before making an
        authorization decision.</strong> The <Link href="/guides/jwt-guide">JWT structure guide</Link> explains the
        signing algorithms in more depth.
      </p>

      <h2>Decode a JWT in the browser (no library)</h2>
      <p>
        The browser has <code>atob()</code> for Base64, but it doesn&apos;t understand Base64URL or padding-free input,
        and it returns raw bytes rather than UTF-8 text. Handle all three and you have a dependable decoder:
      </p>
      <pre>
        <code>{BROWSER_DECODE}</code>
      </pre>
      <p>
        This is a good fit for showing the signed-in user&apos;s name or the token expiry in a single-page app. Never
        use it to decide what a user is allowed to do — a user can edit a token in their own browser.
      </p>

      <h2>Decode a JWT in Node.js</h2>
      <p>
        Node&apos;s <code>Buffer</code> understands Base64URL natively, so decoding is a one-liner per segment:
      </p>
      <pre>
        <code>{NODE_DECODE}</code>
      </pre>
      <p>
        For anything beyond a quick script, use <a href="https://github.com/panva/jose">jose</a>. It has no
        dependencies, runs in Node, Deno, Bun, edge runtimes, and browsers, and gives you typed helpers for reading
        the header and payload:
      </p>
      <pre>
        <code>{JOSE_DECODE}</code>
      </pre>

      <h2>Verify a JWT in JavaScript with jose</h2>
      <p>
        Identity providers (Auth0, Okta, Microsoft Entra ID, Cognito, Google, Keycloak) usually sign with RS256 or
        ES256 and publish their public keys as a <strong>JWKS</strong>. <code>createRemoteJWKSet</code> fetches and
        caches those keys and picks the right one using the token&apos;s <code>kid</code> header:
      </p>
      <pre>
        <code>{JOSE_VERIFY_RS256}</code>
      </pre>
      <p>
        <code>jwtVerify</code> checks the signature and also rejects tokens that are expired (<code>exp</code>), not
        yet valid (<code>nbf</code>), or issued for a different issuer or audience. For a token signed with a shared
        secret, pass the secret as bytes:
      </p>
      <pre>
        <code>{JOSE_VERIFY_HS256}</code>
      </pre>
      <p>
        Always pass <code>algorithms</code>. Pinning the expected algorithm blocks the classic attack where a token
        claims <code>{'"alg": "none"'}</code> or switches from RS256 to HS256.
      </p>

      <h2>Decode a JWT in Python (standard library only)</h2>
      <p>
        Python&apos;s <code>base64.urlsafe_b64decode</code> handles the URL-safe alphabet, but it insists on padding,
        so add the <code>=</code> characters back first:
      </p>
      <pre>
        <code>{PY_STDLIB}</code>
      </pre>
      <p>
        The expression <code>-len(payload) % 4</code> works out how many padding characters are missing (0–3), so the
        function works for any token length.
      </p>

      <h2>Decode and verify a JWT in Python with PyJWT</h2>
      <p>
        <a href="https://pyjwt.readthedocs.io/">PyJWT</a> is the most widely used Python JWT library. Install it with
        the <code>crypto</code> extra to get RSA and ECDSA support. To read a token without checking the signature,
        disable verification explicitly:
      </p>
      <pre>
        <code>{PY_PYJWT_DECODE}</code>
      </pre>
      <p>To verify, pass the key and the allowed algorithms. PyJWT checks <code>exp</code> and <code>nbf</code> automatically:</p>
      <pre>
        <code>{PY_PYJWT_VERIFY}</code>
      </pre>
      <p>
        A common stumbling block: if the token contains an <code>aud</code> claim and you don&apos;t pass{" "}
        <code>audience=</code>, PyJWT raises <code>InvalidAudienceError</code>. That&apos;s deliberate — a token meant
        for another API shouldn&apos;t be accepted by yours.
      </p>

      <h2>Reading exp, iat, and nbf</h2>
      <p>
        The time claims are <strong>Unix timestamps in seconds</strong>. JavaScript dates work in milliseconds, so
        multiply by 1000:
      </p>
      <pre>
        <code>{EXP_JS}</code>
      </pre>
      <p>In Python, convert with an explicit UTC time zone to avoid local-time surprises:</p>
      <pre>
        <code>{EXP_PY}</code>
      </pre>
      <p>
        To check a single value by hand, paste it into the <Link href="/timestamp">Unix timestamp converter</Link>, or
        decode the whole token in the <Link href="/jwt">JWT decoder</Link>. It shows every time claim as a readable
        date with &quot;expires in…&quot; and links straight to the converter.
      </p>

      <h2>Common mistakes</h2>
      <ul>
        <li>
          <strong>Using plain Base64 instead of Base64URL.</strong> Tokens containing <code>-</code> or <code>_</code>{" "}
          fail or decode to garbage. Convert the alphabet or use a Base64URL-aware decoder.
        </li>
        <li>
          <strong>Forgetting the padding.</strong> JWTs strip <code>=</code>; <code>atob</code> and Python&apos;s
          decoder may reject unpadded input.
        </li>
        <li>
          <strong>Treating a decoded token as trusted.</strong> Decoding proves nothing. Verify on the server with a
          pinned algorithm, issuer, and audience.
        </li>
        <li>
          <strong>Mixing seconds and milliseconds.</strong> <code>new Date(claims.exp)</code> without{" "}
          <code>* 1000</code> lands in January 1970.
        </li>
        <li>
          <strong>Putting secrets in the payload.</strong> Anyone can decode it. Store sensitive data server-side and
          reference it by ID.
        </li>
      </ul>
      <p>
        Want to see the parts of a token while you debug your code? Paste it into the{" "}
        <Link href="/jwt">JWT decoder</Link> to see the header, payload, and signature side by side, and verify the
        signature with your own secret or public key without it leaving your machine.
      </p>
    </GuideShell>
  );
}
