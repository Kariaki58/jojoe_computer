import type { Metadata } from "next";
import Link from "next/link";
import { FolderOpen } from "lucide-react";
import { ProjectCard } from "@/components/ProjectCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { getProjectTypes, getProjects } from "@/lib/supabase/queries";
import { cn } from "@/lib/utils";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Websites, repairs, installations and setups completed by JoJoe Computer Services in Port Harcourt.",
  alternates: { canonical: "/projects" },
};

interface ProjectsPageProps {
  searchParams: Promise<{ type?: string }>;
}

export default async function ProjectsPage({
  searchParams,
}: ProjectsPageProps) {
  const { type } = await searchParams;
  const [types, all] = await Promise.all([getProjectTypes(), getProjects()]);

  const activeType = type && types.includes(type) ? type : null;
  const projects = activeType
    ? all.filter((project) => project.service_type === activeType)
    : all;

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "Work" }]}
        eyebrow="Recent work"
        title="What we've been working on."
        subtitle="Websites we've built, machines we've brought back, offices we've set up — the jobs that come through the workshop."
      />

      {types.length > 1 ? (
        <div className="sticky top-[64px] z-30 border-b border-ink/[0.09] bg-paper/92 backdrop-blur-xl lg:top-[70px]">
          <div className="shell">
            <ul className="-mx-1 flex items-center gap-1 overflow-x-auto py-3.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <li>
                <Link
                  href="/projects"
                  aria-current={!activeType ? "page" : undefined}
                  className={cn(
                    "inline-flex whitespace-nowrap rounded-full px-4 py-2 text-[0.8125rem] font-medium tracking-[-0.01em] transition-colors duration-300",
                    !activeType
                      ? "bg-ink text-white"
                      : "text-graphite hover:bg-ink/[0.05] hover:text-ink",
                  )}
                >
                  All work
                </Link>
              </li>
              {types.map((name) => (
                <li key={name}>
                  <Link
                    href={`/projects?type=${encodeURIComponent(name)}`}
                    aria-current={activeType === name ? "page" : undefined}
                    className={cn(
                      "inline-flex whitespace-nowrap rounded-full px-4 py-2 text-[0.8125rem] font-medium tracking-[-0.01em] transition-colors duration-300",
                      activeType === name
                        ? "bg-ink text-white"
                        : "text-graphite hover:bg-ink/[0.05] hover:text-ink",
                    )}
                  >
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}

      <section className="section-y bg-paper" aria-label="Projects">
        <div className="shell">
          {projects.length ? (
            <Reveal>
              <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-[4px] bg-ink/[0.09] outline outline-1 outline-ink/[0.09] sm:grid-cols-2 lg:grid-cols-3">
                {projects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </ul>
            </Reveal>
          ) : (
            <div className="flex flex-col items-center border border-ink/[0.09] px-6 py-24 text-center">
              <FolderOpen
                className="size-8 text-silver"
                strokeWidth={1.3}
                aria-hidden="true"
              />
              <h2 className="type-h3 mt-6 text-ink">Nothing published yet.</h2>
              <p className="type-body mt-3 max-w-sm text-graphite">
                Completed jobs will appear here as they&rsquo;re added.
              </p>
              <ButtonLink href="/#contact" className="mt-8">
                Talk to us about your job
              </ButtonLink>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
