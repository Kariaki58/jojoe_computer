import { ProjectForm } from "@/components/dashboard/ProjectForm";

export default function NewProjectPage() {
  return (
    <>
      <h1 className="type-h2 text-ink">Add project</h1>
      <p className="type-body mt-3 max-w-xl text-graphite">
        Upload a job you&rsquo;ve completed — photos, what was wrong, what you
        did.
      </p>

      <div className="mt-10">
        <ProjectForm />
      </div>
    </>
  );
}
