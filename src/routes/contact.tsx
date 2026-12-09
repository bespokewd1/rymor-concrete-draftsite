import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Facebook, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { QuoteForm } from "@/components/quote-form";
import { Reveal } from "@/components/reveal";
import { business, images, serviceAreas } from "@/lib/site-data";
import { createPageHead } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => createPageHead({
    title: "Contact Rymor Concrete | Request a Concrete Quote Edmonton",
    description: "Contact Rymor Concrete for residential and commercial concrete services in Edmonton, St. Albert, Sherwood Park, and surrounding areas.",
    path: "/contact",
    shareImage: images.patio.share,
    breadcrumbName: "Contact",
  }),
});

function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Request a Quote"
        title="Let’s Talk About Your Concrete Project."
        description="Tell us a little about your project and the Rymor Concrete team will be ready to connect with you."
        image={images.patio}
        breadcrumb="Contact"
      />
      <section className="bg-background py-20 sm:py-24 lg:py-32">
        <div className="site-container grid items-start gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow text-orange">Contact Rymor</p>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-[-0.035em] text-ink">Prefer to reach out directly?</h2>
            <p className="mt-5 max-w-md text-base leading-7 text-concrete-dark">Call or email Morgan Dalton to discuss your residential or commercial concrete project.</p>
            <div className="mt-9 border-t border-ink/15">
              <a href={business.phoneHref} className="group flex items-center gap-5 border-b border-ink/15 py-6">
                <span className="flex size-12 shrink-0 items-center justify-center bg-night text-cream"><Phone className="size-5 text-orange" aria-hidden="true" /></span>
                <span><span className="eyebrow block text-concrete">Phone</span><span className="mt-2 block font-display text-xl font-semibold text-ink group-hover:text-orange">{business.phoneDisplay}</span></span>
              </a>
              <a href={`mailto:${business.email}`} className="group flex items-center gap-5 border-b border-ink/15 py-6">
                <span className="flex size-12 shrink-0 items-center justify-center bg-night text-cream"><Mail className="size-5 text-orange" aria-hidden="true" /></span>
                <span className="min-w-0"><span className="eyebrow block text-concrete">Email</span><span className="mt-2 block break-all font-display text-lg font-semibold text-ink group-hover:text-orange">{business.email}</span></span>
              </a>
              <a href={`mailto:${business.alternateEmail}`} className="group flex items-center gap-5 border-b border-ink/15 py-6">
                <span className="flex size-12 shrink-0 items-center justify-center bg-night text-cream"><Mail className="size-5 text-orange" aria-hidden="true" /></span>
                <span className="min-w-0"><span className="eyebrow block text-concrete">Alternative email</span><span className="mt-2 block break-all font-display text-lg font-semibold text-ink group-hover:text-orange">{business.alternateEmail}</span></span>
              </a>
              <a href={business.facebook} target="_blank" rel="noreferrer" className="group flex items-center gap-5 border-b border-ink/15 py-6">
                <span className="flex size-12 shrink-0 items-center justify-center bg-night text-cream"><Facebook className="size-5 text-orange" aria-hidden="true" /></span>
                <span><span className="eyebrow block text-concrete">Social</span><span className="mt-2 flex items-center gap-2 font-display text-lg font-semibold text-ink group-hover:text-orange">Facebook <ArrowUpRight className="size-4" aria-hidden="true" /></span></span>
              </a>
            </div>
            <div className="mt-9 border-l-2 border-orange pl-5">
              <p className="flex items-center gap-2 text-sm font-semibold text-ink"><MapPin className="size-4 text-orange" aria-hidden="true" /> Service areas</p>
              <p className="mt-3 text-sm leading-7 text-concrete-dark">{serviceAreas.join(", ")}, Alberta.</p>
            </div>
          </Reveal>
          <Reveal delay={90}><QuoteForm /></Reveal>
        </div>
      </section>
    </>
  );
}
