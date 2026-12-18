import type { Metadata } from "next";
import { ToolShell } from "@/components/layout/tool-shell";
import { UuidTool } from "@/components/tools/uuid/uuid-tool";
import { UuidSeoContent, UUID_FAQS } from "@/components/tools/uuid/seo-content";
import { JsonLd } from "@/components/seo/json-ld";
import { SITE_URL } from "@/lib/site-config";

const TITLE = "UUID Generator — v4 & v7 GUIDs, Bulk & Validator";
const DESCRIPTION =
  "Generate random v4 and time-ordered v7 UUIDs (GUIDs), one or up to 1,000 at a time, and validate any UUID to read its version and creation time. Runs in your browser.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "uuid generator",
    "guid generator",
    "uuid v4",
    "uuid v7",
    "bulk uuid generator",
    "uuid validator",
  ],
  alternates: { canonical: "/uuid" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/uuid" },
  twitter: { title: TITLE, description: DESCRIPTION },
};

export default function UuidPage() {
  const softwareAppJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "UUID Generator — Objectparse",
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Any (runs in browser)",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    url: `${SITE_URL}/uuid`,
    description: DESCRIPTION,
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: UUID_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <ToolShell
      currentSlug="uuid"
      title="UUID / GUID Generator"
      description="Random v4 and time-ordered v7 UUIDs, one or in bulk — and a validator that reads any UUID's version and creation time."
      seoContent={<UuidSeoContent />}
    >
      <JsonLd data={softwareAppJsonLd} />
      <JsonLd data={faqJsonLd} />
      <UuidTool />
    </ToolShell>
  );
}
