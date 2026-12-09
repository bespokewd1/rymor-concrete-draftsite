import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import type { SiteImage } from "@/lib/site-data";
import { ResponsiveImage } from "@/components/responsive-image";

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  breadcrumb,
}: {
  eyebrow: string;
  title: string;
  description: string;
  image: SiteImage;
  breadcrumb: string;
}) {
  return (
    <section className="relative flex items-end overflow-hidden bg-night pb-16 pt-32 text-cream sm:pb-20 lg:min-h-[620px] lg:items-center lg:pb-20 lg:pt-44">
      <div className="absolute inset-0">
        <ResponsiveImage image={image} eager sizes="100vw" className="object-center" />
        <div className="hero-overlay absolute inset-0" />
      </div>
      <div className="site-container relative">
        <nav className="mb-8 flex items-center gap-2 text-xs font-medium text-cream/60" aria-label="Breadcrumb">
          <Link to="/" className="transition-colors hover:text-orange">Home</Link>
          <ChevronRight className="size-3" aria-hidden="true" />
          <span className="text-cream">{breadcrumb}</span>
        </nav>
        <div className="max-w-5xl">
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-10 bg-orange" aria-hidden="true" />
            <p className="eyebrow text-orange">{eyebrow}</p>
          </div>
          <h1 className="text-balance font-display text-5xl font-semibold leading-[1.02] tracking-[-0.045em] sm:text-6xl lg:text-[82px]">
            {title}
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-7 text-cream/75 sm:text-lg">
            {description}
          </p>
        </div>
      </div>
      <div className="absolute bottom-0 right-0 hidden h-1 w-[28%] bg-orange lg:block" aria-hidden="true" />
    </section>
  );
}
