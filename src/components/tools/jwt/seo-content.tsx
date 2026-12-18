import Link from "next/link";
import { ToolSeoContent } from "@/components/seo/tool-seo-content";
import type { FaqItem } from "@/components/seo/faq-section";

export const JWT_TOOL_FAQS: FaqItem[] = [
  {
    question: "Is it safe to paste a production JWT into this decoder?",
    answer:
      "Decoding and verification both run entirely in your browser — the token, secret, and any keys you enter are never sent to a server. Still, treat tokens like credentials: avoid pasting production tokens on a shared or public computer.",
  },
  {
    question: "Which signing algorithms does the verifier support?",
    answer:
      "HMAC (HS256, HS384, HS512) with a shared secret, RSA (RS256, RS384, RS512) with a public/private key pair, and ECDSA (ES256, ES384, ES512) with an EC key pair.",
  },
  {
    question: "Can anyone read the contents of a JWT without the secret?",
    answer:
      "Yes. The header and payload are only Base64URL-encoded, not encrypted — anyone can decode them. The signature doesn't hide the data, it only proves the token wasn't tampered with (assuming the signing key stays private).",
  },
  {
    question: "Why does my token say it's expired?",
    answer:
      "The 'exp' claim is a Unix timestamp for when the token stops being valid. This tool checks it against your current clock and flags the token as expired the moment that time has passed, even if the signature is still valid.",
  },
  {
    question: "Can I decode a JWT without the secret key?",
    answer:
      "Yes. The header and payload are just Base64URL-encoded JSON, so any JWT can be decoded without a secret or key. You only need the secret (HS256) or public key (RS256, ES256) to verify the signature — that is, to prove the token is genuine and unmodified.",
  },
  {
    question: "How do I check when a JWT expires?",
    answer:
      "Look at the exp claim: it is a Unix timestamp in seconds. Paste the token here and the claims table shows the exact expiry date in your time zone plus how long until (or since) it expires, and a badge flags expired or not-yet-valid tokens. Click the link under exp to open it in the timestamp converter.",
  },
  {
    question: "How do I verify an RS256 or ES256 JWT signature online?",
    answer:
      "Choose RS256 (or ES256) in the algorithm menu, paste the issuer's public key in PEM format (-----BEGIN PUBLIC KEY-----), and click Verify signature. Verification uses your browser's Web Crypto API, so the key never leaves your device. You never need the private key to verify.",
  },
  {
    question: "Can I create a new JWT, not just decode one?",
    answer:
      "Yes — switch to the Encode tab to build a header and payload, pick an algorithm, provide a secret or private key, and get a signed token back.",
  },
];

export function JwtSeoContent() {
  return (
    <ToolSeoContent
      aboutTitle="What is a JWT (JSON Web Token)?"
      about={
        <>
          <p>
            A <strong>JSON Web Token</strong> is a compact, URL-safe token format made of three Base64URL-encoded
            parts separated by dots: <code>header.payload.signature</code>. The header names the signing algorithm,
            the payload carries claims like <code>sub</code>, <code>iat</code>, <code>exp</code>, and{" "}
            <code>aud</code>, and the signature lets a server verify the token wasn&apos;t modified after it was issued.
          </p>
          <p>
            JWTs are the backbone of most modern session and API authentication — this decoder breaks a token apart,
            shows every claim in a searchable table, and can verify the signature against your own secret or key.
          </p>
        </>
      }
      howToTitle="How to decode and verify a JWT"
      howTo={
        <ol className="list-decimal space-y-2 pl-5">
          <li>Paste a token into the Decode tab — the header, payload, and signature are colorized separately.</li>
          <li>
            Browse claims in the <strong>Claims</strong> table or switch to <strong>Raw JSON</strong> to see the
            header and payload exactly as issued.
          </li>
          <li>
            To check the signature, pick the algorithm the token was signed with, paste the matching secret or
            public key, and click <strong>Verify signature</strong>.
          </li>
          <li>Use the Encode tab to build and sign a brand-new token from scratch.</li>
        </ol>
      }
      extraSections={[
        {
          title: "Decode a JWT without the secret",
          content: (
            <>
              <p>
                A common surprise: you don&apos;t need any key to <strong>read</strong> a JWT. The first two segments
                are plain JSON encoded with Base64URL, so anyone holding the token can see every claim. Paste a token
                above and the header and payload appear immediately — no secret, no signup, nothing uploaded.
              </p>
              <p>
                The secret or key is only needed to <strong>verify</strong> the signature, which proves the token was
                issued by someone holding the key and hasn&apos;t been edited since. Decoding is for debugging and
                inspection; never trust a decoded claim in your backend until it has been verified.
              </p>
            </>
          ),
        },
        {
          title: "Check JWT expiration (exp, iat, nbf)",
          content: (
            <>
              <p>
                JWT time claims are Unix timestamps in seconds: <code>iat</code> is when the token was issued,{" "}
                <code>nbf</code> is the earliest moment it is valid, and <code>exp</code> is when it expires. This
                decoder converts each one to a readable date in your local time zone and shows the relative time —
                &quot;expires in 14 minutes&quot; or &quot;expired 2 days ago&quot; — with a status badge at the top.
              </p>
              <p>
                Need the raw date in UTC or ISO 8601? Click &quot;Open in timestamp converter&quot; under any time
                claim to open it in the <Link href="/timestamp">Unix timestamp converter</Link>. If a token is rejected
                as expired even though it looks valid, compare the server clock to the <code>exp</code> value — clock
                skew of a few minutes is a frequent cause.
              </p>
            </>
          ),
        },
        {
          title: "Verify RS256 and ES256 signatures online",
          content: (
            <>
              <p>
                Tokens from identity providers such as Auth0, Okta, Azure AD/Entra ID, Cognito, and Google are
                usually signed with <strong>RS256</strong> (RSA) or <strong>ES256</strong> (ECDSA). To verify one,
                pick the algorithm from the menu, paste the provider&apos;s public key in PEM format, and click{" "}
                <strong>Verify signature</strong>. Providers publish their public keys at a JWKS endpoint (often{" "}
                <code>/.well-known/jwks.json</code>); match the token&apos;s <code>kid</code> header to the right key and convert that JWK to an SPKI PEM public key
                before pasting it.
              </p>
              <p>
                For HS256/HS384/HS512 tokens, paste the shared secret instead. All verification runs through your
                browser&apos;s Web Crypto API — keys and secrets never leave your device.
              </p>
            </>
          ),
        },
      ]}
      faqItems={JWT_TOOL_FAQS}
    />
  );
}
