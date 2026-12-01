import { useEffect, useState, type ReactNode } from "react";

const CLEARANCE =
  "[data-keep-clear], main h1, main h2, main h3, main p, main li, main a, main button, footer a, footer button";

/**
 * On small screens the launchers sit in the bottom-right corner. Hide them
 * whenever a heading, link, or button would sit underneath, so they never
 * cover a title or a call to action. The open chat panel is not a launcher
 * and stays visible.
 */
export function FabGuard({ children }: { children: ReactNode }) {
  const [covered, setCovered] = useState(false);

  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 767px)");
    let frame = 0;

    const check = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        if (!mobile.matches || document.getElementById("adilflow-chat")) {
          setCovered(false);
          return;
        }
        const zone = {
          left: window.innerWidth - 76,
          right: window.innerWidth - 4,
          top: window.innerHeight - 136,
          bottom: window.innerHeight - 4,
        };
        let hit = false;
        for (const node of document.querySelectorAll(CLEARANCE)) {
          if (!(node instanceof HTMLElement)) continue;
          const rect = node.getBoundingClientRect();
          if (rect.width < 2 || rect.height < 2) continue;
          const overlaps =
            rect.left < zone.right &&
            rect.right > zone.left &&
            rect.top < zone.bottom &&
            rect.bottom > zone.top;
          if (overlaps) {
            hit = true;
            break;
          }
        }
        setCovered(hit);
      });
    };

    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    mobile.addEventListener("change", check);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
      mobile.removeEventListener("change", check);
    };
  }, []);

  return (
    <div data-fab-guard={covered ? "covered" : "clear"} className="contents">
      {children}
    </div>
  );
}
