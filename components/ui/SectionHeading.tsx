import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  tone?: "light" | "dark";
  className?: string;
  /** Renders the heading as an <h2> by default. */
  headingId?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  tone = "light",
  className,
  headingId,
}: SectionHeadingProps) {
  const dark = tone === "dark";

  return (
    <div className={cn("max-w-3xl", className)}>
      {eyebrow ? (
        <Reveal>
          <p
            className={cn(
              "type-eyebrow flex items-center gap-2.5",
              dark ? "text-silver" : "text-graphite",
            )}
          >
            <span className="h-px w-6 bg-accent" aria-hidden="true" />
            {eyebrow}
          </p>
        </Reveal>
      ) : null}

      <Reveal delay={60}>
        <h2
          id={headingId}
          className={cn("type-h2 mt-5", dark ? "text-white" : "text-ink")}
        >
          {title}
        </h2>
      </Reveal>

      {subtitle ? (
        <Reveal delay={120}>
          <p
            className={cn(
              "type-lead mt-5 max-w-2xl",
              dark ? "text-white/60" : "text-graphite",
            )}
          >
            {subtitle}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
