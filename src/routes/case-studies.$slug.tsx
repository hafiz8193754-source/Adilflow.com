import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { CtaStrip } from "@/components/cta-strip";
import { JsonLd } from "@/components/json-ld";
import { ResponsiveImage } from "@/components/responsive-image";
import { SiteShell } from "@/components/site-shell";
import { Button } from "@/components/ui/button";
import { caseStudies, getCaseStudy } from "@/lib/case-studies";
import { ORIGIN, breadcrumbJson, pageHead } from "@/lib/seo";

const caseStudyOg: Record<string, { image: string; alt: string }> = {
  nadgo: { image: `${ORIGIN}/og/nadgo.png`, alt: "NadGo case study" },
  "onyx-research": { image: `${ORIGIN}/og/onyx-research.png`, alt: "ONYX Research case study" },
  "metax-payments": { image: `${ORIGIN}/og/metax-payments.png`, alt: "MetaX Payments case study" },
  ptpc: { image: `${ORIGIN}/og/ptpc.png`, alt: "PTPC case study" },
};

export const Route = createFileRoute("/case-studies/$slug")({
  loader: ({ params }) => {
    const study = getCaseStudy(params.slug);
    if (!study) throw notFound();
    return study;
  },
  head: ({ loaderData }) =>
    loaderData
      ? pageHead({
          title: `${loaderData.client} Case Study | Adilflow`,
          description: loaderData.summary,
          path: `/case-studies/${loaderData.slug}`,
          image: caseStudyOg[loaderData.slug]?.image,
          imageAlt: caseStudyOg[loaderData.slug]?.alt,
        })
      : {},
  component: CaseStudyPage,
});

function CaseStudyPage() {
  const study = Route.useLoaderData();
  const others = caseStudies.filter((item) => item.slug !== study.slug).slice(0, 3);
  return (
    <SiteShell>
      <JsonLd
        data={breadcrumbJson([
          { name: "Case studies", path: "/case-studies" },
          { name: study.client, path: `/case-studies/${study.slug}` },
        ])}
      />
      <section className="dark-surface bg-ink py-16 md:py-20">
        <div className="site-wrap max-w-3xl">
          <nav aria-label="Breadcrumb" className="text-sm text-on-ink-muted">
            <Link to="/" className="hover:text-on-ink">
              Home
            </Link>{" "}
            /{" "}
            <Link to="/case-studies" className="hover:text-on-ink">
              Case studies
            </Link>
          </nav>
          <p className="mt-4 text-sm tracking-widest text-accent uppercase">{study.industry}</p>
          <h1 className="mt-3 font-display text-5xl text-on-ink md:text-6xl">{study.client}</h1>
          <h2 className="mt-6 text-sm tracking-widest text-on-ink-muted uppercase">Challenge</h2>
          <p className="mt-2 text-base text-on-ink-muted md:text-lg">{study.challenge}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="lime" size="lg">
              <Link to="/contact">Get a quote</Link>
            </Button>
            {"visit" in study && study.visit === false ? null : (
              <Button asChild variant="outline" size="lg">
                <a href={study.liveHref} target="_blank" rel="noreferrer">
                  Visit {study.liveLabel}
                </a>
              </Button>
            )}
          </div>
        </div>
      </section>
      <section className="bg-cream py-12 text-fg md:py-16">
        <div className="site-wrap">
          <ResponsiveImage
            sources={study.image}
            sizes="(min-width: 768px) 72rem, 100vw"
            alt={`Screenshot of the ${study.client} website`}
            priority
            className="aspect-[16/10] w-full rounded-2xl border border-line object-cover object-top"
          />
          <div className="mt-12 grid gap-10 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-3xl">What was built</h2>
              <ul className="mt-4 space-y-2 text-base">
                {study.built.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-accent-ink"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
              {study.stack.length ? (
                <>
                  <p className="mt-6 text-sm tracking-widest text-muted uppercase">Stack</p>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {study.stack.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-line px-3 py-2 text-sm text-muted"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </>
              ) : null}
            </div>
            <div>
              <h2 className="font-display text-3xl">Outcome</h2>
              <p className="mt-4 text-base text-muted">{study.outcome}</p>
            </div>
          </div>
        </div>
      </section>
      <section className="border-t border-line bg-cream pb-16 text-fg">
        <div className="site-wrap">
          <h2 className="font-display text-3xl">More case studies</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {others.map((item) => (
              <li key={item.slug}>
                <Link
                  to="/case-studies/$slug"
                  params={{ slug: item.slug }}
                  className="inline-flex min-h-11 items-center rounded-full border border-line px-4 text-sm hover:border-fg"
                >
                  {item.client}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaStrip />
    </SiteShell>
  );
}
