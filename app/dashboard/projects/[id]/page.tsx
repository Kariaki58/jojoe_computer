import { notFound } from "next/navigation";
import { ProjectForm } from "@/components/dashboard/ProjectForm";
import { findProject } from "@/lib/supabase/admin-queries";

export const dynamic = "force-dynamic";

export default async function EditProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = await findProject(id);

  if (!project) notFound();

  return (
    <>
      <h1 className="type-h2 text-ink">{project.title}</h1>
      <p className="type-body mt-3 max-w-xl text-graphite">
        Editing an existing project.
      </p>

      <div className="mt-10">
        <ProjectForm project={project} />
      </div>
    </>
  );
}
