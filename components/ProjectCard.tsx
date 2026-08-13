import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink, ImageOff } from "lucide-react";
import { formatDate } from "@/lib/format";
import type { ProjectRow } from "@/lib/supabase/types";

export function ProjectCard({ project }: { project: ProjectRow }) {
  return (
    <li className="group relative flex flex-col bg-paper">
      <Link
        href={`/projects/${project.slug}`}
        className="relative block aspect-[16/11] overflow-hidden bg-mist"
      >
        {project.cover_image ? (
          <Image
            src={project.cover_image}
            alt={project.title}
            fill
            sizes="(min-width: 1024px) 32vw, (min-width: 640px) 48vw, 92vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <span className="flex size-full items-center justify-center text-silver">
            <ImageOff className="size-7" strokeWidth={1.2} aria-hidden="true" />
            <span className="sr-only">No photo yet</span>
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-7 lg:p-8">
        <div className="flex items-center gap-3">
          <span className="type-eyebrow text-accent">
            {project.service_type}
          </span>
          {project.completed_on ? (
            <span className="text-[0.75rem] text-silver">
              {formatDate(project.completed_on)}
            </span>
          ) : null}
        </div>

        <h3 className="mt-4 text-[1.125rem] font-semibold leading-snug tracking-[-0.02em] text-ink">
          <Link
            href={`/projects/${project.slug}`}
            className="after:absolute after:inset-0 after:content-['']"
          >
            {project.title}
          </Link>
        </h3>

        <p className="mt-3 line-clamp-3 text-[0.9375rem] leading-relaxed text-graphite">
          {project.summary}
        </p>

        {project.tags.length ? (
          <ul className="mt-5 flex flex-wrap gap-2">
            {project.tags.slice(0, 4).map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-ink/[0.12] px-2.5 py-1 text-[0.6875rem] tracking-[-0.005em] text-graphite"
              >
                {tag}
              </li>
            ))}
          </ul>
        ) : null}

        <span className="mt-auto flex items-center gap-2 pt-6 text-[0.8125rem] font-medium text-ink transition-colors duration-300 group-hover:text-accent">
          {project.project_url ? (
            <ExternalLink className="size-[14px]" aria-hidden="true" />
          ) : null}
          View project
          <ArrowUpRight
            className="size-[15px] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
      </div>
    </li>
  );
}
