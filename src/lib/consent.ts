import { loadMetaPixel, revokeMetaPixel } from "@/lib/meta-pixel";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export const CONSENT_KEY = "adilflow-consent-v1";
export const GA_ID = "G-KBPVMLYNST";
export const CONSENT_EVENT = "adilflow-cookie-settings";

export type ConsentChoice = {
  analytics: boolean;
  /** Saved so a future ads tag can stay gated. No ads tag is loaded today. */
  marketing: boolean;
};

export function readConsent(): ConsentChoice | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ConsentChoice>;
    if (typeof parsed.analytics !== "boolean" || typeof parsed.marketing !== "boolean") return null;
    return { analytics: parsed.analytics, marketing: parsed.marketing };
  } catch {
    return null;
  }
}

export function writeConsent(choice: ConsentChoice) {
  window.localStorage.setItem(CONSENT_KEY, JSON.stringify(choice));
}

export function openCookieSettings() {
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT));
}

function ensureGtag() {
  window.dataLayer = window.dataLayer || [];
  window.gtag =
    window.gtag ||
    function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
}

export function applyConsent(choice: ConsentChoice) {
  ensureGtag();
  window.gtag?.("consent", "update", {
    analytics_storage: choice.analytics ? "granted" : "denied",
    ad_storage: choice.marketing ? "granted" : "denied",
    ad_user_data: choice.marketing ? "granted" : "denied",
    ad_personalization: choice.marketing ? "granted" : "denied",
  });
  if (choice.analytics) loadGoogleAnalytics();
  if (choice.marketing) loadMetaPixel();
  else revokeMetaPixel();
}

export function loadGoogleAnalytics() {
  if (typeof document === "undefined") return;
  if (document.getElementById("ga4-src")) return;
  ensureGtag();
  window.gtag?.("js", new Date());
  window.gtag?.("config", GA_ID);
  const script = document.createElement("script");
  script.id = "ga4-src";
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);
}
