import { projectSources } from "@/lib/images";

type Source = { readonly src: string; readonly w: number; readonly h: number };

export type CaseStudy = {
  slug: string;
  client: string;
  industry: string;
  liveHref: string;
  liveLabel: string;
  image: readonly Source[];
  /** One sentence for the page description. */
  summary: string;
  /**
   * Restates the published project description. Not a measured client problem,
   * and not a result.
   */
  challenge: string;
  built: readonly string[];
  stack: readonly string[];
  outcome: string;
};

// TODO: add verified result metrics (enquiries, revenue, time saved, timeline) only after each client confirms the number. Do not publish estimates.

const shot = (key: keyof typeof projectSources) => projectSources[key];

/**
 * Facts are copied from src/lib/site.ts (projects / featuredProjects) or, for
 * Learn Quran With Kifayat, from the existing screenshot
 * public/images/projects/kafayat-1200.webp. Nothing here is a new client,
 * quote, logo, or performance number.
 */
export const caseStudies = [
  {
    slug: "falak-raj-studio",
    client: "Falak Raj Studio",
    industry: "Luxury bridal couture and pret atelier",
    liveHref: "https://falakraj.com",
    liveLabel: "falakraj.com",
    image: shot("falak-raj"),
    summary:
      "Case study: the Falak Raj Studio storefront, with collection showcases, a lookbook, and WhatsApp consultations.",
    challenge:
      "An editorial luxury storefront for a couture bridal and made-to-measure pret atelier — curated collection showcases, a bespoke lookbook, and a direct WhatsApp path for orders and consultations.",
    built: [
      "Curated collection showcases, including Bridals '26",
      "Bespoke lookbook presentation",
      "Direct WhatsApp order and consultation flow",
      "Instagram and Facebook integration",
      "Responsive, mobile-first layout",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    outcome:
      "Collection showcases, lookbook presentation, and WhatsApp consultation in one mobile-first storefront.",
  },
  {
    slug: "inzimation-edu",
    client: "Inzimation Edu",
    industry: "Mathematics tutoring platform",
    liveHref: "https://www.inzimationedu.com/",
    liveLabel: "inzimationedu.com",
    image: shot("inzimation"),
    summary:
      "Case study: the Inzimation Edu tutoring product, with class scheduling and progress tracking for O-Level, A-Level, and IGCSE.",
    challenge:
      "A full tutoring product — class scheduling, student progress tracking, and a conversion-led presence for O-Level, A-Level, and IGCSE programmes.",
    built: [
      "Class scheduling",
      "Student progress tracking",
      "A public presence for O-Level, A-Level, and IGCSE programmes",
    ],
    stack: ["React"],
    outcome: "Platform, scheduling, and enrolment UX delivered as one system.",
  },
  {
    slug: "learn-quran-with-kifayat",
    client: "Learn Quran With Kifayat",
    industry: "Quran education",
    liveHref: "https://learnquranwithkafayat.com",
    liveLabel: "LearnQuranWithKafayat.com",
    image: shot("kafayat"),
    summary:
      "Case study: the Learn Quran With Kifayat site, with pages for the teaching offer plus enrolment and WhatsApp contact.",
    challenge:
      "The live homepage introduces Muhammad Kifayat Ullah teaching the Holy Quran with Tajweed, Tarjamah, and Tafseer, and offers enrolment and WhatsApp contact.",
    built: [
      "Homepage for the teaching offer",
      "Pages linked in the menu: About, Services, Schedule, Why me, and Contact",
      "Enrol Now and Contact on WhatsApp actions",
    ],
    stack: [],
    outcome:
      "A public site that presents the teaching offer and a way to enrol or message on WhatsApp.",
  },
  {
    slug: "nadgo",
    client: "NadGo",
    industry: "NAD+ wellness and longevity brand, UK and EU",
    liveHref: "https://www.nad-go.com/",
    liveLabel: "nad-go.com",
    image: shot("featured-nadgo"),
    summary:
      "Case study: the NadGo store, with separate retail and wholesale journeys, a research journal, and policy pages.",
    challenge:
      "A UK e-commerce store for a NAD+ pen brand with separate retail (B2C) and wholesale (B2B) customer journeys, a research journal and full policy pages.",
    built: [
      "WooCommerce product range with strengths, sale pricing and cart",
      "Separate B2B and B2C logins with a wholesale application",
      "Product comparison table and downloadable certificates",
      "Age and eligibility gate and GDPR cookie consent (accept / reject / manage)",
      "Research journal, FAQ and Instagram feed",
    ],
    stack: ["WordPress", "Elementor Pro", "WooCommerce", "B2BKing"],
    outcome:
      "Education-led shopping, wholesale enquiries, and international shipping in one brand system.",
  },
  {
    slug: "onyx-research",
    client: "ONYX Research",
    industry: "Research-grade laboratory materials, UK and EU",
    liveHref: "https://onyxhealth.net/",
    liveLabel: "onyxhealth.net",
    image: shot("featured-onyx"),
    summary:
      "Case study: the ONYX Research catalogue for research-use laboratory materials, with verification and trade ordering.",
    challenge:
      "A catalogue and ordering site for a supplier of research-use-only (RUO) laboratory materials, built for both researchers and trade (B2B) buyers.",
    built: [
      "Language selector with 14 languages",
      "Research-use eligibility gate and RUO notices across the site",
      "Product catalogue with bestseller / latest / specials tabs, wishlist and cart",
      "Trader (B2B) login and wholesale supply application",
      "“Check Code” product authenticity lookup and quality and testing pages",
    ],
    stack: ["React", "Vite", "Google Tag Manager / GA4"],
    outcome: "Trust-led catalogue, verification, and trade ordering built as one brand system.",
  },
  {
    slug: "metax-payments",
    client: "MetaX Payments",
    industry: "Global digital payments platform",
    liveHref: "https://www.metaxpayments.com/",
    liveLabel: "metaxpayments.com",
    image: shot("metax"),
    summary:
      "Case study: the MetaX Payments site, with business and personal accounts, multi-currency rails, and live FX rates.",
    challenge:
      "A trust-first fintech site for a global payments platform — business and personal accounts, multi-currency rails (GBP Faster Payments, EUR SEPA Instant, USD ACH/SWIFT, AED accounts), live FX rates, and a clear path to opening a business account.",
    built: [
      "Business and personal account journeys",
      "Multi-currency rails: GBP Faster Payments, EUR SEPA Instant, USD ACH/SWIFT, and AED accounts",
      "Live FX rates",
      "A path to open a business account",
    ],
    stack: [],
    outcome: "Product, pricing, and onboarding journeys unified into one credible financial brand.",
  },
  {
    slug: "saucedo-pools",
    client: "Saucedo Pools & Spas",
    industry: "Pool and spa contractor, USA",
    liveHref: "https://saucedospoolsandspas.com/",
    liveLabel: "saucedospoolsandspas.com",
    image: shot("saucedo"),
    summary:
      "Case study: the Saucedo Pools & Spas site, with services, a project gallery, and an estimate path.",
    challenge:
      "A service-and-gallery site for custom pools, spas, and outdoor living — structured around estimates, proof of work, and local search.",
    built: [
      "Service pages for custom pools, spas, and outdoor living",
      "Project gallery as proof of work",
      "Estimate and enquiry path",
      "Local search structure",
    ],
    stack: ["WordPress"],
    outcome: "Project proof up front, enquiry-first UX for a US home-services brand.",
  },
  {
    slug: "ptpc",
    client: "PTPC — Pakistan Tourism Promotion Council",
    industry: "Tourism promotion council",
    liveHref: "https://ptpctourism.com/",
    liveLabel: "ptpctourism.com",
    image: shot("featured-ptpc"),
    summary:
      "Case study: the PTPC tourism portal, with destination guides and trip-planning tools.",
    challenge:
      "A large tourism portal for Pakistan: destinations, cities, religious and heritage sites, transport, food and culture, organised into fourteen travel categories with trip-planning tools built in.",
    built: [
      "Mega-menu across 14 travel categories plus city and place guides",
      "Interactive region map of Pakistan with highlights per region",
      "“Build your own itinerary” tool: pick interests and days, get a route, send it on WhatsApp",
      "Sample 3, 7 and 14-day itineraries and e-Visa guidance",
      "AI trip assistant, dark mode, news and events, hero slider",
    ],
    stack: ["React", "Vite", "Framer Motion", "Schema.org SEO"],
    outcome: "A credible public-facing presence with destination storytelling.",
  },
] as const satisfies readonly CaseStudy[];

export type CaseStudySlug = (typeof caseStudies)[number]["slug"];

export function getCaseStudy(slug: string) {
  return caseStudies.find((item) => item.slug === slug);
}

export const homeCaseStudySlugs = [
  "falak-raj-studio",
  "inzimation-edu",
  "learn-quran-with-kifayat",
] as const;
