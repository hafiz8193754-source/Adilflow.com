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
        className={
          cinematic
            ? "absolute inset-0 h-full w-full object-cover object-center"
            : "absolute inset-0 h-full w-full object-cover object-[center_58%]"
        }
      />
      {cinematic ? (
        <>
          <div className="absolute inset-0 bg-ink/72 md:hidden" aria-hidden="true" />
          <div
            className="absolute inset-0 hidden md:block"
            style={{
              background:
                "radial-gradient(ellipse 90% 120% at 18% 42%, rgba(7,11,20,0.9) 0%, rgba(7,11,20,0.72) 42%, rgba(7,11,20,0.46) 100%)",
            }}
            aria-hidden="true"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(7,11,20,0.55) 0%, rgba(7,11,20,0.12) 32%, rgba(7,11,20,0.28) 68%, rgba(7,11,20,0.78) 100%)",
            }}
            aria-hidden="true"
          />
        </>
      ) : (
        <>
          {/* Mobile stays dark enough for full-width text. Desktop keeps the left column on ink and lets the photo show on the right. */}
          <div className="absolute inset-0 bg-ink/60 md:hidden" aria-hidden="true" />
          <div
            className="absolute inset-0 hidden md:block"
            style={{
              background:
                "linear-gradient(90deg, #070b14 0%, rgba(7,11,20,0.94) 42%, rgba(7,11,20,0.78) 58%, rgba(7,11,20,0.38) 78%, rgba(7,11,20,0.22) 100%)",
            }}
            aria-hidden="true"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(7,11,20,0.45) 0%, transparent 18%, transparent 62%, rgba(7,11,20,0.94) 100%)",
            }}
            aria-hidden="true"
          />
        </>
      )}
      {grain ? <div className="hero-grain absolute inset-0" aria-hidden="true" /> : null}
      <div className="relative">{children}</div>
      <p className="relative site-wrap mt-2 pb-2 text-right text-[11px] leading-snug text-on-ink">
        Stock photo · {image.photographer} / Pexels
      </p>
    </section>
  );
}
