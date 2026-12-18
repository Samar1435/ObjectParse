import type { Metadata } from "next";
import Link from "next/link";
import { ContentPageShell } from "@/components/layout/content-page-shell";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/site-config";

const TITLE = "Terms of Use";
const DESCRIPTION = "The terms for using the free developer tools on Objectparse.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/terms" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/terms" },
  twitter: { title: TITLE, description: DESCRIPTION },
};

export default function TermsPage() {
  return (
    <ContentPageShell title={TITLE} description={DESCRIPTION} lastUpdated="21 December 2026">
      <p>
        By using {SITE_NAME} (the &quot;site&quot;) you agree to these terms. If you don&apos;t agree, please don&apos;t
        use the site.
      </p>

      <h2>1. The service</h2>
      <p>
        {SITE_NAME} provides free, browser-based developer utilities such as a JSON formatter, JWT decoder, Base64
        converters, a Unix timestamp converter and a URL encoder. The tools run on your device; we do not receive the
        data you enter. See the <Link href="/privacy">Privacy Policy</Link> for details.
      </p>

      <h2>2. Acceptable use</h2>
      <ul>
        <li>Don&apos;t use the site for anything unlawful, or to process data you have no right to process.</li>
        <li>
          Don&apos;t attempt to disrupt the site, overload it with automated requests, or interfere with its
          advertising.
        </li>
        <li>Don&apos;t copy or republish the site&apos;s content or design as your own.</li>
      </ul>

      <h2>3. No warranty</h2>
      <p>
        The tools are provided &quot;as is&quot; and &quot;as available&quot;, without warranties of any kind. We work
        to make them accurate, but we don&apos;t guarantee that output (for example a decoded token, a repaired JSON
        document, or a converted date) is correct or fit for a particular purpose. Always check results before relying on
        them in production, security, legal or financial decisions.
      </p>

      <h2>4. Limitation of liability</h2>
      <p>
        To the fullest extent permitted by law, {SITE_NAME} is not liable for any indirect, incidental or consequential
        loss, or for any loss of data, profits or business, arising from your use of the site. Nothing in these terms
        limits liability that cannot be limited by law.
      </p>

      <h2>5. Security-sensitive data</h2>
      <p>
        Although processing happens in your browser, treat production secrets, tokens and private keys with care.
        Avoid entering them on shared or untrusted computers, and rotate any credential you believe may have been
        exposed.
      </p>

      <h2>6. Third-party content and ads</h2>
      <p>
        The site shows ads served by Google and may link to third-party websites. We are not responsible for their
        content or practices.
      </p>

      <h2>7. Changes</h2>
      <p>
        We may change the site or these terms at any time. Continued use after a change means you accept the updated
        terms.
      </p>

      <h2>8. Contact</h2>
      <p>
        Questions about these terms: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
    </ContentPageShell>
  );
}
