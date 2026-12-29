/**
 * Pexels photographs used as section art.
 * These are not photos of Muhammad Adil, the Adilflow team, an Adilflow office, or named clients.
 * No skyline or street photography is included, so a picture never implies a city or an office.
 * Photographer names stay in this file and in docs/pexels-photos.md. They are not rendered on the site.
 * Full credits and the Pexels page for each photo: docs/pexels-photos.md.
 */
import type { LandingPath } from "@/lib/landing";

type Source = { readonly src: string; readonly w: number; readonly h: number };

function sources(file: string): readonly [Source, Source] {
  return [
    { src: `/images/stock/${file}-720.webp`, w: 720, h: 480 },
    { src: `/images/stock/${file}-1200.webp`, w: 1200, h: 800 },
  ];
}

function sourcesWide(file: string): readonly [Source, Source] {
  return [
    { src: `/images/stock/${file}-720.webp`, w: 720, h: 360 },
    { src: `/images/stock/${file}-1200.webp`, w: 1200, h: 600 },
  ];
}

export const stockPhotos = {
  /**
   * Home hero background. Not a photo of Muhammad Adil, the team, or a client.
   * https://www.pexels.com/photo/3184338/
   */
  heroMeeting: {
    sources: [
      { src: "/images/stock/hero-meeting-768.webp", w: 768, h: 432 },
      { src: "/images/stock/hero-meeting-1280.webp", w: 1280, h: 720 },
      { src: "/images/stock/hero-meeting-1920.webp", w: 1920, h: 1080 },
    ],
    photographer: "fauxels",
    alt: "Three people comparing notes and charts around a laptop in daylight",
  },
  /** https://www.pexels.com/photo/1181533/ — wide crop for the home process band */
  whiteboard: {
    sources: sourcesWide("whiteboard"),
    photographer: "Christina Morillo",
    alt: "Two people sketching a plan on a whiteboard beside a bright window",
  },
  /** https://www.pexels.com/photo/1181533/ — same photograph, 3:2 crop */
  planning: {
    sources: sources("planning"),
    photographer: "Christina Morillo",
    alt: "Two people sketching a plan on a whiteboard beside a bright window",
  },
  /** https://www.pexels.com/photo/man-wearing-white-top-in-front-of-woman-wearing-blue-long-sleeved-top-1181715/ */
  sunlitTalk: {
    sources: sources("sunlit-talk"),
    photographer: "Christina Morillo",
    alt: "Two people talking across a small table in natural window light",
  },
  /** https://www.pexels.com/photo/1181605/ */
  windowNotes: {
    sources: sources("window-notes"),
    photographer: "Christina Morillo",
    alt: "Two people talking through notes at a bright window",
  },
  /** https://www.pexels.com/photo/3184292/ */
  chartHands: {
    sources: sources("chart-hands"),
    photographer: "fauxels",
    alt: "Hands pointing at printed charts and a tablet on a wooden table",
  },
  /** https://www.pexels.com/photo/1181244/ */
  windowLaptop: {
    sources: sources("window-laptop"),
    photographer: "Christina Morillo",
    alt: "Hands on a laptop and a phone beside a bright window",
  },
  /** https://www.pexels.com/photo/people-in-the-office-discussing-a-project-7688336/ */
  workshop: {
    sources: sources("workshop"),
    photographer: "Kindel Media",
    alt: "People working through printed charts and laptops around a light table",
  },
  /** https://www.pexels.com/photo/young-lady-typing-on-keyboard-of-laptop-in-living-room-4050315/ */
  quietDesk: {
    sources: sources("quiet-desk"),
    photographer: "Vlada Karpovich",
    alt: "A person working on a laptop at a bright table",
  },
  /** https://www.pexels.com/photo/1181472/ */
  pairScreen: {
    sources: sources("pair-screen"),
    photographer: "Christina Morillo",
    alt: "Two people working together at a computer in a bright room",
  },
  /** https://www.pexels.com/photo/two-women-looking-at-the-code-at-laptop-1181263/ */
  pairCode: {
    sources: sources("pair-code"),
    photographer: "Christina Morillo",
    alt: "Two people looking at code on a laptop",
  },
} as const;

export type StockId = keyof typeof stockPhotos;

export const cardPhotoSizes = "(min-width: 768px) 36rem, calc(100vw - 2.5rem)";
export const blogCardPhotoSizes = "(min-width: 1024px) 24rem, (min-width: 768px) 50vw, 100vw";

const servicePhoto = {
  ai: "pairScreen",
  chatbots: "sunlitTalk",
  "full-stack": "windowLaptop",
  seo: "chartHands",
  paid: "workshop",
  apps: "pairCode",
  "app-development": "pairCode",
  design: "quietDesk",
} as const satisfies Record<string, StockId>;

export function photoForService(slug: string): StockId | undefined {
  if (Object.prototype.hasOwnProperty.call(servicePhoto, slug)) {
    return servicePhoto[slug as keyof typeof servicePhoto];
  }
  return undefined;
}

export const landingPhoto = {
  "/services/ai-automation-agency": "pairScreen",
  "/services/ai-chatbot-development": "sunlitTalk",
  "/services/web-development": "windowLaptop",
  "/services/seo-services": "chartHands",
  "/services/paid-ads": "workshop",
  "/uk-europe/ai-automation-agency": "windowNotes",
  "/us/ai-automation-agency": "pairCode",
  "/dubai/ai-automation-agency": "planning",
  "/uk-europe/web-development": "windowLaptop",
  "/dubai/web-development": "planning",
} as const satisfies Record<LandingPath, StockId>;

const blogPhoto = {
  "ai-automation-for-small-businesses": "pairCode",
  "how-much-does-a-website-cost": "quietDesk",
  "remote-web-developer-vs-local-agency": "windowLaptop",
} as const satisfies Record<string, StockId>;

export function photoForPost(slug: string): StockId | undefined {
  if (Object.prototype.hasOwnProperty.call(blogPhoto, slug)) {
    return blogPhoto[slug as keyof typeof blogPhoto];
  }
  return undefined;
}
