import type { SiteImage } from "@/lib/site-data";
import { cn } from "@/lib/utils";

type ResponsiveImageProps = {
  image: SiteImage;
  className?: string;
  sizes?: string;
  eager?: boolean;
};

export function ResponsiveImage({
  image,
  className,
  sizes = "(max-width: 768px) 100vw, 50vw",
  eager = false,
}: ResponsiveImageProps) {
  return (
    <img
      src={image.small}
      srcSet={`${image.small} 800w, ${image.large} ${image.largeWidth}w`}
      sizes={sizes}
      width={image.width}
      height={image.height}
      alt={image.alt}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      decoding="async"
      className={cn("h-full w-full object-cover", className)}
    />
  );
}
