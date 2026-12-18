import { shelves, toolsRegistry } from "@/lib/tools-registry";
import { ToolCard } from "@/components/home/tool-card";

/** Tools grouped by shelf; shelves without live tools are left out until they have some. */
export function ToolGrid() {
  const visible = toolsRegistry.filter((tool) => tool.status !== "hidden");

  return (
    <div className="flex flex-col gap-8">
      {shelves.map((shelf) => {
        const tools = visible.filter((tool) => tool.shelf === shelf.key);
        if (tools.length === 0) return null;
        return (
          <section key={shelf.key} className="flex flex-col gap-3" aria-labelledby={`shelf-${shelf.key}`}>
            <div className="flex flex-col gap-0.5">
              <h2 id={`shelf-${shelf.key}`} className="text-base font-semibold tracking-tight">
                {shelf.label}
              </h2>
              <p className="text-sm text-muted-foreground">{shelf.description}</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {tools.map((tool) => (
                <ToolCard key={tool.slug} tool={tool} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
