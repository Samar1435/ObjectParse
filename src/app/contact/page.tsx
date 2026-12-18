import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { ContentPageShell } from "@/components/layout/content-page-shell";
import { CONTACT_EMAIL } from "@/lib/site-config";

const TITLE = "Contact";
const DESCRIPTION = "Report a bug, suggest a tool, or ask a question about Objectparse.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/contact" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/contact" },
  twitter: { title: TITLE, description: DESCRIPTION },
};

const TOPICS = [
  { subject: "Bug report", label: "Report a bug" },
  { subject: "Tool suggestion", label: "Suggest a new tool" },
  { subject: "Privacy question", label: "Ask a privacy question" },
  { subject: "Advertising or partnership", label: "Advertising and partnerships" },
];

export default function ContactPage() {
  return (
    <ContentPageShell title={TITLE} description={DESCRIPTION}>
      <p>
        The quickest way to reach us is email. We read everything and usually reply within a few working days.
      </p>
      <a
        href={`mailto:${CONTACT_EMAIL}`}
        className="flex w-fit items-center gap-2 rounded-lg border px-4 py-3 font-medium text-foreground no-underline! hover:bg-muted"
      >
        <Mail className="size-4" />
        {CONTACT_EMAIL}
      </a>

      <h2>Pick a topic</h2>
      <ul>
        {TOPICS.map((topic) => (
          <li key={topic.subject}>
            <a href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`[Objectparse] ${topic.subject}`)}`}>
              {topic.label}
            </a>
          </li>
        ))}
      </ul>

      <h2>Reporting a bug</h2>
      <p>
        Please include the tool, your browser and what you expected to happen. Never send real secrets, production tokens
        or private keys — a made-up example that reproduces the problem is all we need.
      </p>
    </ContentPageShell>
  );
}
