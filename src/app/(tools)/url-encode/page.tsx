import type { Metadata } from "next";
import { ToolShell } from "@/components/layout/tool-shell";
import { UrlEncodeTool } from "@/components/tools/url-encode/url-encode-tool";
import { UrlEncodeSeoContent, URL_ENCODE_FAQS } from "@/components/tools/url-encode/seo-content";
import { JsonLd } from "@/components/seo/json-ld";
import { SITE_URL } from "@/lib/site-config";

const TITLE = "URL Encoder / Decoder Online (Percent-Encoding & Query String Parser)";
const DESCRIPTION =
  "URL-encode or decode text with encodeURIComponent or encodeURI, and parse any query string into a readable table — free and entirely in your browser.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "url encode online",
    "url decode",
    "url encoder decoder",
    "percent encoding",
    "decode query string",
    "encodeuricomponent vs encodeuri",
  ],
  alternates: { canonical: "/url-encode" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/url-encode" },
  twitter: { title: TITLE, description: DESCRIPTION },
};

export default function UrlEncodePage() {
  const softwareAppJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "URL Encoder / Decoder — Objectparse",
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Any (runs in browser)",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    url: `${SITE_URL}/url-encode`,
    description: DESCRIPTION,
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: URL_ENCODE_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <ToolShell
      currentSlug="url-encode"
      title="URL Encoder / Decoder"
      description="Percent-encode or decode text, and break any URL's query string into a readable table."
      seoContent={<UrlEncodeSeoContent />}
    >
      <JsonLd data={softwareAppJsonLd} />
      <JsonLd data={faqJsonLd} />
      <UrlEncodeTool />
    </ToolShell>
  );
}
