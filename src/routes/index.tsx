import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, ArrowUpRight, Award, Building2, Hammer, House, Layers3, Phone, ShieldCheck } from "lucide-react";
import { CtaSection } from "@/components/cta-section";
import { ProjectGallery } from "@/components/project-gallery";
import { ResponsiveImage } from "@/components/responsive-image";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { ServiceAreas } from "@/components/service-areas";
import { Testimonials } from "@/components/testimonials";
import { business, images } from "@/lib/site-data";
import { createPageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => createPageHead({
    title: "Concrete Contractor Edmonton AB | Rymor Concrete Co.",
    description: "Looking for a reliable concrete contractor in Edmonton? Rymor Concrete provides residential and commercial concrete services across Edmonton and surrounding areas.",
    path: "/",
    shareImage: images.stamped.share,
  }),
});

const trustItems = [
  { icon: Award, title: "20+ Years", text: "Industry experience" },
  { icon: Building2, title: "Residential & Commercial", text: "Concrete expertise" },
  { icon: Hammer, title: "Quality", text: "Craftsmanship" },
  { icon: ShieldCheck, title: "Reliable", text: "Professional service" },
];

const services = [
  {
    number: "01",
    title: "Driveways, Garages & Steps",
    description: "Durable, professionally finished concrete driveways, garage floors, and steps designed to improve functionality and enhance your property.",
    image: images.stamped,
    to: "/residential-concrete",
  },
  {
    number: "02",
    title: "Sidewalks, Curbs & Ramps",
    description: "Quality concrete installations for walkways, curbs, ramps, and other surfaces built for everyday use.",
    image: images.sidewalk,
    to: "/services",
  },
  {
    number: "03",
    title: "Commercial Concrete Slabs",
    description: "Reliable concrete slab solutions for commercial projects, built with attention to preparation, quality, and long-term durability.",
    image: images.commercial,
    to: "/commercial-concrete",
  },
  {
    number: "04",
    title: "Concrete Removal & Basework",
    description: "Professional concrete removal and base preparation to help create a solid foundation for your next project.",
    image: images.commercial,
    to: "/services",
  },
] as const;

function HomePage() {
  return (
    <>
      <section className="relative flex items-end overflow-hidden bg-night pb-20 pt-36 text-cream sm:pb-24 lg:min-h-[820px] lg:items-center lg:pb-20 lg:pt-44">
        <div className="absolute inset-0">
          <ResponsiveImage image={images.stamped} eager sizes="100vw" className="object-[60%_center]" />
          <div className="hero-overlay absolute inset-0" />
        </div>
        <div className="site-container relative">
          <div className="max-w-5xl">
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-10 bg-orange" aria-hidden="true" />
              <p className="eyebrow text-orange">Edmonton’s Residential & Commercial Concrete Contractor</p>
            </div>
            <h1 className="text-balance font-display text-[54px] font-semibold leading-[0.98] tracking-[-0.055em] sm:text-7xl lg:text-[96px]">
              Concrete Work<br />Built to <span className="text-orange">Last.</span>
            </h1>
            <p className="mt-7 max-w-2xl font-display text-lg font-medium leading-7 text-cream sm:text-xl">
              Quality Residential & Commercial Concrete in Edmonton and Surrounding Areas.
            </p>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-cream/65 sm:text-base">
              From driveways and garages to commercial slabs and concrete installations, Rymor Concrete delivers dependable workmanship backed by over 20 years of industry experience.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link to="/contact" className="button-primary">
                Request a Quote <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
              <a href={business.phoneHref} className="button-outline-light">
                <Phone className="size-4" aria-hidden="true" /> Call {business.phoneDisplay}
              </a>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-cream/60">
              <span>Established in 2024</span>
              <span className="h-3 w-px bg-orange" aria-hidden="true" />
              <span>20+ Years of Industry Experience</span>
            </div>
          </div>
        </div>
        <div className="absolute bottom-8 right-8 hidden items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-cream/50 xl:flex">
          Explore our work <ArrowDown className="size-4 text-orange" aria-hidden="true" />
        </div>
      </section>

      <section className="border-b border-ink/10 bg-background" aria-label="Why homeowners and businesses choose Rymor">
        <div className="site-container grid grid-cols-2 lg:grid-cols-4">
          {trustItems.map((item, index) => (
            <div key={item.title} className={`flex min-h-32 items-center gap-4 py-6 sm:px-6 ${index !== 0 ? "sm:border-l sm:border-ink/10" : ""} ${index % 2 !== 0 ? "border-l border-ink/10 pl-5" : ""}`}>
              <item.icon className="size-6 shrink-0 text-orange" strokeWidth={1.5} aria-hidden="true" />
              <div>
                <p className="font-display text-sm font-bold text-ink sm:text-base">{item.title}</p>
                <p className="mt-1 text-xs text-concrete">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Testimonials />

      <section className="bg-background py-20 sm:py-24 lg:py-32">
        <div className="site-container">
          <Reveal className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="What we do"
              title="Concrete Solutions for Every Project."
              description="Whether you're upgrading your home or developing a commercial property, we provide dependable concrete services built around quality, precision, and long-term performance."
            />
            <Link to="/services" className="inline-flex shrink-0 items-center gap-2 border-b border-ink pb-2 text-sm font-semibold text-ink hover:border-orange hover:text-orange">
              Explore all services <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </Reveal>
          <div className="mt-14 grid gap-x-6 gap-y-12 md:grid-cols-2">
            {services.map((service, index) => (
              <Reveal key={service.title} delay={(index % 2) * 90}>
                <article className="group">
                  <Link to={service.to} className="block">
                    <div className="relative aspect-[16/10] overflow-hidden bg-night">
                      <ResponsiveImage image={service.image} className="transition-transform duration-700 group-hover:scale-[1.035]" />
                      <span className="absolute left-0 top-0 bg-night px-4 py-3 font-display text-xs font-bold tracking-widest text-orange">{service.number}</span>
                    </div>
                    <div className="border-b border-ink/15 py-6">
                      <h3 className="font-display text-2xl font-semibold tracking-tight text-ink transition-colors group-hover:text-orange sm:text-3xl">{service.title}</h3>
                      <p className="mt-3 max-w-xl text-sm leading-6 text-concrete-dark">{service.description}</p>
                      <span className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-ink">
                        Learn More <ArrowUpRight className="size-4 text-orange" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-night py-20 text-cream sm:py-24 lg:py-32">
        <div className="site-container">
          <Reveal className="mb-12 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Our work"
              title="Quality You Can See."
              description="Explore examples of the concrete work and projects that reflect our commitment to craftsmanship and quality."
              inverse
            />
            <Link to="/projects" className="button-outline-light shrink-0">
              View Our Projects <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </Reveal>
          <ProjectGallery preview />
        </div>
      </section>

      <section className="bg-background py-20 sm:py-24 lg:py-32">
        <div className="site-container">
          <Reveal>
            <SectionHeading
              eyebrow="The Rymor difference"
              title="Built on Experience. Driven by Quality."
              description="At Rymor Concrete, we believe great concrete work starts with doing things right. From preparation to the final finish, we focus on delivering results our customers can rely on."
            />
          </Reveal>
          <div className="mt-14 grid border-l border-t border-ink/15 md:grid-cols-3">
            {[
              { number: "01", title: "Craftsmanship", text: "We take pride in the details, delivering carefully executed concrete work with a focus on precision and lasting results.", icon: Hammer },
              { number: "02", title: "Reliability", text: "We understand the importance of showing up, staying organized, and completing projects with professionalism.", icon: ShieldCheck },
              { number: "03", title: "Quality", text: "We prioritize quality materials, proper preparation, and workmanship designed to stand the test of time.", icon: Layers3 },
            ].map((item, index) => (
              <Reveal key={item.title} delay={index * 75}>
                <article className="h-full min-h-72 border-b border-r border-ink/15 p-7 sm:p-9">
                  <div className="flex items-start justify-between">
                    <item.icon className="size-8 text-orange" strokeWidth={1.4} aria-hidden="true" />
                    <span className="font-display text-sm font-bold text-concrete/60">{item.number}</span>
                  </div>
                  <h3 className="mt-12 font-display text-2xl font-semibold text-ink">{item.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-concrete-dark">{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-card py-20 sm:py-24 lg:py-32">
        <div className="site-container grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative">
            <div className="aspect-[4/5] max-h-[680px] overflow-hidden bg-sand">
              <ResponsiveImage image={images.patio} sizes="(max-width: 1024px) 100vw, 50vw" />
            </div>
            <div className="absolute -bottom-5 right-0 border-l-4 border-orange bg-night px-6 py-5 text-cream sm:px-8">
              <p className="font-display text-3xl font-semibold">20+</p>
              <p className="mt-1 text-xs uppercase tracking-[0.15em] text-cream/60">Years of experience</p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <SectionHeading
              eyebrow="About Rymor Concrete"
              title="Over 20 Years of Experience. A Commitment to Doing Things Right."
            />
            <div className="mt-7 space-y-5 text-base leading-7 text-concrete-dark">
              <p>Established in 2024, Rymor Concrete Co. brings over 20 years of industry experience to residential and commercial concrete projects.</p>
              <p>We love the satisfaction of creating solid, long-lasting concrete work — whether we’re helping homeowners create beautiful outdoor spaces or supporting commercial projects that contribute to local growth.</p>
              <p>Our approach is built around quality, safety, reliability, and integrity. We believe in honest communication, professional service, and workmanship that stands the test of time.</p>
            </div>
            <Link to="/about" className="button-dark mt-8">
              Learn More About Us <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      <ServiceAreas />
      <CtaSection />
    </>
  );
}
