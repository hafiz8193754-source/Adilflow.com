import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { nav } from "@/lib/site";
import { cn } from "@/lib/utils";

function isNavActive(pathname: string, to: (typeof nav)[number]["to"]) {
  const path = pathname.length > 1 && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
  if (to === "/services") return path === "/services" || path.startsWith("/services/");
  if (to === "/blog") return path === "/blog" || path.startsWith("/blog/");
  if (to === "/portfolio") return path === "/portfolio" || path.startsWith("/case-studies");
  return path === to;
}

export function SiteHeader() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const root = document.documentElement;
    const previousBody = document.body.style.overflow;
    const previousRoot = root.style.overflow;
    if (open) {
      document.body.style.overflow = "hidden";
      root.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = previousBody;
      root.style.overflow = previousRoot;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className="dark-surface sticky top-0 z-50 border-b border-ink-line bg-ink/95 text-on-ink backdrop-blur-md">
        <div className="site-wrap flex h-16 items-center justify-between gap-3">
          <Logo className="lg:h-[22px] xl:h-8" />

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {nav.map((item) => {
              const active = isNavActive(pathname, item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "inline-flex min-h-11 items-center px-2.5 text-sm text-on-ink-muted hover:text-on-ink",
                    active &&
                      "text-on-ink underline decoration-accent decoration-2 underline-offset-[10px]",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center lg:flex">
            <Button asChild variant="lime">
              <Link to="/contact">Get a quote</Link>
            </Button>
          </div>

          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full border border-ink-line text-on-ink lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </header>

      {open ? (
        <div
          id="mobile-nav"
          className="dark-surface fixed inset-x-0 top-16 bottom-0 z-50 overflow-x-hidden overflow-y-auto bg-ink px-5 pb-10 lg:hidden"
        >
          <nav className="flex flex-col" aria-label="Mobile">
            {nav.map((item) => {
              const active = isNavActive(pathname, item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "inline-flex min-h-11 items-center border-b border-ink-line text-base text-on-ink",
                    active && "text-accent",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-6">
            <Button asChild variant="lime" className="w-full">
              <Link to="/contact">Get a quote</Link>
            </Button>
          </div>
        </div>
      ) : null}
    </>
  );
}
