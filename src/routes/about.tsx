import { createFileRoute } from "@tanstack/react-router";
import { Building2, Hammer, HeartHandshake, House, ShieldCheck } from "lucide-react";
import { CtaSection } from "@/components/cta-section";
import { PageHero } from "@/components/page-hero";
import { ResponsiveImage } from "@/components/responsive-image";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { images } from "@/lib/site-data";
import { createPageHead } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => createPageHead({
    title: "About Rymor Concrete | Experienced Edmonton Concrete Contractor",
    description: "Learn about Rymor Concrete Co., established in 2024 and backed by over 20 years of concrete industry experience.",
    path: "/about",
    shareImage: images.hotTub.share,
    breadcrumbName: "About",
  }),
});

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Rymor Concrete Co."
        title="Experience, Integrity & Quality in Every Pour."
        description="An Edmonton-region concrete contractor built on hands-on experience, honest communication, and pride in a job well done."
        image={images.hotTub}
        breadcrumb="About"
      />
      <section className="bg-background py-20 sm:py-24 lg:py-32">
        <div className="site-container grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <SectionHeading eyebrow="Our story" title="A New Company. Decades of Hands-On Experience." />
            <div className="mt-7 space-y-5 text-base leading-7 text-concrete-dark">
              <p>Established in 2024, Rymor Concrete Co. was built on more than 20 years of industry experience and a passion for creating solid, long-lasting concrete work.</p>
              <p>We enjoy helping homeowners improve their properties while supporting commercial projects that contribute to the growth of our local communities.</p>
              <p>Our work is guided by three core principles: quality, safety, and reliability. We believe every project deserves careful attention, honest communication, and professional workmanship.</p>
            </div>
          </Reveal>
          <Reveal delay={90} className="relative">
            <div className="aspect-[4/5] max-h-[680px] overflow-hidden bg-night"><ResponsiveImage image={images.hotTub} sizes="(max-width: 1024px) 100vw, 50vw" /></div>
            <div className="absolute bottom-0 left-0 border-t-4 border-orange bg-card p-6 sm:p-8">
              <p className="font-display text-4xl font-semibold tracking-tight text-ink">2024</p>
              <p className="mt-1 text-xs uppercase tracking-[0.14em] text-concrete">Company established</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-night py-20 text-cream sm:py-24 lg:py-32">
        <div className="site-container">
          <Reveal><SectionHeading eyebrow="What guides our work" title="The Values Behind Every Project." description="We believe the way a project is handled matters just as much as the finished concrete." inverse /></Reveal>
          <div className="mt-14 grid border-l border-t border-cream/15 md:grid-cols-3">
            {[
              { icon: Hammer, title: "Craftsmanship", text: "We take pride in the details, delivering carefully executed concrete work with a focus on precision and lasting results." },
              { icon: HeartHandshake, title: "Reliability", text: "We understand the importance of showing up, staying organized, and completing projects with professionalism." },
              { icon: ShieldCheck, title: "Quality & Safety", text: "We prioritize proper preparation, professional workmanship, and a safety-minded approach to every project." },
            ].map((value, index) => (
              <Reveal key={value.title} delay={index * 75}>
                <article className="h-full min-h-72 border-b border-r border-cream/15 p-7 sm:p-9"><value.icon className="size-8 text-orange" strokeWidth={1.4} aria-hidden="true" /><h3 className="mt-12 font-display text-2xl font-semibold">{value.title}</h3><p className="mt-4 text-sm leading-7 text-cream/60">{value.text}</p></article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-card py-20 sm:py-24 lg:py-32">
        <div className="site-container">
          <Reveal><SectionHeading eyebrow="One team, two focuses" title="Concrete for Homes & Local Growth." /></Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <Reveal><article className="border-t-4 border-orange bg-background p-7 sm:p-10"><House className="size-9 text-orange" strokeWidth={1.4} aria-hidden="true" /><h3 className="mt-8 font-display text-3xl font-semibold text-ink">Residential Concrete</h3><p className="mt-4 text-base leading-7 text-concrete-dark">Helping homeowners create functional, attractive properties with concrete driveways, garage floors, steps, sidewalks, patio pads, and more.</p></article></Reveal>
            <Reveal delay={80}><article className="border-t-4 border-orange bg-background p-7 sm:p-10"><Building2 className="size-9 text-orange" strokeWidth={1.4} aria-hidden="true" /><h3 className="mt-8 font-display text-3xl font-semibold text-ink">Commercial Concrete</h3><p className="mt-4 text-base leading-7 text-concrete-dark">Supporting commercial projects with concrete slabs, sidewalks, curbs, ramps, removal, and basework throughout the Edmonton region.</p></article></Reveal>
          </div>
        </div>
      </section>
      <CtaSection title="Let’s Talk About What You’re Planning." image={images.stamped} />
    </>
  );
}
