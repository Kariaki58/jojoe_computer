import { notFound } from "next/navigation";
import { CourseForm } from "@/components/dashboard/CourseForm";
import { findCourse } from "@/lib/supabase/admin-queries";

export const dynamic = "force-dynamic";

export default async function EditCoursePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const course = await findCourse(id);

  if (!course) notFound();

  return (
    <>
      <h1 className="type-h2 text-ink">{course.title}</h1>
      <p className="type-body mt-3 max-w-xl text-graphite">
        Editing an existing course.
      </p>

      <div className="mt-10">
        <CourseForm course={course} />
      </div>
    </>
  );
}
