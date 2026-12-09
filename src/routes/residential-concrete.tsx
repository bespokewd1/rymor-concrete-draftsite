import { createFileRoute } from "@tanstack/react-router";
import { Check, Hammer, House, ShieldCheck } from "lucide-react";
import { CtaSection } from "@/components/cta-section";
import { PageHero } from "@/components/page-hero";
import { ResponsiveImage } from "@/components/responsive-image";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { ServiceAreas } from "@/components/service-areas";
import { Testimonials } from "@/components/testimonials";
import { images } from "@/lib/site-data";
import { createPageHead } from "@/lib/seo";

export const Route = createFileRoute("/residential-concrete")({
  component: ResidentialPage,
  head: () => createPageHead({
    title: "Residential Concrete Contractor Edmonton | Rymor Concrete",
    description: "Quality residential concrete services in Edmonton, including driveways, garage floors, steps, sidewalks, and more. Contact Rymor Concrete.",
    path: "/residential-concrete",
    shareImage: images.patio.share,
    breadcrumbName: "Residential Concrete",
  }),
});

const residentialServices = [
  "Concrete driveways",
  "Garage floors & pads",
  "Concrete steps",
  "Sidewalks & walkways",
  "Patio & hot tub pads",
  "Stamped & decorative concrete",
];

function ResidentialPage() {
  return (
    <>
      <PageHero
        eyebrow="For Homeowners"
        title="Residential Concrete Work That Lasts."
        description="Upgrade your property with quality concrete driveways, garage floors, steps, sidewalks, and more."
        image={images.patio}
        breadcrumb="Residential Concrete"
      />
      <section className="bg-background py-20 sm:py-24 lg:py-32">
        <div className="site-container grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <Reveal>
            <SectionHeading
              eyebrow="Built around your home"
              title="Practical Concrete. Thoughtfully Finished."
              description="From everyday surfaces to outdoor living spaces, we bring careful planning and professional workmanship to residential concrete projects across the Edmonton region."
            />
          </Reveal>
          <div className="grid border-l border-t border-ink/15 sm:grid-cols-2">
            {residentialServices.map((service, index) => (
              <Reveal key={service} delay={(index % 2) * 60}>
                <div className="flex min-h-28 items-center gap-4 border-b border-r border-ink/15 p-5 sm:p-6">
                  <span className="flex size-8 shrink-0 items-center justify-center bg-orange/15"><Check className="size-4 text-orange" aria-hidden="true" /></span>
                  <h3 className="font-display text-lg font-semibold text-ink">{service}</h3>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-night py-20 text-cream sm:py-24 lg:py-32">
        <div className="site-container">
          <Reveal><SectionHeading eyebrow="Residential project work" title="Made for the Way You Live." description="A closer look at real Rymor Concrete residential work, from decorative surfaces to patio pads and sidewalk extensions." inverse /></Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-12">
            <Reveal className="lg:col-span-7"><div className="aspect-[4/3] overflow-hidden"><ResponsiveImage image={images.stamped} sizes="(max-width: 1024px) 100vw, 60vw" /></div><p className="mt-4 text-sm text-cream/60">Stamped & decorative concrete</p></Reveal>
            <Reveal delay={80} className="lg:col-span-5"><div className="aspect-[4/3] overflow-hidden"><ResponsiveImage image={images.patio} sizes="(max-width: 1024px) 100vw, 40vw" /></div><p className="mt-4 text-sm text-cream/60">Exposed aggregate patio pad</p></Reveal>
            <Reveal className="lg:col-span-5"><div className="aspect-[4/3] overflow-hidden"><ResponsiveImage image={images.hotTub} sizes="(max-width: 1024px) 100vw, 40vw" /></div><p className="mt-4 text-sm text-cream/60">Concrete hot tub pad</p></Reveal>
            <Reveal delay={80} className="lg:col-span-7"><div className="aspect-[4/3] overflow-hidden"><ResponsiveImage image={images.sidewalk} sizes="(max-width: 1024px) 100vw, 60vw" /></div><p className="mt-4 text-sm text-cream/60">Residential sidewalk extension</p></Reveal>
          </div>
        </div>
      </section>

      <section className="bg-card py-20 sm:py-24 lg:py-32">
        <div className="site-container">
          <Reveal><SectionHeading eyebrow="A better project experience" title="Why Homeowners Choose Rymor." /></Reveal>
          <div className="mt-12 grid gap-px bg-ink/15 md:grid-cols-3">
            {[
              { icon: Hammer, title: "Craftsmanship", text: "Careful attention to detail, from project preparation through the final finish." },
              { icon: ShieldCheck, title: "Reliability", text: "An organized, professional team that values clear communication and hard work." },
              { icon: House, title: "Residential focus", text: "Concrete solutions shaped around your property, your project, and how you use your space." },
            ].map((item) => (
              <article key={item.title} className="bg-card p-7 sm:p-9">
                <item.icon className="size-8 text-orange" strokeWidth={1.4} aria-hidden="true" />
                <h3 className="mt-8 font-display text-2xl font-semibold text-ink">{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-concrete-dark">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <Testimonials />
      <ServiceAreas />
      <CtaSection title="Planning a Concrete Project at Home?" image={images.patio} />
    </>
  );
}
