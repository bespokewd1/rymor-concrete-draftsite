import { createFileRoute } from "@tanstack/react-router";
import { Building2, Check, Layers3, ShieldCheck } from "lucide-react";
import { CtaSection } from "@/components/cta-section";
import { PageHero } from "@/components/page-hero";
import { ResponsiveImage } from "@/components/responsive-image";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { ServiceAreas } from "@/components/service-areas";
import { images } from "@/lib/site-data";
import { createPageHead } from "@/lib/seo";

export const Route = createFileRoute("/commercial-concrete")({
  component: CommercialPage,
  head: () => createPageHead({
    title: "Commercial Concrete Contractor Edmonton AB | Rymor",
    description: "Rymor Concrete provides commercial concrete slabs and concrete services in Edmonton and surrounding Alberta communities.",
    path: "/commercial-concrete",
    shareImage: images.commercial.share,
    breadcrumbName: "Commercial Concrete",
  }),
});

const commercialServices = [
  { title: "Commercial concrete slabs", text: "Dependable slab solutions approached with attention to preparation, finishing, and your project requirements." },
  { title: "Sidewalks & curbs", text: "Concrete sidewalks and curbs for commercial properties, built for practical everyday use." },
  { title: "Concrete ramps", text: "Professionally finished ramp installations as part of your commercial concrete project." },
  { title: "Concrete removal", text: "Removal services to help prepare your site for replacement or new concrete work." },
  { title: "Basework", text: "Site-specific base preparation to support the next stage of your concrete project." },
];

function CommercialPage() {
  return (
    <>
      <PageHero
        eyebrow="Commercial Concrete Contractor"
        title="Reliable Concrete Solutions for Commercial Projects."
        description="Rymor Concrete provides dependable commercial concrete services with a commitment to quality, safety, and professional workmanship."
        image={images.commercial}
        breadcrumb="Commercial Concrete"
      />
      <section className="bg-background py-20 sm:py-24 lg:py-32">
        <div className="site-container">
          <Reveal className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <SectionHeading eyebrow="Built for your project" title="A Professional Approach from Start to Finish." />
            <div className="self-end">
              <p className="max-w-2xl text-base leading-7 text-concrete-dark">We work with commercial customers throughout Edmonton and surrounding communities, bringing over 20 years of industry experience to every concrete installation.</p>
              <p className="mt-4 max-w-2xl text-base leading-7 text-concrete-dark">Our focus stays on clear communication, organized work, and the quality of the finished project.</p>
            </div>
          </Reveal>
          <div className="mt-14 grid border-l border-t border-ink/15 md:grid-cols-2 lg:grid-cols-3">
            {commercialServices.map((service, index) => (
              <Reveal key={service.title} delay={(index % 3) * 60}>
                <article className="h-full min-h-64 border-b border-r border-ink/15 p-7 sm:p-8">
                  <div className="flex items-center justify-between">
                    <span className="flex size-9 items-center justify-center bg-orange/15"><Check className="size-4 text-orange" aria-hidden="true" /></span>
                    <span className="font-display text-xs font-bold text-concrete">0{index + 1}</span>
                  </div>
                  <h2 className="mt-9 font-display text-2xl font-semibold tracking-tight text-ink">{service.title}</h2>
                  <p className="mt-4 text-sm leading-6 text-concrete-dark">{service.text}</p>
                </article>
              </Reveal>
            ))}
            <Reveal delay={120}>
              <div className="flex min-h-64 flex-col justify-between border-b border-r border-ink/15 bg-night p-7 text-cream sm:p-8">
                <Building2 className="size-9 text-orange" strokeWidth={1.4} aria-hidden="true" />
                <div><p className="font-display text-2xl font-semibold">Have a different scope?</p><p className="mt-3 text-sm leading-6 text-cream/60">Tell us what your project needs and let’s start the conversation.</p></div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-night py-20 text-cream sm:py-24 lg:py-32">
        <div className="site-container grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal><div className="aspect-[4/5] max-h-[700px] overflow-hidden"><ResponsiveImage image={images.commercial} sizes="(max-width: 1024px) 100vw, 50vw" /></div></Reveal>
          <Reveal delay={80}>
            <SectionHeading eyebrow="The Rymor standard" title="Quality, Safety & Reliability on Every Job." description="Commercial work calls for a team that takes the details seriously. Our approach is grounded in professional workmanship and doing things the right way." inverse />
            <div className="mt-9 space-y-6">
              {[{ icon: Layers3, title: "Preparation matters", text: "We pay attention to the work beneath and around the finished concrete." }, { icon: ShieldCheck, title: "Professional workmanship", text: "A reliable team focused on quality, safety, and an organized project experience." }].map((item) => (
                <div key={item.title} className="flex gap-4 border-t border-cream/15 pt-6"><item.icon className="mt-1 size-6 shrink-0 text-orange" aria-hidden="true" /><div><h3 className="font-display text-lg font-semibold">{item.title}</h3><p className="mt-2 text-sm leading-6 text-cream/60">{item.text}</p></div></div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
      <ServiceAreas />
      <CtaSection title="Discuss Your Commercial Project" description="Tell us about your commercial concrete needs in Edmonton or a surrounding community. Rymor Concrete is ready to help." image={images.commercial} />
    </>
  );
}
