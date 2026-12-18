import type { Metadata } from "next";
import Link from "next/link";
import { ContentPageShell } from "@/components/layout/content-page-shell";
import { SITE_NAME } from "@/lib/site-config";
import { toolsRegistry } from "@/lib/tools-registry";

const TITLE = "About Objectparse";
const DESCRIPTION =
  "Objectparse is a set of free, privacy-first developer tools that run entirely in your browser.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/about" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/about" },
  twitter: { title: TITLE, description: DESCRIPTION },
};

export default function AboutPage() {
  const tools = toolsRegistry.filter((tool) => tool.status === "available");

  return (
    <ContentPageShell title={TITLE} description={DESCRIPTION}>
      <p>
        {SITE_NAME} is built by developers who got tired of pasting API responses, access tokens and
        config files into online tools without knowing where that data went. Many popular formatters and decoders
        send your input to a server. For a JWT or a production payload, that is a real risk.
      </p>

      <h2>Privacy first, by design</h2>
      <p>
        Every tool here runs entirely in your browser. When you format JSON, decode a JWT, verify a signature or convert
        Base64, the work happens on your own device. Nothing you paste is uploaded, logged or stored on a server.
      </p>

      <h2>What we build</h2>
      <p>Fast, focused utilities for the everyday chores of web and API development:</p>
      <ul>
        {tools.map((tool) => (
          <li key={tool.slug}>
            <Link href={`/${tool.slug}`}>{tool.title}</Link> — {tool.description}
          </li>
        ))}
      </ul>
      <p>
        We also write practical <Link href="/guides">guides</Link> on the formats behind these tools: JSON syntax,
        how JWTs are signed, and what Base64 really does.
      </p>

      <h2>How the site is funded</h2>
      <p>
        The tools are free and need no account. The site is supported by advertising, which you can read about in our{" "}
        <Link href="/privacy">Privacy Policy</Link>. Ads never have access to the data you enter into a tool.
      </p>

      <h2>Get in touch</h2>
      <p>
        Found a bug, want a new tool, or have feedback? We&apos;d like to hear it — see the{" "}
        <Link href="/contact">contact page</Link>.
      </p>
    </ContentPageShell>
  );
}
