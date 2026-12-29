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
        avif
        className={cn(
          ratio,
          "w-full max-w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]",
        )}
      />
    </figure>
  );
}
