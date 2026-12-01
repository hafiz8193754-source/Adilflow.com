import { WhatsAppIcon } from "@/components/icons";
import { site } from "@/lib/site";

export function WhatsAppFab() {
  return (
    <a
      href={site.whatsapp}
      target="_blank"
      rel="noreferrer"
      className="fab-launcher dark-surface fixed right-3 bottom-3 z-40 grid size-11 place-items-center rounded-full bg-whatsapp text-whatsapp-ink shadow-[0_8px_24px_rgba(0,0,0,0.35)] hover:bg-accent md:right-6 md:bottom-6 md:size-14"
      aria-label={`WhatsApp ${site.phoneDisplay}`}
    >
      <WhatsAppIcon className="size-6 md:size-7" />
    </a>
  );
}
