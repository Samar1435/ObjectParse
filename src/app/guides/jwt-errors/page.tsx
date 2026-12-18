import type { Metadata } from "next";
import Link from "next/link";
import { GuideShell } from "@/components/layout/guide-shell";
import { JsonLd } from "@/components/seo/json-ld";
import { SITE_URL } from "@/lib/site-config";

const SLUG = "jwt-errors";
const TITLE = "JWT Expired or Invalid Signature: Causes and Fixes";
const DESCRIPTION =
  "What TokenExpiredError, jwt malformed, invalid signature and nbf errors mean, the usual causes (clock skew, wrong key, wrong algorithm), and how to fix each.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "jwt expired",
    "tokenexpirederror jwt expired",
    "jwt malformed",
    "jwt invalid signature",
    "jwt not active",
    "signature verification failed jwt",
    "expiredsignatureerror",
    "jwt clock skew",
  ],
  alternates: { canonical: `/guides/${SLUG}` },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `/guides/${SLUG}`, type: "article" },
  twitter: { title: TITLE, description: DESCRIPTION },
};

const MS_BUG = `// Bug: exp is in SECONDS, Date.now() is in MILLISECONDS
if (payload.exp < Date.now()) throw new Error("expired"); // always true

// Fix
if (payload.exp * 1000 < Date.now()) throw new Error("expired");`;

const LEEWAY = `// jsonwebtoken (Node.js)
jwt.verify(token, secret, { algorithms: ["HS256"], clockTolerance: 30 });

// jose
await jwtVerify(token, key, { algorithms: ["RS256"], clockTolerance: "30s" });

# PyJWT
jwt.decode(token, key, algorithms=["RS256"], leeway=30)`;

const SECRET_BUGS = `// A secret from .env with a trailing newline or quotes is a different secret
const secret = process.env.JWT_SECRET?.trim();

// Some providers hand out the secret Base64-encoded: decode it first
const key = Buffer.from(process.env.JWT_SECRET_B64, "base64");`;

const MALFORMED = `const header = req.headers.authorization ?? "";
const token = header.startsWith("Bearer ") ? header.slice(7).trim() : null;
if (!token) return res.status(401).end();`;

const DECODE_IS_NOT_VERIFY = `// Reads the payload WITHOUT checking the signature — never use for auth
jwt.decode(token);

// Checks signature, exp, nbf (and aud/iss if you pass them)
jwt.verify(token, secret, { algorithms: ["HS256"], audience: "my-api", issuer: "https://auth.example.com" });`;

const ERRORS: { library: string; expired: string; signature: string; malformed: string; notBefore: string }[] = [
  {
    library: "jsonwebtoken (Node.js)",
    expired: "TokenExpiredError: jwt expired",
    signature: "JsonWebTokenError: invalid signature",
    malformed: "JsonWebTokenError: jwt malformed",
    notBefore: "NotBeforeError: jwt not active",
  },
  {
    library: "jose (JavaScript)",
    expired: 'JWTExpired: "exp" claim timestamp check failed',
    signature: "JWSSignatureVerificationFailed: signature verification failed",
    malformed: "JWSInvalid: Invalid Compact JWS",
    notBefore: 'JWTClaimValidationFailed: "nbf" claim timestamp check failed',
  },
  {
    library: "PyJWT (Python)",
    expired: "ExpiredSignatureError: Signature has expired",
    signature: "InvalidSignatureError: Signature verification failed",
    malformed: "DecodeError: Not enough segments",
    notBefore: "ImmatureSignatureError: The token is not yet valid (nbf)",
  },
];

export default function JwtErrorsGuidePage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: TITLE,
    description: DESCRIPTION,
    url: `${SITE_URL}/guides/${SLUG}`,
    author: { "@type": "Organization", name: "Objectparse" },
    proficiencyLevel: "Intermediate",
  };

  return (
    <GuideShell title={TITLE} description={DESCRIPTION} relatedToolSlug="jwt" relatedToolTitle="JWT decoder">
      <JsonLd data={articleJsonLd} />
      <p>
        JWT verification fails with only a handful of errors, and each has a short list of usual causes. This guide
        maps the error you see to the cause, with the fix for each. The fastest first step is always the same: paste
        the token into the <Link href="/jwt">JWT decoder</Link> to see its header, claims and expiry — decoding needs
        no key and runs in your browser.
      </p>

      <h2>The same errors, by library</h2>
      <div className="overflow-x-auto rounded-lg border">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b text-foreground">
              <th className="p-2 font-medium">Library</th>
              <th className="p-2 font-medium">Expired</th>
              <th className="p-2 font-medium">Bad signature</th>
              <th className="p-2 font-medium">Malformed</th>
              <th className="p-2 font-medium">Not yet valid</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {ERRORS.map((row) => (
              <tr key={row.library} className="align-top">
                <td className="p-2 font-medium text-foreground">{row.library}</td>
                <td className="p-2 font-mono">{row.expired}</td>
                <td className="p-2 font-mono">{row.signature}</td>
                <td className="p-2 font-mono">{row.malformed}</td>
                <td className="p-2 font-mono">{row.notBefore}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>&quot;jwt expired&quot; / ExpiredSignatureError</h2>
      <p>
        The <code>exp</code> claim — a Unix timestamp in seconds — is in the past. Check it in the decoder, which shows
        the exact expiry time, or convert it with the <Link href="/timestamp">timestamp converter</Link>. Usual causes:
      </p>
      <ul>
        <li>
          <strong>The token really expired.</strong> Access tokens are often valid for 5–60 minutes. The client should
          use its refresh token (or sign in again) and retry, not keep sending the old token.
        </li>
        <li>
          <strong>Clocks disagree.</strong> If the server&apos;s clock is ahead of the issuer&apos;s, fresh tokens look
          expired (and <code>nbf</code> tokens look not-yet-valid). Keep servers on NTP, and allow a small leeway:
        </li>
      </ul>
      <pre>
        <code>{LEEWAY}</code>
      </pre>
      <ul>
        <li>
          <strong>Seconds vs milliseconds in hand-written checks.</strong> A classic bug, and common in AI-generated
          code:
        </li>
      </ul>
      <pre>
        <code>{MS_BUG}</code>
      </pre>

      <h2>&quot;invalid signature&quot; / signature verification failed</h2>
      <p>
        The token was signed with a different key than the one you verify with, or it was changed after signing.
        Causes, most likely first:
      </p>
      <ul>
        <li>
          <strong>Different secret between services or environments</strong> — staging tokens sent to production, or
          one service updated after a secret rotation and another not.
        </li>
        <li>
          <strong>The secret isn&apos;t the bytes you think.</strong> A trailing newline or quotes from an{" "}
          <code>.env</code> file, or a secret the provider gave you Base64-encoded that must be decoded first:
        </li>
      </ul>
      <pre>
        <code>{SECRET_BUGS}</code>
      </pre>
      <ul>
        <li>
          <strong>Wrong public key (RS256, ES256).</strong> Identity providers rotate keys; pick the key whose{" "}
          <code>kid</code> matches the token header, ideally by fetching the provider&apos;s JWKS rather than pasting
          one key into config.
        </li>
        <li>
          <strong>The token was edited</strong> — for example, someone changed <code>role</code> in the payload.
          That&apos;s exactly what the signature is there to catch.
        </li>
      </ul>
      <p>
        To check an HS256 secret by hand, sign a test token with it in the{" "}
        <Link href="/jwt-generator">JWT generator</Link>, or compute the HMAC-SHA256 of{" "}
        <code>header.payload</code> in the <Link href="/hash">HMAC tool</Link> and compare it with the signature (as
        Base64url).
      </p>

      <h2>&quot;jwt malformed&quot; / Not enough segments</h2>
      <p>
        The value isn&apos;t a JWT at all: it doesn&apos;t have three dot-separated parts. Almost always one of:
      </p>
      <ul>
        <li>
          The <code>Bearer </code> prefix was passed along with the token, or the token still has quotes around it.
        </li>
        <li>
          The value is <code>undefined</code>, <code>&quot;null&quot;</code> or an empty string because the header or
          cookie wasn&apos;t set.
        </li>
        <li>The token was cut off (copied partially, or truncated by a cookie size limit), or URL-encoded twice.</li>
        <li>It&apos;s an opaque access token, not a JWT — some providers issue those unless you request a specific audience.</li>
      </ul>
      <pre>
        <code>{MALFORMED}</code>
      </pre>

      <h2>&quot;jwt not active&quot; / nbf errors</h2>
      <p>
        The token has an <code>nbf</code> (not before) claim in the future. Either it was issued for later on
        purpose, or — far more often — the verifying server&apos;s clock is behind the issuer&apos;s. The same
        leeway setting as for <code>exp</code> fixes small differences; fix the clock for large ones.
      </p>

      <h2>Algorithm, audience and issuer errors</h2>
      <ul>
        <li>
          <strong>&quot;invalid algorithm&quot; / &quot;The specified alg value is not allowed&quot;:</strong> the
          token&apos;s <code>alg</code> header isn&apos;t in the list you allow — for instance an RS256 token checked
          with an HS256 configuration. Make the allowed list match what the issuer uses. Never remove the list: it
          protects against <code>alg: none</code> and algorithm-switching attacks.
        </li>
        <li>
          <strong>&quot;jwt audience invalid&quot; / InvalidAudienceError:</strong> the <code>aud</code> claim
          doesn&apos;t match the audience you expect. Common with providers where each API has its own audience
          identifier.
        </li>
        <li>
          <strong>&quot;jwt issuer invalid&quot;:</strong> often just a trailing slash — <code>https://auth.example.com</code>{" "}
          vs <code>https://auth.example.com/</code>.
        </li>
      </ul>

      <h2>A mistake that causes no error at all</h2>
      <p>
        The most dangerous JWT bug never throws: using <em>decode</em> where you meant <em>verify</em>. Decoding reads
        the claims without checking the signature, so a user can edit their own token and your server will believe it.
        Code assistants sometimes reach for decode because it &quot;just works&quot;:
      </p>
      <pre>
        <code>{DECODE_IS_NOT_VERIFY}</code>
      </pre>

      <h2>Debugging checklist</h2>
      <ol>
        <li>Decode the token in the <Link href="/jwt">JWT decoder</Link>: is it three parts? What are <code>alg</code>, <code>kid</code>, <code>exp</code>, <code>aud</code>, <code>iss</code>?</li>
        <li>Compare <code>exp</code> / <code>nbf</code> with the server&apos;s current time (in UTC), allowing for clock skew.</li>
        <li>Confirm the verifying side uses the same secret bytes or the public key with the matching <code>kid</code>.</li>
        <li>Make sure the allowed algorithms, audience and issuer match the token exactly.</li>
        <li>Reproduce with a known-good token from the <Link href="/jwt-generator">JWT generator</Link> to tell a token problem from a code problem.</li>
      </ol>
      <p>
        For how JWTs are built and signed, read <Link href="/guides/jwt-guide">Understanding JWTs</Link>; for code
        samples in two languages, see <Link href="/guides/decode-jwt-javascript-python">how to decode a JWT in
        JavaScript and Python</Link>.
      </p>
    </GuideShell>
  );
}
