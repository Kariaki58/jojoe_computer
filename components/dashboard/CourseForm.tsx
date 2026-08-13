"use client";

import Link from "next/link";
import { deleteCourse, saveCourse } from "@/app/actions/admin";
import { DeleteButton } from "@/components/dashboard/DeleteButton";
import { ImageUploader } from "@/components/dashboard/ImageUploader";
import { RecordForm } from "@/components/dashboard/RecordForm";
import { Field, Toggle, controlClass } from "@/components/dashboard/fields";
import type { CourseRow } from "@/lib/supabase/types";

const FORMATS = ["In person", "Online", "Hybrid"];
const LEVELS = ["Beginner", "Intermediate", "Advanced"];

export function CourseForm({ course }: { course?: CourseRow }) {
  const editing = Boolean(course);

  return (
    <RecordForm
      action={saveCourse}
      redirectTo={editing ? undefined : "/dashboard/training"}
      submitLabel={editing ? "Save changes" : "Add course"}
      footer={
        <>
          <Link
            href="/dashboard/training"
            className="text-[0.8125rem] text-graphite underline underline-offset-4 transition-colors hover:text-ink"
          >
            Back to training
          </Link>

          {course ? (
            <DeleteButton
              id={course.id}
              action={deleteCourse}
              label={course.title}
              redirectTo="/dashboard/training"
            />
          ) : null}
        </>
      }
    >
      {course ? <input type="hidden" name="id" value={course.id} /> : null}

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <div className="rounded-[6px] border border-ink/[0.09] bg-paper p-6">
            <h2 className="text-[0.9375rem] font-semibold text-ink">
              The course
            </h2>

            <div className="mt-5 space-y-5">
              <Field label="Title" htmlFor="title">
                <input
                  id="title"
                  name="title"
                  defaultValue={course?.title}
                  placeholder="e.g. Full-Stack Web Development"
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
                  defaultValue={course?.slug}
                  className={controlClass}
                />
              </Field>

              <Field
                label="Summary"
                htmlFor="summary"
                hint="One or two lines, shown on the course card."
              >
                <textarea
                  id="summary"
                  name="summary"
                  rows={2}
                  defaultValue={course?.summary}
                  className={`${controlClass} resize-y`}
                />
              </Field>

              <Field
                label="Full description"
                htmlFor="description"
                hint="Who it's for, how it's taught, what to bring."
              >
                <textarea
                  id="description"
                  name="description"
                  rows={5}
                  defaultValue={course?.description ?? ""}
                  className={`${controlClass} resize-y`}
                />
              </Field>

              <Field
                label="What you'll cover"
                htmlFor="outline"
                hint="One module per line. These are numbered on the course page."
              >
                <textarea
                  id="outline"
                  name="outline"
                  rows={9}
                  defaultValue={course?.outline.join("\n") ?? ""}
                  placeholder={
                    "HTML and CSS basics\nJavaScript fundamentals\nDeploying your first site"
                  }
                  className={`${controlClass} resize-y`}
                />
              </Field>
            </div>
          </div>

          <div className="rounded-[6px] border border-ink/[0.09] bg-paper p-6">
            <h2 className="text-[0.9375rem] font-semibold text-ink">Photo</h2>
            <div className="mt-5">
              <ImageUploader
                name="image_url"
                folder="courses"
                label="Course image"
                defaultValue={course?.image_url}
              />
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[6px] border border-ink/[0.09] bg-paper p-6">
            <h2 className="text-[0.9375rem] font-semibold text-ink">Details</h2>

            <div className="mt-5 space-y-5">
              <Field
                label="Price (₦)"
                htmlFor="price"
                hint="Leave blank to show “Request price”."
              >
                <input
                  id="price"
                  name="price"
                  inputMode="decimal"
                  defaultValue={course?.price ?? ""}
                  className={controlClass}
                />
              </Field>

              <Field
                label="Duration"
                htmlFor="duration"
                hint="Free text — e.g. “8 weeks”, “Weekends, 6 weeks”."
              >
                <input
                  id="duration"
                  name="duration"
                  defaultValue={course?.duration ?? ""}
                  className={controlClass}
                />
              </Field>

              <Field label="Format" htmlFor="format">
                <select
                  id="format"
                  name="format"
                  defaultValue={course?.format ?? "In person"}
                  className={controlClass}
                >
                  {FORMATS.map((value) => (
                    <option key={value} value={value}>
                      {value}
                    </option>
                  ))}
                </select>
              </Field>

              <Field label="Level" htmlFor="level">
                <select
                  id="level"
                  name="level"
                  defaultValue={course?.level ?? "Beginner"}
                  className={controlClass}
                >
                  {LEVELS.map((value) => (
                    <option key={value} value={value}>
                      {value}
                    </option>
                  ))}
                </select>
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
                  defaultValue={course?.sort_order ?? 100}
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
              hint="Listed on the Training page."
              defaultChecked={course?.published ?? true}
            />
            <Toggle
              name="featured"
              label="Featured"
              hint="Shown in the homepage training section."
              defaultChecked={course?.featured ?? true}
            />
          </div>
        </div>
      </div>
    </RecordForm>
  );
}
