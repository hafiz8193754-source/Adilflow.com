import { Link, createFileRoute } from "@tanstack/react-router";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { AiVideos } from "@/components/ai-videos";
import { FeaturedProjects } from "@/components/featured-projects";
import { GuaranteesSection } from "@/components/guarantees";
import { PricingSection } from "@/components/pricing-cards";
import { ProjectCard } from "@/components/project-card";
import { CaseStudyCard } from "@/components/case-study-card";
import { EditorialPhoto } from "@/components/editorial-photo";
import { PageHero } from "@/components/page-hero";
import { SiteShell } from "@/components/site-shell";
import { Button } from "@/components/ui/button";
import { caseStudies, homeCaseStudySlugs } from "@/lib/case-studies";
import { cardPhotoSizes, photoForService, stockPhotos } from "@/lib/stock-photos";
import { faqPageJson, pageHead } from "@/lib/seo";
import {
  agentAutomation,
  clientNames,
  faqs,
  heroStats,
  homeProjectOrder,
  homeServices,
  marketingResults,
  process,
  projects,
  site,
  testimonials,
} from "@/lib/site";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => {
    const head = pageHead({
      title: "AI Automation & Web Development Agency | Adilflow",
      description:
        "AI agents, chatbots and fast websites that bring in leads. Adilflow builds for clients in the US, UK, Europe and Dubai. Get a quote on WhatsApp.",
      path: "/",
    });
    const hero = stockPhotos.heroWorkspace;
    return {
      ...head,
      links: [
        ...head.links,
        {
          rel: "preload",
          as: "image",
          href: hero.sources[1].src,
          imageSrcSet: hero.sources.map((item) => `${item.src} ${item.w}w`).join(", "),
          imageSizes: "100vw",
          fetchPriority: "high",
        },
      ],
    };
  },
});

function Home() {
  const selected = homeProjectOrder.map((slug) => projects.find((item) => item.slug === slug)!);

  return (
    <SiteShell>
      <JsonLd data={faqPageJson(faqs)} />
      <PageHero photo="heroWorkspace" priority>
        <div className="site-wrap pt-8 pb-3 md:pt-7 md:pb-2">
          <div className="max-w-3xl" data-keep-clear>
            <p className="flex items-center gap-2 text-sm tracking-widest text-on-ink uppercase">
              <span className="size-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
              Available for new projects · Working with clients worldwide
            </p>
            <h1 className="mt-3 font-display text-4xl leading-[1.08] text-on-ink sm:text-5xl xl:text-[3.15rem]">
              AI automation and websites{" "}
              <em className="text-accent italic">that win you clients</em>
            </h1>
            <p className="mt-3 max-w-xl text-base leading-snug text-on-ink-muted">
              I'm Muhammad Adil, founder of Adilflow. I design, build and scale high-converting
              websites, AI workflows and SEO & paid-media funnels for businesses in the US, UK,
              Europe and the Gulf — one accountable partner instead of three vendors.
            </p>
            <p className="mt-3 max-w-xl border-l-2 border-accent pl-4 text-base leading-snug font-medium text-on-ink">
              I can convert any digital workflow into automation through AI agents — Meta ads,
              Google ads, LinkedIn ads and TikTok ads campaigns, web development, social media
              marketing, video generation, and any other digital work your team does today.
            </p>
            <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
              <Button asChild variant="lime" size="lg">
                <Link to="/contact">Get a quote</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/case-studies">See case studies</Link>
              </Button>
            </div>
            <p className="mt-2 text-base">
              <a
                href={site.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center text-on-ink underline decoration-on-ink/40 underline-offset-4 hover:text-accent hover:decoration-accent"
              >
                Prefer chat? Message me on WhatsApp
              </a>
            </p>
          </div>
          <div
            className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-white/15 pt-4 md:mt-4 md:grid-cols-4"
            data-keep-clear
          >
            {heroStats.map((item) => (
              <div key={item.label}>
                <p className="font-display text-3xl text-on-ink md:text-4xl">{item.value}</p>
                <p className="mt-1 text-sm text-on-ink-muted">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </PageHero>

      <section
        className="dark-surface border-y border-ink-line bg-ink py-8"
        aria-label="Selected clients and projects"
      >
        <div className="site-wrap">
          <h2 className="text-center text-sm tracking-widest text-on-ink-muted uppercase">
            Selected clients and projects
          </h2>
          <ul className="mt-5 flex flex-wrap justify-center gap-x-6 gap-y-3">
            {clientNames.map((name) => (
              <li key={name} className="text-sm text-on-ink">
                {name}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FeaturedProjects />

      <section
        id="case-studies"
        className="scroll-mt-20 border-t border-line bg-cream py-20 text-fg md:py-28"
      >
        <div className="site-wrap">
          <h2 className="font-display text-4xl leading-tight md:text-5xl">Case studies</h2>
          <p className="mt-4 max-w-2xl text-base text-muted">
            A closer look at live work: the brief, what was built, and the site you can visit.
          </p>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {homeCaseStudySlugs.map((slug) => {
              const study = caseStudies.find((item) => item.slug === slug)!;
              return <CaseStudyCard key={slug} study={study} />;
            })}
          </div>
          <div className="mt-8">
            <Link
              to="/case-studies"
              className="inline-flex min-h-11 items-center text-base font-medium text-fg underline decoration-fg/30 underline-offset-4"
            >
              All case studies
            </Link>
          </div>
        </div>
      </section>

      <section
        id="work"
        className="scroll-mt-20 border-t border-line bg-cream py-20 text-fg md:py-28"
      >
        <div className="site-wrap">
          <h2 className="font-display text-4xl leading-tight md:text-5xl">
            Live products, built to convert.
          </h2>
          <p className="mt-4 max-w-2xl text-base text-muted">
            A selection from 40+ shipped websites — growth brands, home services, hospitality,
            education and healthcare.
          </p>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {selected.map((project) => (
              <ProjectCard key={project.slug} project={project} label={project.homeLabel} />
            ))}
          </div>
          <div className="mt-8">
            <Link
              to="/portfolio"
              className="inline-flex min-h-11 items-center text-base font-medium text-fg underline decoration-fg/30 underline-offset-4"
            >
              Full portfolio
            </Link>
          </div>
        </div>
      </section>

      <section id="services" className="dark-surface scroll-mt-20 bg-ink py-20 md:py-28">
        <div className="site-wrap">
          <h2 className="font-display text-4xl text-on-ink md:text-5xl">Services</h2>
          <div className="mt-8 rounded-2xl border border-accent/40 bg-ink-raised p-6 md:p-8">
            <p className="text-sm tracking-widest text-accent uppercase">
              {agentAutomation.eyebrow}
            </p>
            <h3 className="mt-2 font-display text-3xl text-on-ink md:text-4xl">
              {agentAutomation.title}
            </h3>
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
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {homeServices.map((service, index) => {
              const photo = photoForService(service.slug);
              const featured =
                index === homeServices.length - 1 && homeServices.length % 2 === 1;
              return (
                <article
                  key={service.slug}
                  className={
                    featured
                      ? "overflow-hidden rounded-2xl border border-ink-line bg-ink-raised md:col-span-2 md:grid md:grid-cols-2"
                      : "overflow-hidden rounded-2xl border border-ink-line bg-ink-raised"
                  }
                >
                  {photo ? (
                    <EditorialPhoto
                      id={photo}
                      sizes={cardPhotoSizes}
                      ratio="aspect-[3/2]"
                      className="rounded-none border-0"
                    />
                  ) : null}
                  <div className={featured ? "flex flex-col justify-center p-6 md:p-8" : "p-6"}>
                    <h3 className="font-display text-3xl text-on-ink">{service.title}</h3>
                    <p className="mt-3 text-base text-on-ink-muted">{service.summary}</p>
                    {service.slug === "chatbots" ? (
                      <Link
                        to="/services/ai-chatbot-development"
                        className="mt-4 inline-flex min-h-11 items-center text-base text-accent"
                      >
                        See the detail
                      </Link>
                    ) : (
                      <Link
                        to="/services"
                        className="mt-4 inline-flex min-h-11 items-center text-base text-accent"
                      >
                        See the detail
                      </Link>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <AiVideos />

      <section id="process" className="scroll-mt-20 bg-cream py-20 text-fg md:py-28">
        <div className="site-wrap">
          <h2 className="font-display text-4xl md:text-5xl">Process</h2>
          <EditorialPhoto
            id="collab"
            sizes="100vw"
            ratio="aspect-[3/2]"
            className="mt-8"
          />
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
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

      <section id="results" className="dark-surface scroll-mt-20 bg-ink py-20 md:py-28">
        <div className="site-wrap">
          <h2 className="font-display text-4xl text-on-ink md:text-5xl">Results</h2>
          <EditorialPhoto
            id="chartLaptop"
            sizes="100vw"
            ratio="aspect-[3/2]"
            className="mt-8"
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {marketingResults.map((item) => (
              <article
                key={item.label}
                className="rounded-2xl border border-ink-line bg-ink-raised p-6"
              >
                <p className="font-display text-5xl text-accent">{item.value}</p>
                <h3 className="mt-3 text-base font-medium text-on-ink">{item.label}</h3>
                <p className="mt-2 text-base text-on-ink-muted">{item.note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream py-20 text-fg md:py-28">
        <div className="site-wrap">
          <h2 className="font-display text-4xl md:text-5xl">What partners say</h2>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((item) => (
              <figure
                key={item.name}
                className="flex flex-col rounded-2xl border border-line bg-card p-6"
              >
                <blockquote className="flex-1 text-base leading-relaxed">“{item.quote}”</blockquote>
                <figcaption className="mt-6 border-t border-line pt-4">
                  <p className="font-medium">{item.name}</p>
                  <p className="text-sm text-muted">{item.role}</p>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 inline-flex min-h-11 items-center text-base underline decoration-fg/30 underline-offset-4"
                  >
                    Visit website
                  </a>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <PricingSection />

      <GuaranteesSection />

      <section id="faq" className="dark-surface scroll-mt-20 bg-ink py-20 text-on-ink md:py-28">
        <div className="site-wrap max-w-3xl">
          <h2 className="font-display text-4xl md:text-5xl">FAQ</h2>
          <div className="mt-8">
            <FaqList tone="ink" />
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="dark-surface scroll-mt-20 border-t border-ink-line bg-ink py-20 md:py-28"
      >
        <div className="site-wrap">
          <EditorialPhoto
            id="officeCall"
            sizes="100vw"
            ratio="aspect-[3/2]"
            className="mb-10"
          />
          <div className="max-w-3xl">
            <h2 className="font-display text-4xl text-on-ink md:text-5xl">
              Have a project in mind? Let's talk.
            </h2>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button asChild variant="lime" size="lg">
                <Link to="/contact">Get a quote</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={site.whatsapp} target="_blank" rel="noreferrer">
                  WhatsApp {site.phoneDisplay}
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={`mailto:${site.email}`}>Email me</a>
              </Button>
            </div>
            <p className="mt-5 text-sm text-on-ink-muted">
              Usually replies within an hour on WhatsApp
            </p>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
