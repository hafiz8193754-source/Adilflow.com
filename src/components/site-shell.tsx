import type { ReactNode } from "react";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ChatWidget } from "@/components/chat-widget";
import { FabGuard } from "@/components/fab-guard";
import { WhatsAppFab } from "@/components/whatsapp-fab";
import { professionalServiceJson } from "@/lib/seo";

export function SiteShell({
  children,
  businessJsonLd = true,
}: {
  children: ReactNode;
  businessJsonLd?: boolean;
}) {
  return (
    <>
      {businessJsonLd ? <JsonLd data={professionalServiceJson} /> : null}
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-accent focus:px-4 focus:py-3 focus:text-ink"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="content" className="max-md:pb-32">
        {children}
      </main>
      <SiteFooter />
      <FabGuard>
        <ChatWidget />
        <WhatsAppFab />
      </FabGuard>
    </>
  );
}
