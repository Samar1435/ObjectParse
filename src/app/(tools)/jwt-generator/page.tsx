import type { Metadata } from "next";
import { ToolShell } from "@/components/layout/tool-shell";
import { JwtGeneratorTool } from "@/components/tools/jwt-generator/jwt-generator-tool";
import { JwtGeneratorSeoContent, JWT_GENERATOR_FAQS } from "@/components/tools/jwt-generator/seo-content";
import { JsonLd } from "@/components/seo/json-ld";
import { SITE_URL } from "@/lib/site-config";

const TITLE = "JWT Generator & JWT Secret Generator Online";
const DESCRIPTION =
  "Create signed JSON Web Tokens with custom claims and expiry (HS256, RS256, ES256), and generate strong random JWT secrets. Free and runs in your browser.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "jwt generator",
    "create jwt online",
    "jwt secret generator",
    "generate jwt token",
    "strong jwt secret",
    "hs256 secret key generator",
  ],
  alternates: { canonical: "/jwt-generator" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/jwt-generator" },
  twitter: { title: TITLE, description: DESCRIPTION },
};

export default function JwtGeneratorPage() {
  const softwareAppJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "JWT Generator — Objectparse",
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Any (runs in browser)",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    url: `${SITE_URL}/jwt-generator`,
    description: DESCRIPTION,
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: JWT_GENERATOR_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <ToolShell
      currentSlug="jwt-generator"
      title="JWT Generator & Secret Generator"
      description="Build and sign a JSON Web Token from a form, or generate a strong random secret for HS256, HS384 and HS512."
      seoContent={<JwtGeneratorSeoContent />}
    >
      <JsonLd data={softwareAppJsonLd} />
      <JsonLd data={faqJsonLd} />
      <JwtGeneratorTool />
    </ToolShell>
  );
}
