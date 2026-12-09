import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Facebook, Quote } from "lucide-react";
import { business, reviews } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (emblaApi) setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <section className="overflow-hidden bg-sand py-20 sm:py-24 lg:py-32" aria-labelledby="reviews-heading">
      <div className="site-container">
        <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:items-start lg:gap-16">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-8 bg-orange" aria-hidden="true" />
              <p className="eyebrow text-orange">What our clients say</p>
            </div>
            <h2 id="reviews-heading" className="text-balance font-display text-4xl font-semibold leading-[1.08] tracking-[-0.035em] text-ink sm:text-5xl">
              Built on Trust. Backed by Happy Customers.
            </h2>
            <p className="mt-6 max-w-md text-base leading-7 text-concrete-dark">
              We take pride in delivering quality concrete work and a professional experience from start to finish.
            </p>
            <a
              href={business.facebook}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-2 border-b border-ink pb-2 text-sm font-semibold text-ink transition-colors hover:border-orange hover:text-orange"
            >
              <Facebook className="size-4" aria-hidden="true" />
              Read More on Facebook
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>

          <div className="min-w-0">
            <div className="overflow-hidden" ref={emblaRef} aria-roledescription="carousel" aria-label="Customer reviews">
              <div className="flex touch-pan-y">
                {reviews.map((review, index) => (
                  <figure
                    key={review.name}
                    className="relative min-w-0 flex-[0_0_100%] border-t-4 border-orange bg-card px-6 py-8 sm:px-10 sm:py-10"
                    aria-roledescription="slide"
                    aria-label={`${index + 1} of ${reviews.length}`}
                  >
                    <Quote className="absolute right-7 top-7 size-16 text-orange/15 sm:size-20" aria-hidden="true" fill="currentColor" />
                    <blockquote className="relative text-base leading-8 text-ink sm:text-lg">
                      “{review.text}”
                    </blockquote>
                    <figcaption className="relative mt-8 flex items-center gap-4 border-t border-ink/10 pt-6">
                      <span className="flex size-11 items-center justify-center bg-night font-display text-lg font-semibold text-cream" aria-hidden="true">
                        {review.name.charAt(0)}
                      </span>
                      <div>
                        <p className="font-display text-sm font-bold text-ink">{review.name}</p>
                        <p className="mt-1 flex items-center gap-1.5 text-xs text-concrete">
                          <Facebook className="size-3.5" aria-hidden="true" /> Facebook customer review
                        </p>
                      </div>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between">
              <div className="flex gap-2" aria-label="Choose a review">
                {reviews.map((review, index) => (
                  <button
                    key={review.name}
                    type="button"
                    className={cn("h-1.5 transition-all", selectedIndex === index ? "w-9 bg-orange" : "w-4 bg-ink/20")}
                    onClick={() => emblaApi?.scrollTo(index)}
                    aria-label={`Show review ${index + 1}`}
                    aria-current={selectedIndex === index ? "true" : undefined}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <button type="button" className="carousel-arrow" onClick={() => emblaApi?.scrollPrev()} aria-label="Previous review">
                  <ArrowLeft className="size-5" aria-hidden="true" />
                </button>
                <button type="button" className="carousel-arrow" onClick={() => emblaApi?.scrollNext()} aria-label="Next review">
                  <ArrowRight className="size-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
