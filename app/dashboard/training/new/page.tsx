import { CourseForm } from "@/components/dashboard/CourseForm";

export default function NewCoursePage() {
  return (
    <>
      <h1 className="type-h2 text-ink">Add course</h1>
      <p className="type-body mt-3 max-w-xl text-graphite">
        Describe what you teach and how it runs. Published courses appear on the
        Training page immediately.
      </p>

      <div className="mt-10">
        <CourseForm />
      </div>
    </>
  );
}
