import { Link } from "@tanstack/react-router";
import { Logo } from "@/components/logo";
import { openCookieSettings } from "@/lib/consent";
import { homeSectionLinks, site, socials } from "@/lib/site";
import { serviceCatalog } from "@/lib/seo";

const explore = [
  { to: "/portfolio" as const, label: "Work" },
  { to: "/case-studies" as const, label: "Case studies" },
  { to: "/services" as const, label: "Services" },
  { to: "/about" as const, label: "About" },
  { to: "/pricing" as const, label: "Pricing" },
  { to: "/blog" as const, label: "Blog" },
  { to: "/contact" as const, label: "Contact" },
];

export function SiteFooter() {
  return (
    <footer className="dark-surface border-t border-ink-line bg-ink text-on-ink">
      <div className="site-wrap grid gap-10 py-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <Logo className="h-10" />
          <p className="mt-3 max-w-sm text-base text-on-ink-muted">
            Any digital workflow, automated with AI agents — websites, ads, social, and video. One
            accountable partner.
          </p>
          <address className="mt-5 text-sm not-italic text-on-ink">
            <a href={`tel:${site.phoneTel}`} className="hover:text-gold">
              {site.phoneDisplay}
            </a>{" "}
            ·{" "}
            <a href={`mailto:${site.email}`} className="hover:text-gold">
              {site.email}
            </a>
          </address>
          <p className="mt-2 text-sm text-on-ink-muted">Remote · {site.remote}</p>
          <ul className="mt-3 flex flex-wrap gap-x-4 text-sm">
            {[
              ["Facebook", socials.facebook],
              ["Instagram", socials.instagram],
              ["TikTok", socials.tiktok],
              ["X", socials.x],
              ["LinkedIn", socials.linkedinPerson],
            ].map(([label, href]) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer me"
                  className="inline-flex min-h-11 items-center text-on-ink-muted hover:text-gold"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="text-sm tracking-widest text-on-ink-muted uppercase">Explore</p>
          <ul className="mt-3">
            {explore.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="inline-flex min-h-11 items-center text-base text-on-ink hover:text-gold"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            {homeSectionLinks.map((item) => (
              <li key={item.hash}>
                <Link
                  to="/"
                  hash={item.hash}
                  className="inline-flex min-h-11 items-center text-base text-on-ink hover:text-gold"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                to="/services/ai-chatbot-development"
                className="inline-flex min-h-11 items-center text-base text-on-ink hover:text-gold"
              >
                Chatbots
              </Link>
            </li>
            <li>
              <Link
                to="/recommended-tools"
                className="inline-flex min-h-11 items-center text-base text-on-ink hover:text-gold"
              >
                Recommended tools
              </Link>
            </li>
          </ul>
        </div>
        <div className="md:col-span-4">
          <p className="text-sm tracking-widest text-on-ink-muted uppercase">Services</p>
          <ul className="mt-3 mb-8">
            {serviceCatalog.map((item) => (
              <li key={item.path}>
                <a
                  href={item.path}
                  className="inline-flex min-h-11 items-center text-base text-on-ink hover:text-gold"
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
          <p className="text-sm tracking-widest text-on-ink-muted uppercase">Markets</p>
          <ul className="mt-3 mb-8">
            {[
              ["USA", "/us/ai-automation-agency"],
              ["UK & Europe", "/uk-europe/ai-automation-agency"],
              ["Dubai & UAE", "/dubai/ai-automation-agency"],
              ["Web development UK & Europe", "/uk-europe/web-development"],
              ["Web development Dubai & UAE", "/dubai/web-development"],
            ].map(([label, href]) => (
              <li key={href}>
                <a
                  href={href}
                  className="inline-flex min-h-11 items-center text-base text-on-ink hover:text-gold"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <p className="text-sm tracking-widest text-on-ink-muted uppercase">Contact</p>
          <ul className="mt-3">
            <li>
              <a
                href={site.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center text-base text-on-ink hover:text-gold"
              >
                WhatsApp {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${site.email}`}
                className="inline-flex min-h-11 items-center text-base text-on-ink hover:text-gold"
              >
                {site.email}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="site-wrap flex flex-wrap items-center justify-between gap-3 border-t border-ink-line py-5 pr-24 pb-28 text-sm text-on-ink-muted md:pb-8">
        <p>© {new Date().getFullYear()} Adilflow. All rights reserved.</p>
        <nav aria-label="Legal" className="flex flex-wrap gap-x-5">
          <Link to="/privacy" className="inline-flex min-h-11 items-center hover:text-gold">
            Privacy Policy
          </Link>
          <Link to="/terms" className="inline-flex min-h-11 items-center hover:text-gold">
            Terms of Service
          </Link>
          <button
            type="button"
            className="inline-flex min-h-11 items-center hover:text-gold"
            onClick={() => openCookieSettings()}
          >
            Cookie settings
          </button>
        </nav>
      </div>
    </footer>
  );
}
