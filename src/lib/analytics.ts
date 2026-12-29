import { readConsent } from "@/lib/consent";

export function trackEvent(name: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  if (!readConsent()?.analytics) return;
  window.gtag?.("event", name, { ...params, page_path: window.location.pathname });
}
