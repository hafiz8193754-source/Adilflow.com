import { projectSources } from "@/lib/images";

type Source = { readonly src: string; readonly w: number; readonly h: number };

export type CaseStudy = {
  slug: string;
  client: string;
  industry: string;
  liveHref: string;
  liveLabel: string;
  /** False when the live site should not be linked. */
  visit?: boolean;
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
 * Facts come from src/lib/site.ts, existing screenshots in
 * public/images/projects/, or the project's own public homepage.
 * Nothing here is a new client, quote, logo, or performance number.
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
    visit: false,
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
    client: "Learn Quran With Kafayat",
    industry: "Quran education",
    liveHref: "https://learnquranwithkafayat.com",
    liveLabel: "learnquranwithkafayat.com",
    image: shot("kafayat"),
    summary:
      "Case study: the Learn Quran With Kafayat site, with pages for the teaching offer plus enrolment and WhatsApp contact.",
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
  {
    slug: "peptide-dosage-info",
    client: "Peptide Dosage Info",
    industry: "Research reference site",
    liveHref: "https://peptidedosageinfo.com/",
    liveLabel: "peptidedosageinfo.com",
    image: shot("peptide-dosage-info"),
    summary:
      "Case study: the Peptide Dosage Info reference, with class browsing and research-only framing.",
    challenge:
      "An educational, research-only peptide reference — searchable by class, with strengths, unit conversions, and recorded side effects. Not medical advice.",
    built: [
      "Class browsing, including Metabolic, Recovery, Hormone signaling, Longevity, Cognitive, and Immune",
      "Search across the reference",
      "Research-only framing throughout",
    ],
    stack: ["React", "Vercel"],
    outcome: "Searchable, category-led reference UX with research-only framing throughout.",
  },
  {
    slug: "nb-fashion",
    client: "NB Fashion",
    industry: "Wedding and occasion wear",
    liveHref: "https://nbfashion.shop/",
    liveLabel: "nbfashion.shop",
    image: shot("nbfashion"),
    summary:
      "Case study: the NB Fashion shop, with bridal collections, a cart, and a path from lookbook to order.",
    challenge:
      "A storefront for hand-embroidered wedding fashion — collections, craftsmanship, and a path from lookbook to order without friction.",
    built: [
      "Shop, About, FAQs, Blog, and Contact pages",
      "Featured bridal and party-wear collections, including hand embroidery",
      "Cart, wishlist, and product compare",
    ],
    stack: ["WordPress"],
    outcome: "Catalogue UX and product storytelling for a heritage fashion label.",
  },
  {
    slug: "al-bashar-store",
    client: "Al Bashar Store",
    industry: "Consumer electronics retail",
    liveHref: "https://albasharstore.com/",
    liveLabel: "albasharstore.com",
    image: shot("albashar"),
    summary:
      "Case study: the Al Bashar Store, with headphones, speakers, earbuds, watches, and checkout.",
    challenge:
      "An online electronics store for headphones, earbuds, speakers, and wearables — merchandised to compare, trust, and check out on mobile.",
    built: [
      "Category browsing for watches, headphones, speakers, and earbuds",
      "Product search, cart, wishlist, and checkout",
      "About and Contact pages",
    ],
    stack: ["WordPress"],
    outcome: "Product-first commerce with secure checkout and search-ready copy.",
  },
  {
    slug: "ferienwohnung-fiescheralp",
    client: "Ferienwohnung Fiescheralp",
    industry: "Alpine holiday apartment, Switzerland",
    liveHref: "https://ferienwohnung.godigitalhost.com",
    liveLabel: "ferienwohnung.godigitalhost.com",
    image: shot("fiescher"),
    summary:
      "Case study: the Ferienwohnung Fiescheralp site, with the apartment, amenities, booking, and contact.",
    challenge:
      "A hospitality site for a ski-in apartment at 2,200 m — photography, seasonality, and booking information presented with editorial calm.",
    built: [
      "Pages for the apartment, amenities, availability and booking, and experiences",
      "A reviews page and a contact path",
      "Homepage framing for a stay directly on the ski run and hiking trail",
    ],
    stack: [],
    outcome: "A destination-grade stay page for an alpine rental.",
  },
  {
    slug: "tikmove",
    client: "TikMove",
    industry: "TikTok Shop growth partner",
    liveHref: "https://www.tikmove.com/",
    liveLabel: "tikmove.com",
    image: shot("tikmove"),
    summary:
      "Case study: the TikMove site, with services, an FAQ, and a path to a strategy call or WhatsApp.",
    challenge:
      "A sharp marketing site for a TikTok Shop growth partner — positioning, proof, and a direct path from interest to a strategy conversation.",
    built: [
      "Home, Services, Case Studies, About, and Contact pages",
      "A services section and an FAQ",
      "Booking a call and a WhatsApp conversation from the page",
    ],
    stack: ["React"],
    outcome:
      "Agency-grade narrative, high-contrast visual system, and conversion-led landing structure.",
  },
  {
    slug: "team-pat-the-roc",
    client: "Team Pat The Roc",
    industry: "Sports and entertainment brand",
    liveHref: "https://teampattheroc.com",
    liveLabel: "teampattheroc.com",
    image: shot("patroc"),
    summary:
      "Case study: the Team Pat The Roc site, with teams, tryouts, training, merchandise, and registration.",
    challenge:
      "A brand site for a sports and entertainment team — identity, story, and a direct line to the community around the name.",
    built: [
      "Home, About, Tryouts, Teams, Training, Merchandise, and Contact pages",
      "Registration for tryouts and for the girls and boys teams",
      "Social links and a contact path",
    ],
    stack: ["WordPress"],
    outcome: "A memorable public presence with clear brand hierarchy.",
  },
  {
    slug: "ai-aunties",
    client: "AI Aunties",
    industry: "AI product studio",
    liveHref: "https://aiaunties.com/",
    liveLabel: "aiaunties.com",
    image: shot("aiaunties"),
    summary:
      "Case study: the AI Aunties site, with digital workers, project delivery, and a way to describe the gap.",
    challenge:
      "A product marketing site for an AI studio — positioning the offer with restraint so the product, not the decoration, does the talking.",
    built: [
      "Pages for Digital Workers, Governed Project Delivery, and Strategic Consultancy",
      "A path to build a digital worker and to describe the gap",
      "About, Partners, Insights, and Connect",
    ],
    stack: ["WordPress"],
    outcome: "A focused, high-clarity presence for an AI brand.",
  },
  {
    slug: "psco",
    client: "PSCO",
    industry: "Clinical oncology society",
    liveHref: "https://psco.com.pk/",
    liveLabel: "psco.com.pk",
    image: shot("psco"),
    summary:
      "Case study: the PSCO site, with membership, the ONCO program, abstracts, and member login.",
    challenge:
      "A public site for a clinical oncology society — membership, scientific programs, and a way for members to sign in.",
    built: [
      "About, Research and Development, Membership, and Contact",
      "ONCO program pages and an abstract submission path",
      "Member login and a dashboard",
    ],
    stack: [],
    outcome: "Clear information architecture for a multi-part public organisation.",
  },
  {
    slug: "visit-amargosa",
    client: "Visit Amargosa",
    industry: "Destination marketing, USA",
    liveHref: "https://visitamargosa.com/",
    liveLabel: "visitamargosa.com",
    image: shot("amargosa"),
    summary: "Case study: the Visit Amargosa destination site.",
    challenge:
      "A destination site for Amargosa — places to go, reasons to stay, and a visitor-facing narrative for a desert town.",
    built: ["A visitor-facing destination presence", "Practical visitor information alongside the place story"],
    stack: [],
    outcome: "Tourism storytelling with practical visitor information.",
  },
  {
    slug: "urke-gartneri",
    visit: false,
    client: "Urke Gartneri",
    industry: "Horticulture, Norway",
    liveHref: "https://urkegartneri.no/",
    liveLabel: "urkegartneri.no",
    image: shot("urke"),
    summary:
      "Case study: the Urke Gartneri site, with the nursery, its produce, and a contact path.",
    challenge:
      "A Norwegian nursery site — plants, seasons, and a horticulture business presented with Scandinavian restraint.",
    built: [
      "Home, About, and Services and products pages",
      "A homepage for the greenhouse nursery, including tomatoes, cucumbers, and summer flowers",
      "A contact path",
    ],
    stack: ["WordPress"],
    outcome: "A clean, local-first web presence for a Nordic grower.",
  },
  {
    slug: "birahvis-farm",
    client: "Birahvis Farm",
    industry: "Organic farm powders",
    liveHref: "https://birahvis.com",
    liveLabel: "birahvis.com",
    image: shot("birahvis"),
    summary:
      "Case study: the Birahvis Farm shop for chikoo, papaya, and moringa powders.",
    challenge:
      "A farm-to-shelf store for organic chikoo, papaya, and moringa powders — grown, harvested, and processed on the farm.",
    built: [
      "A shop for fruit powders, moringa powder, chikoo powder, and papaya powder",
      "About, blog, and contact pages",
      "Farm-grown, chemical-free framing on the homepage",
    ],
    stack: ["WordPress"],
    outcome: "Product credibility and a direct-to-consumer catalogue.",
  },
  {
    slug: "probuilt-window-screens",
    client: "ProBuilt Window Screens",
    industry: "Window screen contractor, USA",
    liveHref: "https://probuiltwindowscreens.godigitalhost.com/",
    liveLabel: "probuiltwindowscreens.godigitalhost.com",
    image: shot("probuilt"),
    summary:
      "Case study: the ProBuilt Window Screens site, with repair, custom screens, service areas, and a quote form.",
    challenge:
      "A trades site for window screen repair and installation — services, coverage, and a straightforward estimate request.",
    built: [
      "Pages for window screen repair, custom screens, types and frames, and service areas",
      "A quote form with name, phone, email, and message",
      "About and Contact",
    ],
    stack: ["WordPress"],
    outcome: "Service structure that matches how homeowners actually enquire.",
  },
  {
    slug: "hammad-trade-store",
    client: "Hammad Trade Store",
    industry: "General merchandise retail",
    liveHref: "https://hammadtrade.shop/",
    liveLabel: "hammadtrade.shop",
    image: shot("hammad"),
    summary:
      "Case study: the Hammad Trade Store, with category browsing, search, and a cart.",
    challenge:
      "A multi-category trade storefront — catalogue structure, product pages, and a checkout path built for repeat retail orders.",
    built: [
      "Home, About, Shop, Blog, and Contact",
      "Category browsing, including beverages, biscuits and snacks, breads and bakery, breakfast and dairy, and frozen foods",
      "Product search and a cart",
    ],
    stack: [],
    outcome: "A working shop with clear merchandising and mobile commerce.",
  },
] as const satisfies readonly CaseStudy[];

/** Portfolio project slug → case study slug. */
export const projectCaseStudySlug = {
  "falak-raj": "falak-raj-studio",
  onyx: "onyx-research",
  metax: "metax-payments",
  "nad-go": "nadgo",
  inzimation: "inzimation-edu",
  saucedo: "saucedo-pools",
  "peptide-dosage-info": "peptide-dosage-info",
  nbfashion: "nb-fashion",
  albashar: "al-bashar-store",
  fiescher: "ferienwohnung-fiescheralp",
  ptpc: "ptpc",
  "ptpc-com": "ptpc",
  nadgo: "nadgo",
  "onyx-featured": "onyx-research",
  tikmove: "tikmove",
  patroc: "team-pat-the-roc",
  aiaunties: "ai-aunties",
  psco: "psco",
  amargosa: "visit-amargosa",
  urke: "urke-gartneri",
  birahvis: "birahvis-farm",
  probuilt: "probuilt-window-screens",
  hammad: "hammad-trade-store",
  kafayat: "learn-quran-with-kifayat",
} as const satisfies Record<string, CaseStudySlug>;

export type CaseStudySlug = (typeof caseStudies)[number]["slug"];

export function getCaseStudy(slug: string) {
  return caseStudies.find((item) => item.slug === slug);
}

export const homeCaseStudySlugs = [
  "nadgo",
  "onyx-research",
  "metax-payments",
  "ptpc",
] as const;

/** Featured studies first, then every other study in its existing order. */
export function orderedCaseStudies() {
  const rank = new Map<string, number>(homeCaseStudySlugs.map((slug, index) => [slug, index]));
  return caseStudies
    .map((study, index) => ({ study, index }))
    .sort((a, b) => {
      const left = rank.get(a.study.slug) ?? homeCaseStudySlugs.length + a.index;
      const right = rank.get(b.study.slug) ?? homeCaseStudySlugs.length + b.index;
      return left - right;
    })
    .map((item) => item.study);
}
