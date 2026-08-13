"use client";

import Link from "next/link";
import { deleteProject, saveProject } from "@/app/actions/admin";
import { DeleteButton } from "@/components/dashboard/DeleteButton";
import { ImageUploader } from "@/components/dashboard/ImageUploader";
import { RecordForm } from "@/components/dashboard/RecordForm";
import { Field, Toggle, controlClass } from "@/components/dashboard/fields";
import type { ProjectRow } from "@/lib/supabase/types";

const SERVICE_TYPES = [
  "Website",
  "Web app",
  "Repair",
  "Upgrade",
  "Setup",
  "Networking",
  "Business IT",
  "Other",
];

export function ProjectForm({ project }: { project?: ProjectRow }) {
  const editing = Boolean(project);

  return (
    <RecordForm
      action={saveProject}
      redirectTo={editing ? undefined : "/dashboard/projects"}
      submitLabel={editing ? "Save changes" : "Add project"}
      footer={
        <>
          <Link
            href="/dashboard/projects"
            className="text-[0.8125rem] text-graphite underline underline-offset-4 transition-colors hover:text-ink"
          >
            Back to projects
          </Link>

          {project ? (
            <DeleteButton
              id={project.id}
              action={deleteProject}
              label={project.title}
              redirectTo="/dashboard/projects"
            />
          ) : null}
        </>
      }
    >
      {project ? <input type="hidden" name="id" value={project.id} /> : null}

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <div className="rounded-[6px] border border-ink/[0.09] bg-paper p-6">
            <h2 className="text-[0.9375rem] font-semibold text-ink">The job</h2>

            <div className="mt-5 space-y-5">
              <Field label="Title" htmlFor="title">
                <input
                  id="title"
                  name="title"
                  defaultValue={project?.title}
                  placeholder="e.g. Office network installation, Garrison"
                  className={controlClass}
                />
              </Field>

              <Field
                label="Web address (slug)"
                htmlFor="slug"
                hint="Leave blank to generate it from the title."
              >
                <input
                  id="slug"
                  name="slug"
                  defaultValue={project?.slug}
                  className={controlClass}
                />
              </Field>

              <Field
                label="Summary"
                htmlFor="summary"
                hint="One or two lines, shown on the project card."
              >
                <textarea
                  id="summary"
                  name="summary"
                  rows={2}
                  defaultValue={project?.summary}
                  className={`${controlClass} resize-y`}
                />
              </Field>

              <Field
                label="Write-up"
                htmlFor="body"
                hint="What the customer needed, what you found, what you did."
              >
                <textarea
                  id="body"
                  name="body"
                  rows={8}
                  defaultValue={project?.body ?? ""}
                  className={`${controlClass} resize-y`}
                />
              </Field>
            </div>
          </div>

          <div className="rounded-[6px] border border-ink/[0.09] bg-paper p-6">
            <h2 className="text-[0.9375rem] font-semibold text-ink">Photos</h2>

            <div className="mt-5 space-y-5">
              <ImageUploader
                name="cover_image"
                folder="projects"
                label="Cover photo"
                defaultValue={project?.cover_image}
              />

              <Field
                label="Extra photo URLs"
                htmlFor="gallery"
                hint="One per line."
              >
                <textarea
                  id="gallery"
                  name="gallery"
                  rows={3}
                  defaultValue={project?.gallery.join("\n") ?? ""}
                  className={`${controlClass} resize-y font-mono text-[0.8125rem]`}
                />
              </Field>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[6px] border border-ink/[0.09] bg-paper p-6">
            <h2 className="text-[0.9375rem] font-semibold text-ink">Details</h2>

            <div className="mt-5 space-y-5">
              <Field label="Type of work" htmlFor="service_type">
                <select
                  id="service_type"
                  name="service_type"
                  defaultValue={project?.service_type ?? "Repair"}
                  className={controlClass}
                >
                  {SERVICE_TYPES.map((value) => (
                    <option key={value} value={value}>
                      {value}
                    </option>
                  ))}
                </select>
              </Field>

              <Field
                label="Client"
                htmlFor="client"
                hint="Leave blank if the job is confidential."
              >
                <input
                  id="client"
                  name="client"
                  defaultValue={project?.client ?? ""}
                  className={controlClass}
                />
              </Field>

              <Field
                label="Live site URL"
                htmlFor="project_url"
                hint="Websites and web apps only — shown as a “Visit the site” button."
              >
                <input
                  id="project_url"
                  name="project_url"
                  type="url"
                  inputMode="url"
                  placeholder="https://example.com"
                  defaultValue={project?.project_url ?? ""}
                  className={controlClass}
                />
              </Field>

              <Field
                label="Tags"
                htmlFor="tags"
                hint="One per line, or comma separated. e.g. Next.js, Responsive, SEO"
              >
                <textarea
                  id="tags"
                  name="tags"
                  rows={2}
                  defaultValue={project?.tags.join("\n") ?? ""}
                  className={`${controlClass} resize-y`}
                />
              </Field>

              <Field label="Completed on" htmlFor="completed_on">
                <input
                  id="completed_on"
                  name="completed_on"
                  type="date"
                  defaultValue={project?.completed_on ?? ""}
                  className={controlClass}
                />
              </Field>

              <Field
                label="Sort order"
                htmlFor="sort_order"
                hint="Lower numbers appear first."
              >
                <input
                  id="sort_order"
                  name="sort_order"
                  inputMode="numeric"
                  defaultValue={project?.sort_order ?? 100}
                  className={controlClass}
                />
              </Field>
            </div>
          </div>

          <div className="space-y-3 rounded-[6px] border border-ink/[0.09] bg-paper p-6">
            <h2 className="text-[0.9375rem] font-semibold text-ink">
              Visibility
            </h2>

            <Toggle
              name="published"
              label="Published"
              hint="Visible under Work."
              defaultChecked={project?.published ?? true}
            />
            <Toggle
              name="featured"
              label="Featured"
              hint="Eligible for the homepage."
              defaultChecked={project?.featured ?? false}
            />
          </div>
        </div>
      </div>
    </RecordForm>
  );
}
