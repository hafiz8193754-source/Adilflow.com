/**
 * Pexels stock photography used as section art.
 * These are not photos of Muhammad Adil, the Adilflow team, an Adilflow office, or named clients.
 * No Pakistan, Lahore, or local-street imagery is included.
 * Photographer names stay in this file and are not rendered on the site.
 */
import type { LandingPath } from "@/lib/landing";

type Source = { readonly src: string; readonly w: number; readonly h: number };

function sources(file: string): readonly [Source, Source] {
  return [
    { src: `/images/stock/${file}-720.webp`, w: 720, h: 480 },
    { src: `/images/stock/${file}-1200.webp`, w: 1200, h: 800 },
  ];
}

export const stockPhotos = {
  /**
   * Home hero background. Not a photo of Muhammad Adil, the team, or a client.
   * https://www.pexels.com/photo/low-angle-photography-of-high-rise-building-3316916/
   */
  heroWorkspace: {
    sources: [
      { src: "/images/stock/hero-workspace-768.webp", w: 768, h: 432 },
      { src: "/images/stock/hero-workspace-1280.webp", w: 1280, h: 720 },
      { src: "/images/stock/hero-workspace-1920.webp", w: 1920, h: 1080 },
    ],
    photographer: "David Underland",
    alt: "Stock photo of a dark glass building corner",
  },
  /** https://www.pexels.com/photo/computer-coding-on-a-computer-screen-6424589/ */
  codeLaptop: {
    sources: sources("code-laptop"),
    photographer: "Nemuel Sereti",
    alt: "Stock photo of a laptop screen filled with code in a dark room",
  },
  /** https://www.pexels.com/photo/person-in-brown-long-sleeve-shirt-typing-on-a-keyboard-9553909/ */
  devDesk: {
    sources: sources("dev-desk"),
    photographer: "Mikhail Fesenko",
    alt: "Stock photo of a programmer working at a laptop and external monitor",
  },
  /** https://www.pexels.com/photo/a-person-holding-a-cellphone-9898392/ */
  phoneChat: {
    sources: sources("phone-chat"),
    photographer: "Ron Lach",
    alt: "Stock photo of hands holding a phone open to a generic text conversation",
  },
  /** https://www.pexels.com/photo/graph-on-laptop-screen-3861957/ */
  chartLaptop: {
    sources: sources("chart-laptop"),
    photographer: "ThisIsEngineering",
    alt: "Stock photo of a laptop displaying a line chart in an office",
  },
  /** https://www.pexels.com/photo/woman-in-red-top-pointing-on-the-graph-7688455/ */
  marketing: {
    sources: sources("marketing"),
    photographer: "Kindel Media",
    alt: "Stock photo of two people reviewing marketing charts and a laptop on a table",
  },
  /** https://www.pexels.com/photo/man-pointing-at-computer-display-3183126/ */
  meeting: {
    sources: sources("meeting"),
    photographer: "fauxels",
    alt: "Stock photo of people reviewing charts on a laptop during a meeting",
  },
  /** https://www.pexels.com/photo/a-group-of-people-using-laptops-6476261/ */
  collab: {
    sources: sources("collab"),
    photographer: "Mikael Blomkvist",
    alt: "Stock photo of colleagues comparing charts on laptops around a table",
  },
  /** https://www.pexels.com/photo/professional-video-editing-interface-on-computer-screen-31718971/ */
  videoEdit: {
    sources: sources("video-edit"),
    photographer: "Fuka jaz",
    alt: "Stock photo of a video editing timeline on a computer screen",
  },
  /** https://www.pexels.com/photo/macbook-pro-displaying-website-version-2-on-table-285814/ */
  designScreens: {
    sources: sources("design-screens"),
    photographer: "Tranmautritam",
    alt: "Stock photo of a desk with a laptop and monitors showing website layouts",
  },
  /** https://www.pexels.com/photo/dubai-downtown-with-burj-khalifa-15693274/ */
  dubai: {
    sources: sources("dubai"),
    photographer: "Ahsan Elahi",
    alt: "Stock photo of the downtown Dubai skyline at night, including Burj Khalifa",
  },
  /** https://www.pexels.com/photo/skyline-view-of-london-s-financial-district-32174388/ */
  london: {
    sources: sources("london"),
    photographer: "INDU BIKASH SARKER",
    alt: "Stock photo of London's financial district skyline along the Thames",
  },
  /** https://www.pexels.com/photo/office-buildings-of-manhattan-27088996/ */
  nyc: {
    sources: sources("nyc"),
    photographer: "Aiden Zich",
    alt: "Stock photo of office towers in Manhattan",
  },
  /** https://www.pexels.com/photo/busy-female-talking-on-smartphone-and-checking-messages-during-work-in-contemporary-office-4476635/ */
  officeCall: {
    sources: sources("office-call"),
    photographer: "kaboompics",
    alt: "Stock photo of a person on a phone call at a desk with a computer in a bright office",
  },
  /** https://www.pexels.com/photo/person-using-silver-and-black-laptop-computer-5496464/ */
  handsCode: {
    sources: sources("hands-code"),
    photographer: "Pavel Danilyuk",
    alt: "Stock photo of hands typing on a laptop in a dark room",
  },
  /** https://www.pexels.com/photo/professional-analyzing-data-on-computer-screen-30535628/ */
  analytics: {
    sources: sources("analytics"),
    photographer: "Vitaly Gariev",
    alt: "Stock photo of a person on a phone beside a monitor showing charts and tables",
  },
  /** https://www.pexels.com/photo/man-in-blue-suit-using-silver-laptop-7109243/ */
  dashboard: {
    sources: sources("dashboard"),
    photographer: "Tiger Lily",
    alt: "Stock photo of a person reviewing a data dashboard on a laptop",
  },
} as const;

export type StockId = keyof typeof stockPhotos;

export const cardPhotoSizes = "(min-width: 768px) 36rem, calc(100vw - 2.5rem)";
export const blogCardPhotoSizes = "(min-width: 1024px) 24rem, (min-width: 768px) 50vw, 100vw";

const servicePhoto = {
  ai: "devDesk",
  chatbots: "phoneChat",
  "full-stack": "codeLaptop",
  seo: "analytics",
  paid: "marketing",
  apps: "dashboard",
  design: "designScreens",
} as const satisfies Record<string, StockId>;

export function photoForService(slug: string): StockId | undefined {
  if (Object.prototype.hasOwnProperty.call(servicePhoto, slug)) {
    return servicePhoto[slug as keyof typeof servicePhoto];
  }
  return undefined;
}

export const landingPhoto = {
  "/services/ai-automation-agency": "handsCode",
  "/services/ai-chatbot-development": "phoneChat",
  "/services/web-development": "codeLaptop",
  "/services/seo-services": "chartLaptop",
  "/services/paid-ads": "designScreens",
  "/uk-europe/ai-automation-agency": "london",
  "/us/ai-automation-agency": "nyc",
  "/dubai/ai-automation-agency": "dubai",
} as const satisfies Record<LandingPath, StockId>;

const blogPhoto = {
  "ai-automation-for-small-businesses": "devDesk",
  "how-much-does-a-website-cost": "designScreens",
  "remote-web-developer-vs-local-agency": "handsCode",
} as const satisfies Record<string, StockId>;

export function photoForPost(slug: string): StockId | undefined {
  if (Object.prototype.hasOwnProperty.call(blogPhoto, slug)) {
    return blogPhoto[slug as keyof typeof blogPhoto];
  }
  return undefined;
}
