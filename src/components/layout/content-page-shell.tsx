import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";

/** Plain prose page (Privacy, Terms, About, Contact): breadcrumb, title, and styled article body. No ads. */
export function ContentPageShell({
  title,
  description,
  lastUpdated,
  children,
}: {
  title: string;
  description?: string;
  lastUpdated?: string;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-4 p-4 sm:p-6">
      <nav className="flex items-center gap-1.5 text-sm text-muted-foreground">
        <Link href="/" className="hover:text-foreground">
          Home
        </Link>
        <ChevronRight className="size-3.5" />
        <span className="font-medium text-foreground">{title}</span>
      </nav>
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        {description ? <p className="text-sm text-muted-foreground">{description}</p> : null}
        {lastUpdated ? <p className="text-xs text-muted-foreground">Last updated: {lastUpdated}</p> : null}
      </div>
      <article
        className="flex flex-col gap-4 text-sm leading-relaxed text-muted-foreground
          [&_h2]:mt-2 [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:tracking-tight [&_h2]:text-foreground
          [&_strong]:font-medium [&_strong]:text-foreground
          [&_code]:rounded [&_code]:bg-muted [&_code]:px-1 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-xs [&_code]:text-foreground
          [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5
          [&_a]:underline [&_a]:underline-offset-2 [&_a:hover]:text-foreground"
      >
        {children}
      </article>
    </div>
  );
}
