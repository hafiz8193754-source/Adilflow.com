type Source = { readonly src: string; readonly w: number; readonly h: number };

function avifSrc(src: string) {
  return src.replace(/\.webp$/, ".avif");
}

export function ResponsiveImage({
  sources,
  sizes,
  alt,
  className,
  priority = false,
  avif = false,
}: {
  sources: readonly Source[];
  sizes: string;
  alt: string;
  className?: string;
  priority?: boolean;
  /** Serve a sibling .avif for each .webp. Only set this when those files exist. */
  avif?: boolean;
}) {
  const last = sources[sources.length - 1];
  return (
    <picture className="contents">
      {avif ? (
        <source
          type="image/avif"
          srcSet={sources.map((item) => `${avifSrc(item.src)} ${item.w}w`).join(", ")}
          sizes={sizes}
        />
      ) : null}
      <img
        src={last.src}
        srcSet={sources.map((item) => `${item.src} ${item.w}w`).join(", ")}
        sizes={sizes}
        alt={alt}
        width={last.w}
        height={last.h}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : "auto"}
        className={className}
      />
    </picture>
  );
}
