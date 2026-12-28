import { useEffect } from "react";
import { trackEvent, trackMarketingLead } from "@/lib/analytics";

export function LeadClickTracking() {
  useEffect(() => {
    const handler = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest("a[href]");
      if (!(anchor instanceof HTMLAnchorElement)) return;
      const href = anchor.getAttribute("href") ?? "";
      if (href.includes("wa.me/") || href.startsWith("https://api.whatsapp.com/")) {
        trackEvent("whatsapp_click", { link_url: href, method: "whatsapp" });
        trackMarketingLead("whatsapp");
        return;
      }
      if (href.startsWith("mailto:")) {
        trackEvent("email_click", { link_url: href, method: "email" });
        trackMarketingLead("email");
        return;
      }
      if (href.startsWith("tel:")) {
        trackEvent("phone_click", { method: "phone" });
      }
    };
    document.addEventListener("click", handler, { capture: true });
    return () => document.removeEventListener("click", handler, { capture: true });
  }, []);
  return null;
}
