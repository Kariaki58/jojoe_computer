import Link from "next/link";
import { GraduationCap, Plus } from "lucide-react";
import { Badge } from "@/components/dashboard/fields";
import { formatPrice } from "@/lib/format";
import { listCourses } from "@/lib/supabase/admin-queries";

export const dynamic = "force-dynamic";

export default async function DashboardTrainingPage() {
  const courses = await listCourses();

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="type-h2 text-ink">Training</h1>
          <p className="type-body mt-3 max-w-xl text-graphite">
            Courses listed on the Training page. Each one gets its own page with
            the modules you add here.
          </p>
        </div>

        <Link
          href="/dashboard/training/new"
          className="inline-flex h-11 items-center gap-2 rounded-full bg-ink px-5 text-[0.875rem] font-medium text-white transition-colors hover:bg-ink-raised"
        >
          <Plus className="size-4" aria-hidden="true" />
          Add course
        </Link>
      </div>

      {courses.length ? (
        <ul className="mt-10 overflow-hidden rounded-[6px] border border-ink/[0.09] bg-paper">
          {courses.map((course) => (
            <li
              key={course.id}
              className="flex items-center gap-4 border-b border-ink/[0.07] p-4 last:border-b-0 hover:bg-mist/60"
            >
              <span
                aria-hidden="true"
                className="flex size-11 shrink-0 items-center justify-center rounded-[8px] border border-ink/[0.1] text-accent"
              >
                <GraduationCap className="size-5" strokeWidth={1.6} />
              </span>

              <div className="min-w-0 flex-1">
                <Link
                  href={`/dashboard/training/${course.id}`}
                  className="block truncate text-[0.9375rem] font-medium text-ink transition-colors hover:text-accent"
                >
                  {course.title}
                </Link>
                <p className="mt-0.5 truncate text-[0.75rem] text-silver">
                  {course.level} · {course.format}
                  {course.duration ? ` · ${course.duration}` : ""} ·{" "}
                  {course.outline.length} modules
                </p>
              </div>

              <span className="hidden w-28 shrink-0 text-right text-[0.875rem] tabular-nums text-graphite sm:block">
                {formatPrice(course.price)}
              </span>

              <div className="flex shrink-0 items-center gap-2">
                {course.featured ? <Badge status="new">Featured</Badge> : null}
                <Badge status={course.published ? "published" : "draft"}>
                  {course.published ? "Live" : "Draft"}
                </Badge>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-10 rounded-[6px] border border-dashed border-ink/[0.16] bg-paper px-6 py-20 text-center">
          <GraduationCap
            className="mx-auto size-7 text-silver"
            strokeWidth={1.3}
            aria-hidden="true"
          />
          <h2 className="type-h3 mt-5 text-ink">No courses yet.</h2>
          <p className="type-body mx-auto mt-3 max-w-sm text-graphite">
            Until you add one, the Training page shows the two built-in courses.
          </p>
          <Link
            href="/dashboard/training/new"
            className="mt-8 inline-flex h-11 items-center gap-2 rounded-full bg-accent px-5 text-[0.875rem] font-medium text-white transition-colors hover:bg-accent-deep"
          >
            <Plus className="size-4" aria-hidden="true" />
            Add course
          </Link>
        </div>
      )}
    </>
  );
}
