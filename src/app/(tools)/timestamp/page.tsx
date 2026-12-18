import type { Metadata } from "next";
import { ToolShell } from "@/components/layout/tool-shell";
import { TimestampTool } from "@/components/tools/timestamp/timestamp-tool";
import { TimestampSeoContent, TIMESTAMP_FAQS } from "@/components/tools/timestamp/seo-content";
import { JsonLd } from "@/components/seo/json-ld";
import { SITE_URL } from "@/lib/site-config";

const TITLE = "Unix Timestamp Converter (Epoch to Date & Date to Epoch)";
const DESCRIPTION =
  "Convert Unix timestamps to human-readable dates in UTC, local time and ISO 8601 — or a date back to epoch seconds and milliseconds. Free and runs in your browser.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "unix timestamp converter",
    "epoch converter",
    "timestamp to date",
    "epoch to date",
    "date to unix timestamp",
    "jwt exp to date",
    "milliseconds to date",
  ],
  alternates: { canonical: "/timestamp" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/timestamp" },
  twitter: { title: TITLE, description: DESCRIPTION },
};

export default function TimestampPage() {
  const softwareAppJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Unix Timestamp Converter — Objectparse",
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Any (runs in browser)",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    url: `${SITE_URL}/timestamp`,
    description: DESCRIPTION,
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: TIMESTAMP_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <ToolShell
      currentSlug="timestamp"
      title="Unix Timestamp Converter"
      description="Convert epoch time to a readable date in UTC, local time and ISO 8601 — or a date back to a Unix timestamp."
      seoContent={<TimestampSeoContent />}
    >
      <JsonLd data={softwareAppJsonLd} />
      <JsonLd data={faqJsonLd} />
      <TimestampTool />
    </ToolShell>
  );
}
