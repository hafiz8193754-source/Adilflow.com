// Regenerates public/sitemap.xml with per-page lastmod from git history.
// Run locally (`npm run sitemap`) and commit the result; Vercel clones shallow,
// so it is intentionally not run during `vite build`.
import { writeFileSync } from "node:fs";
import { execSync } from "node:child_process";
const ORIGIN = "https://www.adilflow.com";
const landing = ["src/lib/landing.ts", "src/components/landing-page.tsx"];
const routes = {
  "/": ["src/routes/index.tsx"],
  "/services": ["src/routes/services.tsx"],
  "/portfolio": ["src/routes/portfolio.tsx"],
  "/case-studies": ["src/routes/case-studies.index.tsx", "src/lib/case-studies.ts"],
  "/case-studies/falak-raj-studio": ["src/lib/case-studies.ts"],
  "/case-studies/inzimation-edu": ["src/lib/case-studies.ts"],
  "/case-studies/learn-quran-with-kifayat": ["src/lib/case-studies.ts"],
  "/case-studies/nadgo": ["src/lib/case-studies.ts"],
  "/case-studies/onyx-research": ["src/lib/case-studies.ts"],
  "/case-studies/metax-payments": ["src/lib/case-studies.ts"],
  "/case-studies/saucedo-pools": ["src/lib/case-studies.ts"],
  "/case-studies/ptpc": ["src/lib/case-studies.ts"],
  "/case-studies/peptide-dosage-info": ["src/lib/case-studies.ts"],
  "/case-studies/nb-fashion": ["src/lib/case-studies.ts"],
  "/case-studies/al-bashar-store": ["src/lib/case-studies.ts"],
  "/case-studies/ferienwohnung-fiescheralp": ["src/lib/case-studies.ts"],
  "/case-studies/tikmove": ["src/lib/case-studies.ts"],
  "/case-studies/team-pat-the-roc": ["src/lib/case-studies.ts"],
  "/case-studies/ai-aunties": ["src/lib/case-studies.ts"],
  "/case-studies/psco": ["src/lib/case-studies.ts"],
  "/case-studies/visit-amargosa": ["src/lib/case-studies.ts"],
  "/case-studies/urke-gartneri": ["src/lib/case-studies.ts"],
  "/case-studies/birahvis-farm": ["src/lib/case-studies.ts"],
  "/case-studies/probuilt-window-screens": ["src/lib/case-studies.ts"],
  "/case-studies/hammad-trade-store": ["src/lib/case-studies.ts"],
  "/pricing": ["src/routes/pricing.tsx", "src/components/pricing-cards.tsx"],
  "/recommended-tools": ["src/routes/recommended-tools.tsx", "src/lib/recommended-tools.ts", "src/components/tool-card.tsx"],
  "/about": ["src/routes/about.tsx"],
  "/contact": ["src/routes/contact.tsx"],
  "/privacy": ["src/routes/privacy.tsx", "src/components/legal-page.tsx"],
  "/terms": ["src/routes/terms.tsx", "src/components/legal-page.tsx"],
  "/services/ai-automation-agency": ["src/routes/services_.ai-automation-agency.tsx", ...landing],
  "/services/ai-chatbot-development": [
    "src/routes/services_.ai-chatbot-development.tsx",
    "src/components/ai-chatbot-page.tsx",
    "src/lib/ai/knowledge.ts",
    "src/lib/ai/chatbot-meta.ts",
  ],
  "/services/web-development": ["src/routes/services_.web-development.tsx", ...landing],
  "/services/seo-services": ["src/routes/services_.seo-services.tsx", ...landing],
  "/services/paid-ads": ["src/routes/services_.paid-ads.tsx", ...landing],
  "/services/app-development": ["src/routes/services_.app-development.tsx"],
  "/us/ai-automation-agency": ["src/routes/us.ai-automation-agency.tsx", ...landing],
  "/uk-europe/ai-automation-agency": ["src/routes/uk-europe.ai-automation-agency.tsx", ...landing],
  "/dubai/ai-automation-agency": ["src/routes/dubai.ai-automation-agency.tsx", ...landing],
  "/uk-europe/web-development": ["src/routes/uk-europe.web-development.tsx", ...landing],
  "/dubai/web-development": ["src/routes/dubai.web-development.tsx", ...landing],
  "/blog": ["src/routes/blog.index.tsx", "src/lib/blog-posts.ts"],
  "/blog/ai-automation-for-small-businesses": ["src/lib/blog-posts.ts"],
  "/blog/how-much-does-a-website-cost": ["src/lib/blog-posts.ts"],
  "/blog/remote-web-developer-vs-local-agency": ["src/lib/blog-posts.ts"],
  "/blog/ai-workflow-automation-agency-uk-london": ["src/lib/blog-posts.ts"],
  "/blog/api-and-ai-integration-agency": ["src/lib/blog-posts.ts"],
  "/blog/web-design-development-company-dubai-uae": ["src/lib/blog-posts.ts"],
  "/blog/ai-automation-agency-dubai-uae": ["src/lib/blog-posts.ts"],
};
const today = new Date().toISOString().slice(0, 10);
const lastmod = (files) => {
  try {
    if (
      execSync(`git status --porcelain -- ${files.join(" ")}`)
        .toString()
        .trim()
    )
      return today;
    return (
      execSync(`git log -1 --format=%cs -- ${files.join(" ")}`)
        .toString()
        .trim() || today
    );
  } catch {
    return today;
  }
};
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${Object.entries(routes)
  .map(([p, f]) => `  <url><loc>${ORIGIN}${p}</loc><lastmod>${lastmod(f)}</lastmod></url>`)
  .join("\n")}
</urlset>
`;
writeFileSync("public/sitemap.xml", xml);
console.log(xml);
