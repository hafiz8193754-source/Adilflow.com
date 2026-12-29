import type { ReactNode } from "react";
import { ResponsiveImage } from "@/components/responsive-image";
import { stockPhotos, type StockId } from "@/lib/stock-photos";

export function PageHero({
  photo,
  priority = false,
  grain = false,
  cinematic = false,
  children,
}: {
  photo: StockId;
  priority?: boolean;
  grain?: boolean;
  cinematic?: boolean;
  children: ReactNode;
}) {
  const image = stockPhotos[photo];
  return (
    <section className="dark-surface relative isolate overflow-hidden bg-ink text-on-ink">
      <ResponsiveImage
        sources={image.sources}
        sizes="100vw"
        alt=""
        priority={priority}
        avif
        className={
          cinematic
            ? "absolute inset-0 h-full w-full object-cover object-center"
            : "absolute inset-0 h-full w-full object-cover object-[center_38%]"
        }
      />
      {cinematic ? (
        <>
          <div className="absolute inset-0 bg-ink/55 md:hidden" aria-hidden="true" />
          <div
            className="absolute inset-0 hidden md:block"
            style={{
              background:
                "radial-gradient(ellipse 78% 120% at 12% 42%, rgba(7,11,20,0.9) 0%, rgba(7,11,20,0.72) 32%, rgba(7,11,20,0.34) 58%, rgba(7,11,20,0.08) 100%)",
            }}
            aria-hidden="true"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(7,11,20,0.28) 0%, rgba(7,11,20,0.04) 30%, rgba(7,11,20,0.06) 72%, rgba(7,11,20,0.32) 100%)",
            }}
            aria-hidden="true"
          />
        </>
      ) : (
        <>
          {/* Mobile stays dark enough for full-width text. Desktop keeps the left column on ink and lets the photo show on the right. */}
          <div className="absolute inset-0 bg-ink/50 md:hidden" aria-hidden="true" />
          <div
            className="absolute inset-0 hidden md:block"
            style={{
              background:
                "linear-gradient(90deg, #070b14 0%, rgba(7,11,20,0.92) 34%, rgba(7,11,20,0.7) 52%, rgba(7,11,20,0.36) 70%, rgba(7,11,20,0.12) 100%)",
            }}
            aria-hidden="true"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(7,11,20,0.22) 0%, transparent 14%, transparent 80%, rgba(7,11,20,0.4) 100%)",
            }}
            aria-hidden="true"
          />
        </>
      )}
      {grain ? <div className="hero-grain absolute inset-0" aria-hidden="true" /> : null}
      <div className="relative">{children}</div>
    </section>
  );
}
