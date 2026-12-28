import { useMemo, useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Search } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { SiteShell } from "@/components/site-shell";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbJson, pageHead } from "@/lib/seo";
import { appTools, recommendedTools, webTools, type RecommendedTool } from "@/lib/recommended-tools";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/recommended-tools")({
  component: RecommendedToolsPage,
  head: () =>
    pageHead({
      title: "Recommended Tools & Apps | Adilflow",
      description:
        "A curated directory of independent third-party tools and apps recommended by Adilflow for founders, builders and teams.",
      path: "/recommended-tools",
    }),
});

type Filter = "all" | "web" | "apps";

const filters: { id: Filter; label: string; count: number }[] = [
  { id: "all", label: "All", count: recommendedTools.length },
  { id: "web", label: "Web Tools & SaaS", count: webTools.length },
  { id: "apps", label: "Apps & Utilities", count: appTools.length },
];

function ToolCard({ tool }: { tool: RecommendedTool }) {
  const categoryLabel = tool.category === "web" ? "Web Tools & SaaS" : "Apps & Utilities";
  return (
    <article className="flex h-full flex-col rounded-2xl border border-line bg-card p-6">
      <div className="flex flex-wrap gap-2">
        <span className="rounded-full border border-line px-3 py-1 text-sm text-muted">{categoryLabel}</span>
        {tool.platform ? (
          <span className="rounded-full border border-line px-3 py-1 text-sm text-muted">{tool.platform}</span>
        ) : null}
      </div>
      <h3 className="mt-4 font-display text-2xl">{tool.name}</h3>
      <p className="mt-2 flex-1 text-base text-muted">{tool.description}</p>
      {tool.href ? (
        <a
          href={tool.href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex min-h-11 items-center gap-1 text-base font-medium text-accent-ink underline decoration-fg/20 underline-offset-4"
        >
          Visit site
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
      ) : null}
    </article>
  );
}

function RecommendedToolsPage() {
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return recommendedTools.filter((tool) => {
      if (filter !== "all" && tool.category !== filter) return false;
      if (!q) return true;
      return (
        tool.name.toLowerCase().includes(q) ||
        tool.description.toLowerCase().includes(q) ||
        (tool.platform ?? "").toLowerCase().includes(q)
      );
    });
  }, [filter, query]);

  const webVisible = visible.filter((tool) => tool.category === "web");
  const appsVisible = visible.filter((tool) => tool.category === "apps");

  return (
    <SiteShell>
      <JsonLd data={breadcrumbJson([{ name: "Recommended Tools & Apps", path: "/recommended-tools" }])} />
      <PageHero photo="pairScreen" priority>
        <div className="site-wrap max-w-3xl py-16 md:py-24">
          <p className="text-sm tracking-widest text-accent uppercase">Resources</p>
          <h1 className="mt-3 font-display text-5xl text-on-ink md:text-6xl">Recommended Tools & Apps</h1>
          <p className="mt-4 text-base text-on-ink-muted md:text-lg">
            A curated directory of independent third-party tools and apps we recommend for founders,
            builders and teams.
          </p>
          <p className="mt-4 text-sm text-on-ink-muted md:text-base">
            All listed tools and apps are independent third-party products owned by their respective
            makers and companies.
          </p>
        </div>
      </PageHero>

      <section className="bg-cream py-12 text-fg md:py-16">
        <div className="site-wrap">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter tools">
              {filters.map((item) => {
                const selected = filter === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setFilter(item.id)}
                    className={cn(
                      "inline-flex min-h-11 items-center rounded-full border px-4 text-sm",
                      selected
                        ? "border-fg bg-fg text-cream"
                        : "border-line bg-card text-fg hover:border-fg",
                    )}
                  >
                    {item.label} ({item.count})
                  </button>
                );
              })}
            </div>
            <label className="relative block w-full lg:max-w-sm">
              <span className="sr-only">Search tools and apps</span>
              <Search
                className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search by name or description"
                className="min-h-11 w-full rounded-full border border-line bg-card py-2 pr-4 pl-10 text-base text-fg outline-none focus:border-fg"
              />
            </label>
          </div>

          <p className="mt-6 text-sm text-muted" aria-live="polite">
            {visible.length} {visible.length === 1 ? "result" : "results"}
          </p>

          {webVisible.length ? (
            <div id="web-tools" className="mt-8">
              <h2 className="font-display text-4xl">Web Tools & SaaS</h2>
              <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {webVisible.map((tool) => (
                  <ToolCard key={`web-${tool.name}`} tool={tool} />
                ))}
              </div>
            </div>
          ) : null}

          {appsVisible.length ? (
            <div id="apps-utilities" className="mt-14">
              <h2 className="font-display text-4xl">Apps & Utilities</h2>
              <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {appsVisible.map((tool) => (
                  <ToolCard key={`apps-${tool.name}`} tool={tool} />
                ))}
              </div>
            </div>
          ) : null}

          {visible.length === 0 ? (
            <p className="mt-10 text-base text-muted">No tools match that search.</p>
          ) : null}

          <p className="mt-14 max-w-3xl text-sm text-muted">
            All listed tools and apps are independent third-party products owned by their respective
            makers and companies.
          </p>
        </div>
      </section>

      <section className="dark-surface border-t border-ink-line bg-ink py-14 text-on-ink">
        <div className="site-wrap flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-display text-3xl md:text-4xl">Need a custom website, SaaS or automation?</h2>
            <p className="mt-2 max-w-2xl text-base text-on-ink-muted">
              If you want a custom website, SaaS product or automation built by Adilflow, tell us what
              you need and we will reply with a scope.
            </p>
          </div>
          <Button asChild variant="lime" size="lg">
            <Link to="/contact">Get a quote</Link>
          </Button>
        </div>
      </section>
    </SiteShell>
  );
}
