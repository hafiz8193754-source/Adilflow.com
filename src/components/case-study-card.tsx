import { Link } from "@tanstack/react-router";
import { ResponsiveImage } from "@/components/responsive-image";
import type { CaseStudy } from "@/lib/case-studies";

export function CaseStudyCard({ study }: { study: CaseStudy }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-card text-fg">
      <Link
        to="/case-studies/$slug"
        params={{ slug: study.slug }}
        className="block aspect-[16/10] overflow-hidden bg-cream-deep"
      >
        <ResponsiveImage
          sources={study.image}
          sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw"
          alt={`Screenshot of the ${study.client} website`}
          className="h-full w-full object-cover object-top"
        />
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-sm tracking-widest text-muted uppercase">{study.industry}</p>
        <h3 className="mt-2 font-display text-3xl leading-tight">
          <Link
            to="/case-studies/$slug"
            params={{ slug: study.slug }}
            className="hover:text-accent-ink"
          >
            {study.client}
          </Link>
        </h3>
        <p className="mt-3 flex-1 text-base text-muted">{study.outcome}</p>
        <Link
          to="/case-studies/$slug"
          params={{ slug: study.slug }}
          className="mt-5 inline-flex min-h-11 items-center text-base font-medium underline decoration-fg/30 underline-offset-4"
        >
          Read the case study
        </Link>
      </div>
    </article>
  );
}
