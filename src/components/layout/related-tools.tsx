import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { guidesForTool, guidesRegistry, type GuideDefinition } from "@/lib/guides-registry";
import { shelves, toolsRegistry, type ToolDefinition } from "@/lib/tools-registry";

const MAX_SAME_SHELF = 5;
const MAX_OTHER_SHELVES = 2;

function pickRelated(currentSlug: string): ToolDefinition[] {
  const live = toolsRegistry.filter((tool) => tool.slug !== currentSlug && tool.status === "available");
  const current = toolsRegistry.find((tool) => tool.slug === currentSlug);
  if (!current) return live.slice(0, MAX_SAME_SHELF + MAX_OTHER_SHELVES);
  const sameShelf = live.filter((tool) => tool.shelf === current.shelf);
  // Same nav group first (closest relatives), then the rest of the shelf.
  sameShelf.sort((a, b) => Number(b.group === current.group) - Number(a.group === current.group));
  // One tool from each other shelf, in shelf order, so every page reaches across the site.
  const others: ToolDefinition[] = [];
  for (const shelf of shelves) {
    if (shelf.key === current.shelf) continue;
    const pick = live.find((tool) => tool.shelf === shelf.key);
    if (pick) others.push(pick);
  }
  return [...sameShelf.slice(0, MAX_SAME_SHELF), ...others.slice(0, MAX_OTHER_SHELVES)];
}

function pickGuides(currentSlug: string): GuideDefinition[] {
  const direct = guidesForTool(currentSlug);
  if (direct.length > 0) return direct.slice(0, 3);
  const current = toolsRegistry.find((tool) => tool.slug === currentSlug);
  const shelfSlugs = new Set(toolsRegistry.filter((tool) => tool.shelf === current?.shelf).map((tool) => tool.slug));
  return guidesRegistry.filter((guide) => shelfSlugs.has(guide.relatedToolSlug)).slice(0, 2);
}

export function RelatedTools({ currentSlug }: { currentSlug: string }) {
  const tools = pickRelated(currentSlug);
  const guides = pickGuides(currentSlug);
  if (tools.length === 0 && guides.length === 0) return null;

  return (
    <div className="flex flex-col gap-4 border-t pt-4">
      {tools.length > 0 ? (
        <div className="flex flex-col gap-2">
          <span className="text-xs font-medium text-muted-foreground uppercase">Related tools</span>
          <div className="flex flex-wrap gap-2">
            {tools.map((tool) => {
              const Icon = tool.icon;
              return (
                <Link
                  key={tool.slug}
                  href={`/${tool.slug}`}
                  className="flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition-colors hover:bg-muted"
                >
                  <Icon className="size-4" />
                  {tool.title}
                  <ArrowRight className="size-3.5 text-muted-foreground" />
                </Link>
              );
            })}
          </div>
        </div>
      ) : null}
      <div className="flex flex-col gap-2">
        <span className="text-xs font-medium text-muted-foreground uppercase">Guides</span>
        <ul className="flex flex-col gap-1.5 text-sm">
          {guides.map((guide) => (
            <li key={guide.slug}>
              <Link href={`/guides/${guide.slug}`} className="inline-flex items-center gap-2 hover:underline">
                <BookOpen className="size-4 text-muted-foreground" />
                {guide.title}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/guides" className="text-muted-foreground hover:text-foreground hover:underline">
              All guides →
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
}
