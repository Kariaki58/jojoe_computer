import Link from "next/link";
import Image from "next/image";
import { ImageOff, Plus } from "lucide-react";
import { Badge } from "@/components/dashboard/fields";
import { formatDate } from "@/lib/format";
import { listProjects } from "@/lib/supabase/admin-queries";

export const dynamic = "force-dynamic";

export default async function DashboardProjectsPage() {
  const projects = await listProjects();

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="type-h2 text-ink">Projects</h1>
          <p className="type-body mt-3 text-graphite">
            Completed work shown on the Work page.
          </p>
        </div>

        <Link
          href="/dashboard/projects/new"
          className="inline-flex h-11 items-center gap-2 rounded-full bg-ink px-5 text-[0.875rem] font-medium text-white transition-colors hover:bg-ink-raised"
        >
          <Plus className="size-4" aria-hidden="true" />
          Add project
        </Link>
      </div>

      {projects.length ? (
        <ul className="mt-10 overflow-hidden rounded-[6px] border border-ink/[0.09] bg-paper">
          {projects.map((project) => (
            <li
              key={project.id}
              className="flex items-center gap-4 border-b border-ink/[0.07] p-4 last:border-b-0 hover:bg-mist/60"
            >
              <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-[6px] border border-ink/[0.08] bg-mist">
                {project.cover_image ? (
                  <Image
                    src={project.cover_image}
                    alt=""
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                ) : (
                  <span className="flex size-full items-center justify-center text-silver">
                    <ImageOff
                      className="size-4"
                      strokeWidth={1.3}
                      aria-hidden="true"
                    />
                  </span>
                )}
              </div>

              <div className="min-w-0 flex-1">
                <Link
                  href={`/dashboard/projects/${project.id}`}
                  className="block truncate text-[0.9375rem] font-medium text-ink transition-colors hover:text-accent"
                >
                  {project.title}
                </Link>
                <p className="mt-0.5 truncate text-[0.75rem] text-silver">
                  {project.service_type}
                  {project.completed_on
                    ? ` · ${formatDate(project.completed_on)}`
                    : ""}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                {project.featured ? <Badge status="new">Featured</Badge> : null}
                <Badge status={project.published ? "published" : "draft"}>
                  {project.published ? "Live" : "Draft"}
                </Badge>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-10 rounded-[6px] border border-dashed border-ink/[0.16] bg-paper px-6 py-20 text-center">
          <h2 className="type-h3 text-ink">No projects yet.</h2>
          <p className="type-body mx-auto mt-3 max-w-sm text-graphite">
            Upload a completed job with photos and it appears under Work.
          </p>
          <Link
            href="/dashboard/projects/new"
            className="mt-8 inline-flex h-11 items-center gap-2 rounded-full bg-accent px-5 text-[0.875rem] font-medium text-white transition-colors hover:bg-accent-deep"
          >
            <Plus className="size-4" aria-hidden="true" />
            Add project
          </Link>
        </div>
      )}
    </>
  );
}
