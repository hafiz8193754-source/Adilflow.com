import { ArrowUpRight } from "lucide-react";
import type { RecommendedTool } from "@/lib/recommended-tools";

export function ToolCard({ tool }: { tool: RecommendedTool }) {
  const categoryLabel = tool.category === "web" ? "Web Tools & SaaS" : "Apps & Utilities";
  return (
    <article className="group relative isolate flex min-h-[280px] h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-ink shadow-sm">
      <img
        src={tool.image}
        alt=""
        width={800}
        height={520}
        loading="eager"
        decoding="sync"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/25"
        aria-hidden="true"
      />
      <div className="relative z-10 flex flex-wrap gap-2 p-5">
        <span className="rounded-full border border-white/30 bg-black/45 px-3 py-1 text-sm text-white backdrop-blur-sm">
          {categoryLabel}
        </span>
        {tool.platform ? (
          <span className="rounded-full border border-white/30 bg-black/45 px-3 py-1 text-sm text-white backdrop-blur-sm">
            {tool.platform}
          </span>
        ) : null}
      </div>
      <div className="relative z-10 mt-auto flex flex-col p-5 pt-8">
        <h3 className="font-display text-2xl text-white">{tool.name}</h3>
        <p className="mt-2 text-base text-white/90">{tool.description}</p>
        {tool.href ? (
          <a
            href={tool.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex min-h-11 items-center gap-1 text-base font-medium text-lime-300 underline decoration-lime-300/60 underline-offset-4"
          >
            Visit site
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        ) : null}
      </div>
    </article>
  );
}
