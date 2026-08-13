import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { ProjectRow } from "@/lib/supabase/types";

export function ProjectsPreview({ projects }: { projects: ProjectRow[] }) {
  if (!projects.length) return null;

  return (
    <section
      id="work"
      className="section-y bg-paper"
      aria-labelledby="work-heading"
    >
      <div className="shell">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Recent work"
            headingId="work-heading"
            title="Jobs we've completed."
            subtitle="A look at the kind of work that comes through the workshop — repairs, setups, and installations."
            className="max-w-2xl"
          />

          <Reveal delay={120}>
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 whitespace-nowrap text-[0.875rem] font-medium text-ink transition-colors hover:text-accent"
            >
              All projects
              <ArrowRight
                className="size-[15px] transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </Reveal>
        </div>

        <Reveal delay={80}>
          <ul className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-[4px] bg-ink/[0.09] outline outline-1 outline-ink/[0.09] sm:mt-16 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
