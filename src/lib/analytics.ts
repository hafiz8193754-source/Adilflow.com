import { readConsent } from "@/lib/consent";
import { trackMeta } from "@/lib/meta-pixel";

export function trackEvent(name: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  if (!readConsent()?.analytics) return;
  window.gtag?.("event", name, { ...params, page_path: window.location.pathname });
}

export function trackMarketingLead(kind: "whatsapp" | "email" | "form") {
  if (typeof window === "undefined") return;
  if (!readConsent()?.marketing) return;
  trackMeta(kind === "form" ? "Lead" : "Contact");
}
