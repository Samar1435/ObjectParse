import type { ReactNode } from "react";
import { FaqSection, type FaqItem } from "@/components/seo/faq-section";

export function ToolSeoContent({
  aboutTitle,
  about,
  howToTitle,
  howTo,
  faqItems,
  extraSections,
}: {
  aboutTitle: string;
  about: ReactNode;
  howToTitle: string;
  howTo: ReactNode;
  faqItems: FaqItem[];
  /** Additional long-tail sections, each with its own h2, rendered between "how to" and the FAQ. */
  extraSections?: { title: string; content: ReactNode }[];
}) {
  return (
    <section className="flex flex-col gap-8 border-t pt-6">
      <div className="flex flex-col gap-3">
        <h2 className="text-lg font-semibold tracking-tight">{aboutTitle}</h2>
        <div className="flex flex-col gap-3 text-sm text-muted-foreground [&_a]:underline [&_a]:underline-offset-2 [&_strong]:font-medium [&_strong]:text-foreground">
          {about}
        </div>
      </div>
      <div className="flex flex-col gap-3">
        <h2 className="text-lg font-semibold tracking-tight">{howToTitle}</h2>
        <div className="flex flex-col gap-3 text-sm text-muted-foreground">{howTo}</div>
      </div>
      {extraSections?.map((section) => (
        <div key={section.title} className="flex flex-col gap-3">
          <h2 className="text-lg font-semibold tracking-tight">{section.title}</h2>
          <div className="flex flex-col gap-3 text-sm text-muted-foreground [&_a]:underline [&_a]:underline-offset-2 [&_code]:rounded [&_code]:bg-muted [&_code]:px-1 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-xs [&_code]:text-foreground [&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:border [&_pre]:bg-muted/30 [&_pre]:p-3 [&_pre]:font-mono [&_pre]:text-xs [&_pre]:text-foreground [&_strong]:font-medium [&_strong]:text-foreground [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5">
            {section.content}
          </div>
        </div>
      ))}
      <FaqSection title="Frequently asked questions" items={faqItems} />
    </section>
  );
}
