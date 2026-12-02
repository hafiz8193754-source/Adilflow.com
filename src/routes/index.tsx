import { Link, createFileRoute } from "@tanstack/react-router";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { AiVideos } from "@/components/ai-videos";
import { FeaturedProjects } from "@/components/featured-projects";
import { GuaranteesSection } from "@/components/guarantees";
import { PricingSection } from "@/components/pricing-cards";
import { ProjectCard } from "@/components/project-card";
import { EditorialPhoto } from "@/components/editorial-photo";
import { PageHero } from "@/components/page-hero";
import { ResponsiveImage } from "@/components/responsive-image";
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
  const featuredStudies = homeCaseStudySlugs.map(
    (slug) => caseStudies.find((item) => item.slug === slug)!,
  );
  const quietStats = heroStats.filter((item) => !item.label.toLowerCase().includes("example"));

  return (
    <SiteShell>
      <JsonLd data={faqPageJson(faqs)} />
      <PageHero photo="heroWorkspace" priority grain cinematic>
        <div className="site-wrap pt-10 pb-4 md:pt-20 md:pb-6">
          <div className="max-w-4xl" data-keep-clear>
            <p className="home-rise text-[11px] tracking-[0.32em] text-gold uppercase">
              Available for new projects · Working with clients worldwide
            </p>
            <h1
              className="home-rise mt-5 font-display text-[2.75rem] leading-[0.92] tracking-[-0.03em] text-on-ink sm:text-7xl md:mt-8 xl:text-[5.75rem]"
              style={{ animationDelay: "90ms" }}
            >
              AI automation and websites{" "}
              <em className="text-gold italic">that win you clients</em>
            </h1>
            <p
              className="home-rise mt-5 max-w-sm text-base leading-relaxed text-on-ink-muted md:mt-8"
              style={{ animationDelay: "180ms" }}
            >
              I'm Muhammad Adil, founder of Adilflow. I design, build and scale high-converting
              websites, AI workflows and SEO & paid-media funnels for businesses in the US, UK,
              Europe and the Gulf — one accountable partner instead of three vendors.
            </p>
            <div
              className="home-rise mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap md:mt-10"
              style={{ animationDelay: "270ms" }}
            >
              <Button asChild variant="lime" size="lg">
                <Link to="/contact">Get a quote</Link>
              </Button>
              <Button asChild variant="goldOutline" size="lg">
                <Link to="/case-studies">See case studies</Link>
              </Button>
            </div>
            <p className="home-rise mt-4 text-base" style={{ animationDelay: "340ms" }}>
              <a
                href={site.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center text-on-ink underline decoration-gold/50 underline-offset-4 hover:text-gold hover:decoration-gold"
              >
                Prefer chat? Message me on WhatsApp
              </a>
            </p>
          </div>
          <div
            className="home-rise mt-8 grid max-w-xl grid-cols-2 gap-8 border-t border-gold/40 pt-5 md:mt-10 md:pt-6"
            style={{ animationDelay: "420ms" }}
            data-keep-clear
          >
            {quietStats.map((item) => (
              <div key={item.label}>
                <p className="font-display text-4xl tracking-tight text-on-ink">{item.value}</p>
                <p className="mt-1 text-xs tracking-[0.16em] text-gold uppercase">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </PageHero>

      <section
        className="dark-surface overflow-hidden border-y border-gold/25 bg-ink py-8"
        aria-label="Selected clients and projects"
      >
        <h2 className="site-wrap text-[11px] tracking-[0.32em] text-gold uppercase">
          Selected clients and projects
        </h2>
        <div className="client-marquee mt-5">
          <ul className="client-track">
            {[...clientNames, ...clientNames].map((name, index) => (
              <li
                key={`${name}-${index}`}
                aria-hidden={index >= clientNames.length ? true : undefined}
                className="font-display text-2xl tracking-tight whitespace-nowrap text-gold/80"
              >
                {name}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-gold/30 bg-cream py-20 text-fg md:py-28">
        <div className="site-wrap max-w-3xl">
          <p className="font-display text-3xl leading-snug md:text-[2.6rem] md:leading-[1.15]">
            I can convert any digital workflow into automation through AI agents — Meta ads, Google
            ads, LinkedIn ads and TikTok ads campaigns, web development, social media marketing,
            video generation, and any other digital work your team does today.
          </p>
        </div>
      </section>

      <FeaturedProjects eyebrowClassName="text-[11px] tracking-[0.32em] text-gold-ink" />

      <section
        id="case-studies"
        className="scroll-mt-20 border-t border-gold/30 bg-cream py-24 text-fg md:py-32"
      >
        <div className="site-wrap">
          <p className="text-[11px] tracking-[0.32em] text-gold-ink uppercase">Selected work</p>
          <h2 className="mt-3 max-w-xl font-display text-5xl leading-[0.98] md:text-6xl">
            Case studies
          </h2>
          <p className="mt-5 max-w-xl text-base text-muted">
            A closer look at live work: the brief, what was built, and the site you can visit.
          </p>
          <div className="mt-14 grid items-start gap-12 lg:grid-cols-12 lg:items-stretch lg:gap-8">
            {featuredStudies[0] ? (
              <CaseStudyFeature study={featuredStudies[0]} large />
            ) : null}
            <div className="grid content-start gap-12 lg:col-span-5 lg:h-full lg:gap-8">
              {featuredStudies.slice(1).map((study) => (
                <CaseStudyFeature key={study.slug} study={study} />
              ))}
            </div>
          </div>
          <div className="mt-12">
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
        className="scroll-mt-20 border-t border-gold/30 bg-cream py-20 text-fg md:py-28"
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
          <div className="mt-10 border-t border-gold/30 pt-8">
            <p className="text-[11px] tracking-[0.32em] text-gold uppercase">
              {agentAutomation.eyebrow}
            </p>
            <h3 className="mt-3 max-w-3xl font-display text-4xl leading-tight text-on-ink md:text-5xl">
              {agentAutomation.title}
            </h3>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-on-ink-muted">
              {agentAutomation.body}
            </p>
            <ul className="mt-8 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
              {agentAutomation.areas.map((area) => (
                <li key={area} className="border-t border-gold/25 py-3 text-sm text-on-ink">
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
                      ? "overflow-hidden rounded-lg border border-white/10 bg-ink md:col-span-2 md:grid md:grid-cols-2"
                      : "overflow-hidden rounded-lg border border-white/10 bg-ink"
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
                        className="mt-4 inline-flex min-h-11 items-center text-base text-gold"
                      >
                        See the detail
                      </Link>
                    ) : (
                      <Link
                        to="/services"
                        className="mt-4 inline-flex min-h-11 items-center text-base text-gold"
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
          <EditorialPhoto id="collab" sizes="100vw" ratio="aspect-[2/1]" className="mt-10 rounded-lg" />
          <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((step) => (
              <li key={step.n} className="border-t border-gold/40 pt-5">
                <p className="font-display text-3xl text-gold-ink">{step.n}</p>
                <h3 className="mt-3 font-display text-2xl">{step.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="results" className="dark-surface scroll-mt-20 bg-ink py-20 md:py-28">
        <div className="site-wrap">
          <h2 className="font-display text-4xl text-on-ink md:text-5xl">Results</h2>
          <div className="mt-12 divide-y divide-gold/25 border-y border-gold/30">
            {marketingResults.map((item) => (
              <article
                key={item.label}
                className="grid gap-2 py-7 md:grid-cols-12 md:items-baseline md:gap-8"
              >
                <p className="font-display text-4xl text-on-ink md:col-span-3">{item.value}</p>
                <h3 className="text-base font-medium text-on-ink md:col-span-3">{item.label}</h3>
                <p className="text-base text-on-ink-muted md:col-span-6">{item.note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream py-20 text-fg md:py-28">
        <div className="site-wrap">
          <h2 className="font-display text-4xl md:text-5xl">What partners say</h2>
          <div className="mt-12 grid gap-12 md:grid-cols-3">
            {testimonials.map((item) => (
              <figure key={item.name} className="border-t border-gold/40 pt-6">
                <blockquote className="font-display text-2xl leading-snug">“{item.quote}”</blockquote>
                <figcaption className="mt-6">
                  <p className="font-medium">{item.name}</p>
                  <p className="text-sm text-muted">{item.role}</p>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 inline-flex min-h-11 items-center text-sm underline decoration-fg/30 underline-offset-4"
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
              <Button asChild variant="goldOutline" size="lg">
                <a href={site.whatsapp} target="_blank" rel="noreferrer">
                  WhatsApp {site.phoneDisplay}
                </a>
              </Button>
              <Button asChild variant="goldOutline" size="lg">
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

function CaseStudyFeature({
  study,
  large = false,
}: {
  study: (typeof caseStudies)[number];
  large?: boolean;
}) {
  return (
    <article className={large ? "flex flex-col lg:col-span-7 lg:h-full lg:min-h-0" : "flex flex-col"}>
      <Link
        to="/case-studies/$slug"
        params={{ slug: study.slug }}
        className={
          large
            ? "group relative block overflow-hidden rounded-sm bg-card shadow-[0_22px_50px_-32px_rgba(7,11,20,0.85)] ring-1 ring-fg/10 lg:flex lg:min-h-0 lg:flex-1 lg:items-center lg:justify-center lg:p-3"
            : "group block overflow-hidden rounded-sm shadow-[0_22px_50px_-32px_rgba(7,11,20,0.85)] ring-1 ring-fg/10"
        }
      >
        <ResponsiveImage
          sources={study.image}
          sizes={large ? "(min-width: 1024px) 42rem, 100vw" : "(min-width: 1024px) 28rem, 100vw"}
          alt={`Screenshot of the ${study.client} website`}
          className={
            large
              ? "aspect-[16/10] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03] lg:aspect-auto lg:h-auto lg:max-h-full lg:w-full lg:object-contain lg:object-center"
              : "aspect-[16/10] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          }
        />
      </Link>
      <div className="shrink-0 pt-5">
        <p className="text-[11px] tracking-[0.22em] text-gold-ink uppercase">{study.industry}</p>
        <h3 className={large ? "mt-2 font-display text-4xl leading-none" : "mt-2 font-display text-3xl leading-none"}>
          <Link
            to="/case-studies/$slug"
            params={{ slug: study.slug }}
            className="hover:text-gold-ink"
          >
            {study.client}
          </Link>
        </h3>
        <Link
          to="/case-studies/$slug"
          params={{ slug: study.slug }}
          className="mt-4 inline-flex min-h-11 items-center text-sm tracking-wide underline decoration-gold/50 underline-offset-4"
        >
          Read the case study
        </Link>
      </div>
    </article>
  );
}
