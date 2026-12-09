import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { ResponsiveImage } from "@/components/responsive-image";
import { projectCategories, projects, type ProjectCategory } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export function ProjectGallery({ preview = false }: { preview?: boolean }) {
  const [category, setCategory] = useState<ProjectCategory>("All Projects");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const filtered = preview
    ? projects.slice(0, 3)
    : category === "All Projects"
      ? projects
      : projects.filter((project) => project.category === category);
  const activeProject = activeIndex === null ? undefined : filtered[activeIndex];

  useEffect(() => {
    if (activeIndex === null) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveIndex(null);
      if (event.key === "ArrowRight") setActiveIndex((index) => (index === null ? null : (index + 1) % filtered.length));
      if (event.key === "ArrowLeft") setActiveIndex((index) => (index === null ? null : (index - 1 + filtered.length) % filtered.length));
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, filtered.length]);

  return (
    <>
      {!preview ? (
        <div className="mb-10 flex flex-wrap gap-2" aria-label="Filter projects by category">
          {projectCategories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => {
                setCategory(item);
                setActiveIndex(null);
              }}
              aria-pressed={category === item}
              className={cn(
                "min-h-11 border px-4 text-xs font-bold uppercase tracking-[0.09em] transition-colors",
                category === item
                  ? "border-orange bg-orange text-night"
                  : "border-ink/20 bg-transparent text-ink hover:border-orange hover:text-orange",
              )}
            >
              {item}
            </button>
          ))}
        </div>
      ) : null}

      {filtered.length ? (
        <div className={cn("grid gap-4", preview ? "md:grid-cols-2 lg:grid-cols-3" : "gallery-grid")}>
          {filtered.map((project, index) => (
            <button
              key={project.title}
              type="button"
              className={cn(
                "group relative block min-h-[340px] overflow-hidden bg-night text-left",
                preview && index === 0 && "md:col-span-2 md:row-span-2 lg:min-h-[620px]",
                preview && index > 0 && "lg:min-h-[302px]",
                !preview && "gallery-item",
              )}
              onClick={() => setActiveIndex(index)}
              aria-label={`View larger image of ${project.title}`}
            >
              <ResponsiveImage
                image={project.image}
                sizes={preview ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 100vw, 33vw"}
                className="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-night/90 via-night/5 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-cream sm:p-7">
                <div>
                  <p className="eyebrow mb-2 text-orange">{project.category}</p>
                  <h3 className="font-display text-2xl font-semibold tracking-tight">{project.title}</h3>
                </div>
                <span className="flex size-11 shrink-0 items-center justify-center border border-cream/40 transition-colors group-hover:border-orange group-hover:bg-orange group-hover:text-night">
                  <ArrowUpRight className="size-5" aria-hidden="true" />
                </span>
              </div>
            </button>
          ))}
        </div>
      ) : (
        <div className="border-y border-ink/15 py-16 text-center">
          <p className="font-display text-2xl font-semibold text-ink">Project photos coming soon.</p>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-concrete-dark">
            We only show completed work supported by real project photography. Contact us to discuss your {category.toLowerCase()} project.
          </p>
        </div>
      )}

      {activeProject ? (
        <div
          className="lightbox fixed inset-0 z-[80] flex items-center justify-center bg-night/95 p-4 text-cream sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeProject.title} image viewer`}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setActiveIndex(null);
          }}
        >
          <button ref={closeRef} type="button" className="absolute right-4 top-4 z-10 flex size-12 items-center justify-center border border-cream/30 bg-night/50 hover:border-orange" onClick={() => setActiveIndex(null)} aria-label="Close image viewer">
            <X className="size-6" aria-hidden="true" />
          </button>
          <div className="flex max-h-full w-full max-w-6xl flex-col items-center">
            <img
              src={activeProject.image.large}
              width={activeProject.image.width}
              height={activeProject.image.height}
              alt={activeProject.image.alt}
              className="max-h-[75vh] w-auto max-w-full object-contain"
            />
            <div className="mt-5 flex w-full items-center justify-between gap-4">
              <div>
                <p className="eyebrow text-orange">{activeProject.category}</p>
                <p className="mt-1 font-display text-xl font-semibold">{activeProject.title}</p>
              </div>
              <div className="flex gap-2">
                <button type="button" className="carousel-arrow border-cream/30 text-cream" onClick={() => setActiveIndex((activeIndex! - 1 + filtered.length) % filtered.length)} aria-label="Previous project image">
                  <ArrowLeft className="size-5" aria-hidden="true" />
                </button>
                <button type="button" className="carousel-arrow border-cream/30 text-cream" onClick={() => setActiveIndex((activeIndex! + 1) % filtered.length)} aria-label="Next project image">
                  <ArrowRight className="size-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
