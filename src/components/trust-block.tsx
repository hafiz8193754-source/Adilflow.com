import { CaseStudyCard } from "@/components/case-study-card";
import { getCaseStudy, type CaseStudySlug } from "@/lib/case-studies";
import { testimonials } from "@/lib/site";

/** Case studies shown in the trust block, by page. */
export const trustCaseStudies: Record<string, readonly CaseStudySlug[]> = {
  "/uk-europe/ai-automation-agency": ["metax-payments", "nadgo", "onyx-research"],
  "/us/ai-automation-agency": ["saucedo-pools", "visit-amargosa", "probuilt-window-screens"],
  "/dubai/ai-automation-agency": ["metax-payments", "nadgo", "ai-aunties"],
  "/uk-europe/web-development": ["metax-payments", "nadgo", "onyx-research"],
  "/dubai/web-development": ["metax-payments", "nadgo", "ai-aunties"],
  "/contact": ["metax-payments", "nadgo", "onyx-research"],
};

/**
 * Trust block: the homepage "What partners say" testimonials, word for word,
 * plus existing case studies. No review schema is added.
 */
export function TrustBlock({ caseStudySlugs }: { caseStudySlugs: readonly CaseStudySlug[] }) {
  const studies = caseStudySlugs
    .map((slug) => getCaseStudy(slug))
    .filter((study) => study !== undefined);
  return (
    <section className="bg-cream py-16 text-fg md:py-24" aria-labelledby="trust-heading">
      <div className="site-wrap">
        <h2 id="trust-heading" className="font-display text-4xl md:text-5xl">
          What partners say
        </h2>
        <div className="mt-12 grid gap-12 md:grid-cols-3">
          {testimonials.map((item) => (
            <figure key={item.name} className="border-t border-gold/40 pt-6">
              <blockquote className="font-display text-2xl leading-snug">“{item.quote}”</blockquote>
              <figcaption className="mt-6">
                <p className="font-medium">{item.name}</p>
                <p className="text-sm text-muted">{item.role}</p>
                {"href" in item && item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 inline-flex min-h-11 items-center text-sm underline decoration-fg/30 underline-offset-4"
                  >
                    Visit website
                  </a>
                ) : null}
              </figcaption>
            </figure>
          ))}
        </div>
        {studies.length ? (
          <>
            <h2 className="mt-20 font-display text-4xl md:text-5xl">Case studies</h2>
            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {studies.map((study) => (
                <CaseStudyCard key={study.slug} study={study} />
              ))}
            </div>
          </>
        ) : null}
      </div>
    </section>
  );
}
