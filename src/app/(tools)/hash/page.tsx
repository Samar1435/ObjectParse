import type { Metadata } from "next";
import { ToolShell } from "@/components/layout/tool-shell";
import { HashTool } from "@/components/tools/hash/hash-tool";
import { HashSeoContent, HASH_FAQS } from "@/components/tools/hash/seo-content";
import { JsonLd } from "@/components/seo/json-ld";
import { SITE_URL } from "@/lib/site-config";

const TITLE = "Hash Generator — MD5, SHA-256, SHA-512 & HMAC Online";
const DESCRIPTION =
  "Generate MD5, SHA-1, SHA-256, SHA-384 and SHA-512 hashes of text or files, verify checksums, and create HMAC signatures. Free and runs in your browser.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "sha256 generator",
    "md5 hash generator",
    "hash generator online",
    "hmac generator",
    "sha256 hmac online",
    "sha512 hash",
    "file checksum",
  ],
  alternates: { canonical: "/hash" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/hash" },
  twitter: { title: TITLE, description: DESCRIPTION },
};

export default function HashPage() {
  const softwareAppJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Hash & HMAC Generator — Objectparse",
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Any (runs in browser)",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    url: `${SITE_URL}/hash`,
    description: DESCRIPTION,
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HASH_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <ToolShell
      currentSlug="hash"
      title="Hash & HMAC Generator"
      description="MD5, SHA-1, SHA-256, SHA-384 and SHA-512 for text or files, checksum verification, and HMAC signatures."
      seoContent={<HashSeoContent />}
    >
      <JsonLd data={softwareAppJsonLd} />
      <JsonLd data={faqJsonLd} />
      <HashTool />
    </ToolShell>
  );
}
