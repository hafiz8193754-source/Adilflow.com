import { Link, createFileRoute } from "@tanstack/react-router";
import { ToolCard } from "@/components/tool-card";
import { CtaStrip } from "@/components/cta-strip";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { SiteShell } from "@/components/site-shell";
import { Button } from "@/components/ui/button";
import { breadcrumbJson, faqPageJson, pageHead, serviceJson } from "@/lib/seo";
import { appTools, recommendedTools, webTools } from "@/lib/recommended-tools";
import { site } from "@/lib/site";

const path = "/services/app-development";
const title = "App Development for Android & iPhone | Adilflow";
const description =
  "Android and iPhone app development for businesses, from planning and design to launch. Custom quote. Talk to Adilflow on WhatsApp.";

const appFaqs = [
  {
    q: "Do you build apps for Android and iPhone?",
    a: "Yes. Adilflow builds apps for Android and for iPhone and iPad, scoped around what the app needs to do.",
  },
  {
    q: "Can the app connect to my website or WhatsApp?",
    a: "Yes. Apps can connect to your website, WhatsApp, payments, or existing tools.",
  },
  {
    q: "Do you prepare the app for the app stores?",
    a: "Yes. We prepare the app for Google Play and the App Store.",
  },
  {
    q: "How long does an app project take?",
    a: "The timeline depends on the screens and features. It is agreed in the proposal before work starts.",
  },
  {
    q: "How much does an app cost?",
    a: "Pricing is a custom quote. Send the app idea on WhatsApp or through the contact form, and we reply with the scope and a custom quote.",
  },
  {
    q: "What happens after launch?",
    a: "After launch, we can keep improving it.",
  },
] as const;

const relatedServices = [
  { href: "/services/web-development", label: "Web development" },
  { href: "/services/ai-chatbot-development", label: "AI chatbot development" },
  { href: "/uk-europe/web-development", label: "Web development UK & Europe" },
  { href: "/services", label: "All services" },
] as const;

const sections = [
  {
    heading: "What we build",
    points: [
      "Android apps",
      "iPhone and iPad apps",
      "Business apps, such as booking, ordering, and customer accounts",
      "Apps that connect to your website, WhatsApp, payments, or existing tools",
    ],
  },
  {
    heading: "How a project runs",
    points: [
      "We agree the scope in writing before work starts.",
      "We design the screens, then build the app.",
      "We prepare the app for Google Play and the App Store.",
      "After launch, we can keep improving it.",
    ],
  },
] as const;

const highlightTools = [
  appTools.find((tool) => tool.name === "Structured"),
  appTools.find((tool) => tool.name === "Scrappy"),
  appTools.find((tool) => tool.name === "Alfred"),
  appTools.find((tool) => tool.name === "Fortissimo"),
  webTools.find((tool) => tool.name === "Carrd"),
  webTools.find((tool) => tool.name === "Plausible"),
].filter((tool) => tool !== undefined);

export const Route = createFileRoute("/services_/app-development")({
  component: AppDevelopmentPage,
  head: () =>
    pageHead({
      title,
      description,
      path,
    }),
});

function AppDevelopmentPage() {
  return (
    <SiteShell>
      <JsonLd data={serviceJson("App development", path, description)} />
      <JsonLd data={faqPageJson(appFaqs)} />
      <JsonLd
        data={breadcrumbJson([
          { name: "Services", path: "/services" },
          { name: "App development", path },
        ])}
      />
      <PageHero photo="pairCode" priority>
        <div className="site-wrap max-w-3xl py-16 md:py-24">
          <p className="text-sm tracking-widest text-accent uppercase">App development</p>
          <h1 className="mt-3 font-display text-5xl text-on-ink md:text-6xl">
            App development for Android and Apple
          </h1>
          <p className="mt-4 text-base text-on-ink-muted md:text-lg">
            Adilflow builds apps for Android and iPhone. Tell us what the app needs to do, and we
            scope the screens, the build, and the launch as one project. Pricing is a custom quote.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="lime" size="lg">
              <Link to="/contact">Get a quote</Link>
            </Button>
            <Button asChild variant="whatsapp" size="lg">
              <a href={site.whatsapp} target="_blank" rel="noreferrer">
                WhatsApp {site.phoneDisplay}
              </a>
            </Button>
          </div>
        </div>
      </PageHero>

      <section className="bg-cream py-16 text-fg md:py-24">
        <div className="site-wrap grid gap-4 md:grid-cols-2">
          {sections.map((section) => (
            <article key={section.heading} className="rounded-2xl border border-line bg-card p-6">
              <h2 className="font-display text-3xl">{section.heading}</h2>
              <ul className="mt-4 space-y-2 text-base">
                {section.points.map((point) => (
                  <li key={point} className="flex gap-2">
                    <span
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-accent-ink"
                      aria-hidden="true"
                    />
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
          <article className="rounded-2xl border border-line bg-card p-6 md:col-span-2">
            <h2 className="font-display text-3xl">Get a quote</h2>
            <p className="mt-3 text-base text-muted">
              Send the app idea on{" "}
              <a
                href={site.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="underline decoration-fg/30 underline-offset-4 hover:text-accent-ink"
              >
                WhatsApp
              </a>{" "}
              or through the{" "}
              <Link
                to="/contact"
                className="underline decoration-fg/30 underline-offset-4 hover:text-accent-ink"
              >
                contact form
              </Link>
              . We reply with the scope and a custom quote.
            </p>
          </article>
        </div>
      </section>

      <section className="bg-cream pb-16 text-fg md:pb-24">
        <div className="site-wrap">
          <h2 className="font-display text-4xl">What you can expect</h2>
          <ul className="mt-6 space-y-2 text-base">
            {[
              "Scope agreed in writing before work starts.",
              "Screen designs shared for your review before the build.",
              "On final payment, you own the custom code, designs and accounts.",
            ].map((point) => (
              <li key={point} className="flex gap-2">
                <span
                  className="mt-2 size-1.5 shrink-0 rounded-full bg-accent-ink"
                  aria-hidden="true"
                />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-cream pb-16 text-fg md:pb-24">
        <div className="site-wrap max-w-3xl">
          <h2 className="font-display text-4xl">Frequently asked questions</h2>
          <div className="mt-8">
            <FaqList tone="cream" items={appFaqs} />
          </div>
          <h2 className="mt-14 font-display text-3xl">Related services</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {relatedServices.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="inline-flex min-h-11 items-center rounded-full border border-line px-4 text-sm hover:border-fg"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="recommended-apps-tools" className="bg-ink py-16 text-on-ink md:py-20">
        <div className="site-wrap">
          <p className="text-sm tracking-widest text-accent uppercase">Recommended</p>
          <h2 className="mt-3 font-display text-4xl md:text-5xl">Recommended Apps &amp; Tools</h2>
          <p className="mt-4 max-w-3xl text-base text-on-ink-muted">
            Independent third-party apps and tools our team recommends — owned by their respective makers.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {highlightTools.map((tool) => (
              <ToolCard key={`${tool.category}-${tool.name}`} tool={tool} />
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <Button asChild variant="lime" size="lg">
              <Link to="/recommended-tools">View all {recommendedTools.length} tools &amp; apps →</Link>
            </Button>
          </div>
        </div>
      </section>
      <CtaStrip />
    </SiteShell>
  );
}
