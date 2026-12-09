import { MapPin } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { serviceAreas } from "@/lib/site-data";

export function ServiceAreas() {
  return (
    <section className="bg-sand py-20 sm:py-24 lg:py-32">
      <div className="site-container grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <Reveal>
          <SectionHeading
            eyebrow="Where we work"
            title="Proudly Serving Edmonton & Surrounding Communities."
            description="Rymor Concrete provides residential and commercial concrete services throughout Edmonton and nearby communities."
          />
        </Reveal>
        <div className="grid grid-cols-1 border-l border-t border-ink/15 sm:grid-cols-2">
          {serviceAreas.map((area, index) => (
            <Reveal key={area} delay={index * 45}>
              <div className="group flex min-h-28 items-center justify-between border-b border-r border-ink/15 px-5 transition-colors hover:bg-card sm:px-6">
                <div className="flex items-center gap-3">
                  <MapPin className="size-5 text-orange" aria-hidden="true" />
                  <span className="font-display text-lg font-semibold text-ink">{area}</span>
                </div>
                <span className="text-xs font-medium text-concrete">0{index + 1}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
