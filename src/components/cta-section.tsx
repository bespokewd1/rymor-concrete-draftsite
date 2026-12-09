import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Phone } from "lucide-react";
import { ResponsiveImage } from "@/components/responsive-image";
import { Reveal } from "@/components/reveal";
import { business, images, type SiteImage } from "@/lib/site-data";

export function CtaSection({
  title = "Ready to Get Your Concrete Project Started?",
  description = "Whether you're planning a new driveway, concrete slab, or commercial project, Rymor Concrete is ready to help.",
  image = images.stamped,
}: {
  title?: string;
  description?: string;
  image?: SiteImage;
}) {
  return (
    <section className="relative overflow-hidden bg-night py-24 text-cream sm:py-28 lg:py-36">
      <div className="absolute inset-0">
        <ResponsiveImage image={image} sizes="100vw" className="object-center" />
        <div className="absolute inset-0 bg-night/85" />
      </div>
      <div className="site-container relative">
        <Reveal className="grid items-end gap-10 lg:grid-cols-[1fr_auto]">
          <div className="max-w-4xl">
            <p className="eyebrow mb-5 text-orange">Let’s build something solid</p>
            <h2 className="text-balance font-display text-4xl font-semibold leading-[1.06] tracking-[-0.04em] sm:text-5xl lg:text-6xl">
              {title}
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-7 text-cream/65 sm:text-lg">{description}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <Link to="/contact" className="button-primary">
              Request a Quote <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
            <a href={business.phoneHref} className="button-outline-light">
              <Phone className="size-4" aria-hidden="true" /> Call {business.phoneDisplay}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
