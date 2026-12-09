import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Check } from "lucide-react";
import { CtaSection } from "@/components/cta-section";
import { PageHero } from "@/components/page-hero";
import { ResponsiveImage } from "@/components/responsive-image";
import { Reveal } from "@/components/reveal";
import { images, type ServiceSectionId, type SiteImage } from "@/lib/site-data";
import { createPageHead } from "@/lib/seo";

export const Route = createFileRoute("/services")({
  component: ServicesPage,
  head: () => {
    const head = createPageHead({
      title: "Concrete Services Edmonton | Residential & Commercial | Rymor",
      description: "Explore Rymor Concrete's residential and commercial concrete services, including driveways, garage pads, sidewalks, curbs, ramps, and commercial slabs.",
      path: "/services",
      shareImage: images.sidewalk.share,
      breadcrumbName: "Services",
    });
    head.scripts.push({
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Service",
        name: "Residential and Commercial Concrete Services",
        provider: { "@type": "GeneralContractor", name: "Rymor Concrete Co.", telephone: "+1-780-263-4949" },
        areaServed: "Edmonton and surrounding Alberta communities",
      }),
    });
    return head;
  },
});

const serviceDetails: {
  id: ServiceSectionId;
  number: string;
  title: string;
  description: string;
  benefits: string[];
  image: SiteImage;
}[] = [
  {
    id: "driveways-garages-steps",
    number: "01",
    title: "Driveways, Garages & Steps",
    description: "Improve the way your property looks and functions with professionally finished concrete driveways, garage floors and pads, and concrete steps. We work with homeowners to understand the project and deliver a finished surface suited to their needs.",
    benefits: ["Residential concrete experience", "Attention to preparation and finishing", "Solutions tailored to your property"],
    image: images.stamped,
  },
  {
    id: "sidewalks-curbs-ramps",
    number: "02",
    title: "Sidewalks, Curbs & Ramps",
    description: "From a new sidewalk extension to curbs and ramps, we provide concrete installations for residential and commercial properties. Our focus is a clean finish, practical layout, and dependable workmanship.",
    benefits: ["Walkways and sidewalk extensions", "Curbs and accessibility ramps", "Residential and commercial projects"],
    image: images.sidewalk,
  },
  {
    id: "commercial-concrete-slabs",
    number: "03",
    title: "Commercial Concrete Slabs",
    description: "Rymor Concrete provides concrete slab solutions for commercial projects throughout the Edmonton region. We bring a professional, organized approach to every job, with careful attention to preparation and the final surface.",
    benefits: ["Commercial concrete installations", "Project-focused communication", "Quality and long-term performance"],
    image: images.hotTub,
  },
  {
    id: "concrete-removal",
    number: "04",
    title: "Concrete Removal",
    description: "Planning to replace aging or damaged concrete? We provide concrete removal as part of preparing for your next installation, helping clear the way for a fresh start.",
    benefits: ["Removal for replacement projects", "Organized and professional service", "Preparation for new concrete work"],
    image: images.commercial,
  },
  {
    id: "basework",
    number: "05",
    title: "Basework",
    description: "A concrete project starts below the surface. Our basework services help prepare the project area before new concrete is placed, with attention to the specific needs of your site.",
    benefits: ["Base preparation for concrete projects", "Site-specific project planning", "A foundation for quality workmanship"],
    image: images.commercial,
  },
];

function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Residential & Commercial Services"
        title="Concrete Services Built Around Quality."
        description="From residential improvements to commercial concrete installations, we deliver reliable solutions backed by over 20 years of industry experience."
        image={images.sidewalk}
        breadcrumb="Services"
      />
      <section className="bg-background py-20 sm:py-24 lg:py-32">
        <div className="site-container">
          <div className="mb-16 grid gap-8 border-b border-ink/15 pb-12 lg:grid-cols-[0.7fr_1.3fr]">
            <p className="eyebrow text-orange">How we can help</p>
            <p className="max-w-3xl font-display text-2xl font-medium leading-snug tracking-tight text-ink sm:text-3xl">
              One experienced team for the concrete work that makes your property more functional, useful, and complete.
            </p>
          </div>
          <div className="space-y-20 lg:space-y-28">
            {serviceDetails.map((service, index) => (
              <article key={service.id} id={service.id} className="grid scroll-mt-28 items-center gap-9 lg:grid-cols-2 lg:gap-16">
                <Reveal className={index % 2 ? "lg:order-2" : ""}>
                  <div className="aspect-[4/3] overflow-hidden bg-night">
                    <ResponsiveImage image={service.image} sizes="(max-width: 1024px) 100vw, 50vw" />
                  </div>
                </Reveal>
                <Reveal delay={80} className={index % 2 ? "lg:order-1" : ""}>
                  <p className="font-display text-sm font-bold tracking-[0.18em] text-orange">{service.number}</p>
                  <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-[-0.03em] text-ink sm:text-4xl lg:text-5xl">{service.title}</h2>
                  <p className="mt-6 text-base leading-7 text-concrete-dark">{service.description}</p>
                  <ul className="mt-7 space-y-3">
                    {service.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-center gap-3 text-sm font-medium text-ink">
                        <span className="flex size-6 items-center justify-center bg-orange/15"><Check className="size-3.5 text-orange" aria-hidden="true" /></span>
                        {benefit}
                      </li>
                    ))}
                  </ul>
                  <Link to="/contact" className="mt-8 inline-flex items-center gap-2 border-b border-ink pb-2 text-sm font-bold text-ink hover:border-orange hover:text-orange">
                    Request a quote for this service <ArrowUpRight className="size-4" aria-hidden="true" />
                  </Link>
                </Reveal>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CtaSection image={images.commercial} />
    </>
  );
}
