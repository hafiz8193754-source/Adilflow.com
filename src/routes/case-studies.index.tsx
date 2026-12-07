import { createFileRoute, Link } from "@tanstack/react-router";
import { CaseStudyCard } from "@/components/case-study-card";
import { CtaStrip } from "@/components/cta-strip";
import { PageHero } from "@/components/page-hero";
import { JsonLd } from "@/components/json-ld";
import { SiteShell } from "@/components/site-shell";
import { orderedCaseStudies } from "@/lib/case-studies";
import { breadcrumbJson, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/case-studies/")({
  component: CaseStudiesPage,
  head: () =>
    pageHead({
      title: "Case Studies: Live Websites | Adilflow",
      description:
        "Case studies of live websites Adilflow has shipped, including what was built and the outcome. No invented performance numbers.",
      path: "/case-studies",
    }),
});

function CaseStudiesPage() {
  return (
    <SiteShell>
      <JsonLd data={breadcrumbJson([{ name: "Case studies", path: "/case-studies" }])} />
      <PageHero photo="chartHands" priority>
        <div className="site-wrap max-w-3xl py-16 md:py-24">
          <p className="text-sm tracking-widest text-accent uppercase">Work</p>
          <h1 className="mt-3 font-display text-5xl text-on-ink md:text-6xl">Case studies</h1>
          <p className="mt-4 text-base text-on-ink-muted md:text-lg">
            Live projects, described from what was actually delivered. Open a study for the
            challenge, the build, and a link to the site.
          </p>
          <p className="mt-4">
            <Link
              to="/portfolio"
              className="inline-flex min-h-11 items-center text-base text-accent underline underline-offset-4"
            >
              See the full portfolio
            </Link>
          </p>
        </div>
      </PageHero>
      <section className="bg-cream py-16 text-fg md:py-24">
        <div className="site-wrap grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {orderedCaseStudies().map((study) => (
            <CaseStudyCard key={study.slug} study={study} />
          ))}
        </div>
      </section>
      <CtaStrip />
    </SiteShell>
  );
}
