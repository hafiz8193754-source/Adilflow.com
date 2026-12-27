import { CtaStrip } from "@/components/cta-strip";
import { Link, createFileRoute } from "@tanstack/react-router";
import { AiVideos } from "@/components/ai-videos";
import { CaseStudyCard } from "@/components/case-study-card";
import { EditorialPhoto } from "@/components/editorial-photo";
import { PageHero } from "@/components/page-hero";
import { SiteShell } from "@/components/site-shell";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/json-ld";
import { offerCatalogJson, pageHead, serviceCatalog } from "@/lib/seo";
import { caseStudies as realCaseStudies, homeCaseStudySlugs } from "@/lib/case-studies";
import { agentAutomation, homeServices, moreServices, process, stack } from "@/lib/site";
import { cardPhotoSizes, photoForService } from "@/lib/stock-photos";

const services = [...homeServices, ...moreServices];

export const Route = createFileRoute("/services")({
  component: ServicesPage,
  head: () =>
    pageHead({
      title: "AI Automation, Web Development & SEO Services | Adilflow",
      description:
        "AI agents, workflow automation, chatbots, websites, SEO and Google and Meta ads, scoped as one project or on their own. See each service and get a quote.",
      path: "/services",
    }),
});

function ServicesPage() {
  return (
    <SiteShell>
      <JsonLd data={offerCatalogJson} />
      <PageHero photo="planning" priority>
        <div className="site-wrap max-w-3xl py-16 md:py-24">
          <p className="text-sm tracking-widest text-accent uppercase">Services</p>
          <h1 className="mt-3 font-display text-5xl text-on-ink md:text-6xl">
            AI automation, web development, SEO and ads
          </h1>
          <p className="mt-4 text-base text-on-ink-muted md:text-lg">
            From marketing to development to AI automation — scoped as one engagement, or as a
            precise slice of it.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {serviceCatalog.map((item) => (
              <li key={item.path}>
                <a
                  href={item.path}
                  className="inline-flex min-h-11 items-center rounded-full border border-ink-line px-4 text-sm text-on-ink hover:border-accent hover:text-accent"
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </PageHero>
      <section className="dark-surface bg-ink pb-16">
        <div className="site-wrap">
          <div className="rounded-2xl border border-accent/40 bg-ink-raised p-6 md:p-8">
            <p className="text-sm tracking-widest text-accent uppercase">
              {agentAutomation.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl text-on-ink md:text-4xl">
              {agentAutomation.title}
            </h2>
            <p className="mt-3 max-w-3xl text-base text-on-ink-muted md:text-lg">
              {agentAutomation.body}
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {agentAutomation.areas.map((area) => (
                <li
                  key={area}
                  className="rounded-full border border-ink-line px-3 py-1 text-sm text-on-ink"
                >
                  {area}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-cream py-16 text-fg md:py-24">
        <div className="site-wrap grid gap-4 md:grid-cols-2">
          {services.map((service) => {
            const photo = photoForService(service.slug);
            return (
              <article
                key={service.slug}
                className="overflow-hidden rounded-2xl border border-line bg-card"
              >
                {photo ? (
                  <EditorialPhoto
                    id={photo}
                    sizes={cardPhotoSizes}
                    ratio="aspect-[3/2]"
                    className="rounded-none border-0"
                  />
                ) : null}
                <div className="p-6">
                  <h2 className="font-display text-3xl">{service.title}</h2>
                  <p className="mt-3 text-base text-muted">{service.summary}</p>
                  <ul className="mt-4 space-y-2 text-base">
                    {service.points.map((point) => (
                      <li key={point} className="flex gap-2">
                        <span
                          className="mt-2 size-1.5 shrink-0 rounded-full bg-accent-ink"
                          aria-hidden="true"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-col items-start gap-2">
                    {service.slug === "chatbots" ? (
                      <a
                        href="/services/ai-chatbot-development"
                        className="inline-flex min-h-11 items-center text-base underline underline-offset-4"
                      >
                        AI chatbot services
                      </a>
                    ) : null}
                    <Button asChild variant="outlineInk">
                      <Link to="/contact">Get started</Link>
                    </Button>
                  </div>
                </div>
              </article>
            );
          })}
          <article className="overflow-hidden rounded-2xl border border-line bg-card">
            <EditorialPhoto
              id="pairCode"
              sizes={cardPhotoSizes}
              ratio="aspect-[3/2]"
              className="rounded-none border-0"
            />
            <div className="p-6">
              <h2 className="font-display text-3xl">App development</h2>
              <p className="mt-3 text-base text-muted">
                Android and iPhone apps for businesses, from the first screens to launch on Google
                Play and the App Store.
              </p>
              <div className="mt-6 flex flex-col items-start gap-2">
                <a
                  href="/services/app-development"
                  className="inline-flex min-h-11 items-center text-base underline underline-offset-4"
                >
                  App development services
                </a>
                <Button asChild variant="outlineInk">
                  <Link to="/contact">Get started</Link>
                </Button>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="bg-cream py-16 text-fg md:py-24">
        <div className="site-wrap">
          <h2 className="font-display text-4xl">Case studies</h2>
          <p className="mt-4 max-w-2xl text-base text-muted">
            Live projects, with the brief and what was built. No estimated performance numbers.
          </p>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {homeCaseStudySlugs.map((slug) => {
              const study = realCaseStudies.find((item) => item.slug === slug)!;
              return <CaseStudyCard key={slug} study={study} />;
            })}
          </div>
          <Link
            to="/case-studies"
            className="mt-8 inline-flex min-h-11 items-center text-base font-medium underline decoration-fg/30 underline-offset-4"
          >
            All case studies
          </Link>
        </div>
      </section>

      <section className="bg-cream py-16 text-fg md:py-24">
        <div className="site-wrap grid gap-4 md:grid-cols-3">
          {stack.map((group) => (
            <article key={group.title} className="rounded-2xl border border-line bg-card p-6">
              <h2 className="font-display text-3xl">{group.title}</h2>
              <p className="mt-2 text-base text-muted">{group.body}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-line px-3 py-2 text-sm text-muted"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="site-wrap mt-14">
          <h2 className="font-display text-4xl">How we work together</h2>
          <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((step) => (
              <li key={step.n}>
                <p className="font-display text-3xl text-accent-ink">{step.n}</p>
                <h3 className="mt-2 text-base font-medium">{step.title}</h3>
                <p className="mt-2 text-base text-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <AiVideos />
      <CtaStrip />
    </SiteShell>
  );
}
