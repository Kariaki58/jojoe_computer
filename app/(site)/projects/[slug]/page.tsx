import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ExternalLink, ImageOff } from "lucide-react";
import { ProjectCard } from "@/components/ProjectCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { formatDate } from "@/lib/format";
import { getProjectBySlug, getProjects } from "@/lib/supabase/queries";
import { site } from "@/data/site";

export const revalidate = 60;

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) return { title: "Project not found" };

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: project.cover_image
      ? { images: [{ url: project.cover_image }] }
      : undefined,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) notFound();

  const others = (await getProjects())
    .filter((item) => item.slug !== project.slug)
    .slice(0, 3);

  const images = [project.cover_image, ...project.gallery].filter(
    (src): src is string => Boolean(src),
  );

  return (
    <>
      <PageHeader
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Work", href: "/projects" },
          { label: project.title },
        ]}
        eyebrow={project.service_type}
        title={project.title}
        subtitle={project.summary}
      />

      <article className="section-y bg-paper">
        <div className="shell">
          <Reveal>
            <div className="relative aspect-[16/9] overflow-hidden border border-ink/[0.09] bg-mist">
              {images[0] ? (
                <Image
                  src={images[0]}
                  alt={project.title}
                  fill
                  priority
                  sizes="(min-width: 1280px) 1150px, 92vw"
                  className="object-cover"
                />
              ) : (
                <span className="flex size-full flex-col items-center justify-center gap-3 text-silver">
                  <ImageOff
                    className="size-8"
                    strokeWidth={1.2}
                    aria-hidden="true"
                  />
                  <span className="text-[0.8125rem]">Photos coming soon</span>
                </span>
              )}
            </div>
          </Reveal>

          <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <Reveal>
                <dl className="border-t border-ink/[0.09]">
                  <div className="border-b border-ink/[0.09] py-5">
                    <dt className="type-eyebrow text-silver">Service</dt>
                    <dd className="mt-2 text-[1rem] tracking-[-0.015em] text-ink">
                      {project.service_type}
                    </dd>
                  </div>
                  {project.completed_on ? (
                    <div className="border-b border-ink/[0.09] py-5">
                      <dt className="type-eyebrow text-silver">Completed</dt>
                      <dd className="mt-2 text-[1rem] tracking-[-0.015em] text-ink">
                        {formatDate(project.completed_on)}
                      </dd>
                    </div>
                  ) : null}
                  {project.client ? (
                    <div className="border-b border-ink/[0.09] py-5">
                      <dt className="type-eyebrow text-silver">Client</dt>
                      <dd className="mt-2 text-[1rem] tracking-[-0.015em] text-ink">
                        {project.client}
                      </dd>
                    </div>
                  ) : null}
                  <div className="border-b border-ink/[0.09] py-5">
                    <dt className="type-eyebrow text-silver">Location</dt>
                    <dd className="mt-2 text-[1rem] tracking-[-0.015em] text-ink">
                      {site.address.area}
                    </dd>
                  </div>
                </dl>

                {project.tags.length ? (
                  <ul className="mt-7 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-ink/[0.12] px-3 py-1.5 text-[0.75rem] text-graphite"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                ) : null}

                <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col">
                  {project.project_url ? (
                    <ButtonLink
                      href={project.project_url}
                      external
                      className="w-full sm:w-auto lg:w-full"
                    >
                      Visit the site
                      <ExternalLink
                        className="size-[15px]"
                        aria-hidden="true"
                      />
                    </ButtonLink>
                  ) : null}

                  <ButtonLink
                    href="/#contact"
                    variant={project.project_url ? "outlineLight" : "primary"}
                    className="w-full sm:w-auto lg:w-full"
                  >
                    Start a similar job
                  </ButtonLink>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7 lg:col-start-6">
              {project.body ? (
                <Reveal delay={60}>
                  <div className="type-lead whitespace-pre-line text-graphite">
                    {project.body}
                  </div>
                </Reveal>
              ) : null}

              {images.length > 1 ? (
                <Reveal delay={110}>
                  <ul className="mt-10 grid grid-cols-2 gap-3">
                    {images.slice(1).map((src) => (
                      <li
                        key={src}
                        className="relative aspect-[4/3] overflow-hidden border border-ink/[0.09] bg-mist"
                      >
                        <Image
                          src={src}
                          alt=""
                          fill
                          sizes="(min-width: 1024px) 30vw, 45vw"
                          className="object-cover"
                        />
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ) : null}
            </div>
          </div>
        </div>
      </article>

      {others.length ? (
        <section
          className="section-y bg-mist"
          aria-labelledby="more-work-heading"
        >
          <div className="shell">
            <h2 id="more-work-heading" className="type-h3 text-ink">
              More work
            </h2>
            <ul className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-[4px] bg-ink/[0.09] outline outline-1 outline-ink/[0.09] sm:grid-cols-2 lg:grid-cols-3">
              {others.map((item) => (
                <ProjectCard key={item.id} project={item} />
              ))}
            </ul>
          </div>
        </section>
      ) : null}
    </>
  );
}
