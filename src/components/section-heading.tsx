import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  inverse = false,
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  inverse?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", className)}>
      <div className="mb-5 flex items-center gap-3">
        <span className="h-px w-8 bg-orange" aria-hidden="true" />
        <p className="eyebrow text-orange">{eyebrow}</p>
      </div>
      <h2
        className={cn(
          "text-balance font-display text-4xl font-semibold leading-[1.08] tracking-[-0.035em] sm:text-5xl lg:text-6xl",
          inverse ? "text-cream" : "text-ink",
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-6 max-w-2xl text-base leading-7 sm:text-lg",
            inverse ? "text-cream/65" : "text-concrete-dark",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
