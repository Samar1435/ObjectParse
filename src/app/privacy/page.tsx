import type { Metadata } from "next";
import Link from "next/link";
import { ContentPageShell } from "@/components/layout/content-page-shell";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/site-config";

const TITLE = "Privacy Policy";
const DESCRIPTION =
  "How Objectparse handles your data: tools run in your browser, pasted data is never uploaded, and how advertising cookies work.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/privacy" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/privacy" },
  twitter: { title: TITLE, description: DESCRIPTION },
};

export default function PrivacyPage() {
  return (
    <ContentPageShell title={TITLE} description={DESCRIPTION} lastUpdated="21 December 2026">
      <p>
        This policy explains what information {SITE_NAME} (&quot;we&quot;, &quot;us&quot;) collects when you use
        this website, how it is used, and the choices you have. The short version: the data you paste into our tools
        never leaves your device. The only third-party data processing on this site comes from advertising, described
        below.
      </p>

      <h2>1. Data you paste into the tools</h2>
      <p>
        Every tool on this site — the JSON formatter, JWT decoder, Base64 converters, timestamp converter, URL
        encoder and the others — runs entirely in your web browser using JavaScript. The text, tokens, keys, and files
        you paste or upload are processed locally on your device. <strong>They are not uploaded to our servers, logged,
        or shared with anyone.</strong> Signature verification for JWTs also happens locally, so secrets and keys you
        enter stay in your browser.
      </p>

      <h2>2. Cookies and local storage we set</h2>
      <ul>
        <li>
          <strong>History consent cookie (<code>dt_history_consent</code>)</strong> — remembers whether you allowed
          the &quot;recent activity&quot; feature. Kept for 365 days. It contains only the value
          &quot;accepted&quot; or &quot;declined&quot;.
        </li>
        <li>
          <strong>Recent activity (browser local storage)</strong> — only if you allow it, recent tool inputs are
          saved in your browser&apos;s local storage so you can reopen them. Entries are deleted automatically after
          3 days, never leave your device, and are removed immediately if you decline history later.
        </li>
        <li>
          <strong>Preferences (browser local storage)</strong> — your theme (light/dark) and text-size choice. These
          are not personal data and never leave your device.
        </li>
      </ul>

      <h2>3. Advertising (Google AdSense)</h2>
      <p>
        We use Google AdSense to show ads, which keeps the tools free. Google and its partners are third-party
        vendors that use cookies to serve ads based on your prior visits to this website and other websites.
      </p>
      <ul>
        <li>
          Google&apos;s use of advertising cookies enables it and its partners to serve ads to you based on your
          visits to this and/or other sites on the internet.
        </li>
        <li>
          You may opt out of personalised advertising by visiting{" "}
          <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">
            Google Ads Settings
          </a>
          . You can also opt out of some third-party vendors&apos; use of cookies for personalised advertising at{" "}
          <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer">
            aboutads.info
          </a>{" "}
          (US) or{" "}
          <a href="https://www.youronlinechoices.eu/" target="_blank" rel="noopener noreferrer">
            youronlinechoices.eu
          </a>{" "}
          (EU/UK).
        </li>
        <li>
          Learn more about how Google uses information from sites that use its services at{" "}
          <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">
            policies.google.com/technologies/partner-sites
          </a>
          .
        </li>
      </ul>
      <p>
        Advertising cookies may collect information such as your IP address, device and browser type, and pages you
        view on this site. They never have access to the data you paste into the tools.
      </p>

      <h2>4. Consent for visitors in the EEA, UK and Switzerland</h2>
      <p>
        If you visit from the European Economic Area, the United Kingdom or Switzerland, a consent message from a
        Google-certified consent management platform asks for your choice before personalised ads or advertising
        cookies are used. If you decline, Google may still show non-personalised ads, which use cookies only for
        frequency capping, aggregated reporting and fraud prevention. You can change your choice at any time from the
        &quot;Privacy and cookie settings&quot; link shown by that message.
      </p>
      <p>
        Our legal bases under the GDPR and UK GDPR are your consent (for advertising cookies and the history feature)
        and our legitimate interest in operating and securing the website (for server logs, see below).
      </p>

      <h2>5. Server and hosting logs</h2>
      <p>
        Like any website, our hosting provider automatically records standard request information — IP address, the
        page requested, browser user-agent, and time — to deliver pages and protect against abuse. These logs do not
        contain anything you paste into a tool, and are kept only for as long as the provider needs them for security
        and operations.
      </p>

      <h2>6. Your rights</h2>
      <p>
        Depending on where you live (for example under the GDPR, UK GDPR, or California privacy law), you may have the
        right to access, correct, delete or object to the processing of your personal data, and to withdraw consent at
        any time. Because we do not hold accounts or tool inputs, most data about you is held by Google for
        advertising; you can manage it through{" "}
        <a href="https://myaccount.google.com/data-and-privacy" target="_blank" rel="noopener noreferrer">
          your Google account
        </a>
        . For anything else, contact us using the address below. You also have the right to complain to your local data
        protection authority.
      </p>

      <h2>7. Children</h2>
      <p>This site is intended for developers and is not directed at children under 16.</p>

      <h2>8. Changes to this policy</h2>
      <p>
        We may update this policy as the site changes. The &quot;Last updated&quot; date above shows when it was last
        revised.
      </p>

      <h2>9. Contact</h2>
      <p>
        Questions about privacy? Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> or use the{" "}
        <Link href="/contact">contact page</Link>.
      </p>
    </ContentPageShell>
  );
}
