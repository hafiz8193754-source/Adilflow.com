import { ResponsiveImage } from "@/components/responsive-image";
import { stockPhotos, type StockId } from "@/lib/stock-photos";
import { cn } from "@/lib/utils";

export function EditorialPhoto({
  id,
  sizes,
  priority = false,
  className,
  ratio = "aspect-[3/2]",
}: {
  id: StockId;
  sizes: string;
  priority?: boolean;
  className?: string;
  ratio?: string;
}) {
  const photo = stockPhotos[id];
  return (
    <figure
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-ink-line bg-ink",
        className,
      )}
    >
      <ResponsiveImage
        sources={photo.sources}
        sizes={sizes}
        alt={photo.alt}
        priority={priority}
        className={cn(
          ratio,
          "w-full max-w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]",
        )}
      />
      <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink via-ink/55 to-transparent px-3 pt-8 pb-2 text-xs leading-snug text-on-ink">
        Stock photo · {photo.photographer} / Pexels
      </figcaption>
    </figure>
  );
}
