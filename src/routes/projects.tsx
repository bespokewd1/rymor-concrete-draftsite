import { createFileRoute } from "@tanstack/react-router";
import { CtaSection } from "@/components/cta-section";
import { PageHero } from "@/components/page-hero";
import { ProjectGallery } from "@/components/project-gallery";
import { Reveal } from "@/components/reveal";
import { images } from "@/lib/site-data";
import { createPageHead } from "@/lib/seo";

export const Route = createFileRoute("/projects")({
  component: ProjectsPage,
  head: () => createPageHead({
    title: "Concrete Project Gallery Edmonton | Rymor Concrete Co.",
    description: "Explore concrete projects and craftsmanship from Rymor Concrete, serving Edmonton, St. Albert, Sherwood Park, and surrounding areas.",
    path: "/projects",
    shareImage: images.stamped.share,
    breadcrumbName: "Projects",
  }),
});

function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Project Gallery"
        title="Our Work Speaks for Itself."
        description="A closer look at the craftsmanship and concrete projects completed by Rymor Concrete."
        image={images.stamped}
        breadcrumb="Projects"
      />
      <section className="bg-background py-20 sm:py-24 lg:py-32">
        <div className="site-container">
          <Reveal className="mb-10 grid gap-5 border-b border-ink/15 pb-8 md:grid-cols-2 md:items-end">
            <div>
              <p className="eyebrow text-orange">Real projects. Real craftsmanship.</p>
              <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">Explore our completed concrete work.</h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-concrete-dark md:justify-self-end">Select any image for a closer look. Use the category filters to find a specific type of project.</p>
          </Reveal>
          <ProjectGallery />
        </div>
      </section>
      <CtaSection title="Let Your Project Be Our Next Quality Finish." image={images.patio} />
    </>
  );
}
