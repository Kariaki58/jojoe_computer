import type { ReactNode } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

interface Crumb {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  crumbs?: Crumb[];
  children?: ReactNode;
  className?: string;
}

/**
 * Masthead for inner pages. The top padding clears the fixed navigation, which
 * is always in its light state away from the homepage hero.
 */
export function PageHeader({
  eyebrow,
  title,
  subtitle,
  crumbs,
  children,
  className,
}: PageHeaderProps) {
  return (
    <header
      className={cn(
        "border-b border-ink/[0.09] bg-paper pb-14 pt-[7.5rem] sm:pb-16 sm:pt-[9rem] lg:pb-20 lg:pt-[10.5rem]",
        className,
      )}
    >
      <div className="shell">
        {crumbs?.length ? (
          <Reveal>
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-1.5 text-[0.8125rem] text-silver">
                {crumbs.map((crumb, index) => (
                  <li key={crumb.label} className="flex items-center gap-1.5">
                    {index > 0 ? (
                      <ChevronRight
                        className="size-3.5 text-ink/20"
                        aria-hidden="true"
                      />
                    ) : null}
                    {crumb.href ? (
                      <Link
                        href={crumb.href}
                        className="transition-colors hover:text-ink"
                      >
                        {crumb.label}
                      </Link>
                    ) : (
                      <span className="text-graphite">{crumb.label}</span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          </Reveal>
        ) : null}

        {eyebrow ? (
          <Reveal delay={40}>
            <p className="type-eyebrow mt-8 flex items-center gap-2.5 text-graphite">
              <span className="h-px w-6 bg-accent" aria-hidden="true" />
              {eyebrow}
            </p>
          </Reveal>
        ) : null}

        <Reveal delay={80}>
          <h1
            className={cn(
              "type-h2 max-w-3xl text-ink",
              eyebrow ? "mt-5" : "mt-8",
            )}
          >
            {title}
          </h1>
        </Reveal>

        {subtitle ? (
          <Reveal delay={130}>
            <p className="type-lead mt-5 max-w-2xl text-graphite">{subtitle}</p>
          </Reveal>
        ) : null}

        {children ? <Reveal delay={180}>{children}</Reveal> : null}
      </div>
    </header>
  );
}
