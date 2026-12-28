declare global {
  interface Window {
    fbq?: ((...args: unknown[]) => void) & {
      callMethod?: (...args: unknown[]) => void;
      queue?: unknown[];
      loaded?: boolean;
      version?: string;
      push?: (...args: unknown[]) => void;
    };
    _fbq?: Window["fbq"];
  }
}

/** Trimmed build-time pixel id. Empty means the pixel stays unloaded. */
export function metaPixelId(): string {
  const raw = import.meta.env.VITE_META_PIXEL_ID;
  return typeof raw === "string" ? raw.trim() : "";
}

let initialized = false;

function ensureFbq() {
  if (window.fbq) return;
  const fbq = function (...args: unknown[]) {
    if (fbq.callMethod) fbq.callMethod(...args);
    else fbq.queue?.push(args);
  } as NonNullable<Window["fbq"]>;
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = "2.0";
  fbq.queue = [];
  window.fbq = fbq;
  window._fbq = fbq;
}

export function loadMetaPixel() {
  if (typeof document === "undefined") return;
  const id = metaPixelId();
  if (!id) return;
  if (document.getElementById("meta-pixel-src")) {
    if (!initialized) {
      ensureFbq();
      window.fbq?.("consent", "grant");
      window.fbq?.("init", id);
      window.fbq?.("track", "PageView");
      initialized = true;
    } else {
      window.fbq?.("consent", "grant");
    }
    return;
  }
  ensureFbq();
  window.fbq?.("consent", "grant");
  window.fbq?.("init", id);
  window.fbq?.("track", "PageView");
  initialized = true;
  const script = document.createElement("script");
  script.id = "meta-pixel-src";
  script.async = true;
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(script);
}

export function revokeMetaPixel() {
  if (typeof window === "undefined") return;
  if (!metaPixelId()) return;
  window.fbq?.("consent", "revoke");
}

export function trackMeta(event: string) {
  if (typeof window === "undefined") return;
  if (!metaPixelId()) return;
  window.fbq?.("track", event);
}
