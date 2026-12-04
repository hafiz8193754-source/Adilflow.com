import { CtaStrip } from "@/components/cta-strip";
import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import { FeaturedProjects } from "@/components/featured-projects";
import { ProjectCard } from "@/components/project-card";
import { SiteShell } from "@/components/site-shell";
import { pageHead } from "@/lib/seo";
import { liveProjectCount, projects, type ProjectCategory } from "@/lib/site";
import { cn } from "@/lib/utils";

const filters = ["All", "Web Development", "E-commerce", "Brand & Growth"] as const;
const leadProjectSlugs = ["nad-go", "onyx", "metax", "ptpc"] as const;

function withLeadProjectsFirst(list: readonly (typeof projects)[number][]) {
  const rank = new Map<string, number>(leadProjectSlugs.map((slug, index) => [slug, index]));
  return list
    .map((project, index) => ({ project, index }))
    .sort((a, b) => {
      const left = rank.get(a.project.slug) ?? leadProjectSlugs.length + a.index;
      const right = rank.get(b.project.slug) ?? leadProjectSlugs.length + b.index;
      return left - right;
    })
    .map((item) => item.project);
}

export const Route = createFileRoute("/portfolio")({
  component: PortfolioPage,
  head: () =>
    pageHead({
      title: `Portfolio: ${liveProjectCount} Live Projects | Adilflow`,
      description: `See ${liveProjectCount} live projects built by Adilflow: websites, AI agents and automation.`,
      path: "/portfolio",
    }),
});

function PortfolioPage() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const list = useMemo(() => {
    const filtered =
      filter === "All"
        ? projects
        : projects.filter((project) => project.category === (filter as ProjectCategory));
    return withLeadProjectsFirst(filtered);
  }, [filter]);

  return (
    <SiteShell>
      <PageHero photo="videoEdit" priority>
        <div className="site-wrap max-w-3xl py-16 md:py-24">
          <p className="text-sm tracking-widest text-accent uppercase">Work</p>
          <h1 className="mt-3 font-display text-5xl text-on-ink md:text-6xl">
            Selected work: {liveProjectCount} live projects
          </h1>
          <p className="mt-4 text-base text-on-ink-muted md:text-lg">
            Live products across education, hospitality, home services, commerce, and growth. Open
            any card to visit the site.
          </p>
          <p className="mt-4">
            <a
              href="/case-studies"
              className="inline-flex min-h-11 items-center text-base text-accent underline underline-offset-4"
            >
              Read the case studies
            </a>
          </p>
        </div>
      </PageHero>

      <FeaturedProjects showFacts={false} />

      <section
        className="border-t border-line bg-cream py-14 text-fg md:py-20"
        aria-labelledby="all-projects-heading"
      >
        <div className="site-wrap">
          <h2 id="all-projects-heading" className="mb-6 font-display text-4xl leading-tight">
            All projects
          </h2>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
            {filters.map((item) => (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={filter === item}
                onClick={() => setFilter(item)}
                className={cn(
                  "inline-flex min-h-11 items-center rounded-full px-4 text-sm",
                  filter === item ? "bg-ink text-on-ink" : "border border-line text-muted",
                )}
              >
                {item}
              </button>
            ))}
          </div>
          <p className="mt-6 text-base text-muted">
            {list.length} live {list.length === 1 ? "project" : "projects"} in this view · {liveProjectCount} in the full portfolio
          </p>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {list.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>
      <CtaStrip />
    </SiteShell>
  );
}
