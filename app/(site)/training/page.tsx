import type { Metadata } from "next";
import { GraduationCap } from "lucide-react";
import { CourseCard } from "@/components/CourseCard";
import { Contact } from "@/components/Contact";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { buildServiceOptions } from "@/lib/serviceOptions";
import { getCourses, getServices } from "@/lib/supabase/queries";
import { whatsappLink } from "@/lib/whatsapp";
import { site } from "@/data/site";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Training — Full-Stack Development & Online Marketing",
  description:
    "Practical, project-based training in Port Harcourt: full-stack web development and online marketing. Learn to build real applications and market a business online.",
  alternates: { canonical: "/training" },
};

const steps = [
  {
    step: "01",
    title: "Tell us where you're starting",
    description:
      "Complete beginner or already dabbling — we'll tell you honestly which course fits.",
  },
  {
    step: "02",
    title: "Pick a schedule",
    description:
      "In person at Aba Road, online, or a mix of both. Weekday and weekend options.",
  },
  {
    step: "03",
    title: "Build as you learn",
    description:
      "Every module ends in something you made, not just notes you took.",
  },
  {
    step: "04",
    title: "Finish with real work",
    description:
      "You leave with projects you can show, and people you can still ask for help.",
  },
];

export default async function TrainingPage() {
  const [courses, services] = await Promise.all([getCourses(), getServices()]);

  const enquiryLink = whatsappLink(
    `Hello ${site.shortName}, I'd like to ask about your training courses.`,
  );

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "Training" }]}
        eyebrow="Training"
        title="Learn to build it yourself."
        subtitle="Two practical courses, taught the way the work actually happens: hands on a keyboard, building real projects, from the first day."
      >
        <div className="mt-9 flex flex-wrap gap-3">
          <ButtonLink href="#courses" size="lg">
            See the courses
          </ButtonLink>
          <ButtonLink
            href={enquiryLink}
            external
            size="lg"
            variant="outlineLight"
          >
            Ask a question on WhatsApp
          </ButtonLink>
        </div>
      </PageHeader>

      {/* Courses */}
      <section id="courses" className="section-y bg-paper" aria-label="Courses">
        <div className="shell">
          {courses.length ? (
            <Reveal>
              <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-[4px] bg-ink/[0.09] outline outline-1 outline-ink/[0.09] lg:grid-cols-2">
                {courses.map((course) => (
                  <CourseCard key={course.id} course={course} />
                ))}
              </ul>
            </Reveal>
          ) : (
            <div className="flex flex-col items-center border border-ink/[0.09] px-6 py-24 text-center">
              <GraduationCap
                className="size-8 text-silver"
                strokeWidth={1.3}
                aria-hidden="true"
              />
              <h2 className="type-h3 mt-6 text-ink">No courses listed yet.</h2>
              <p className="type-body mt-3 max-w-sm text-graphite">
                Get in touch and we&rsquo;ll tell you what&rsquo;s running.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* How it works */}
      <section className="section-y bg-mist" aria-labelledby="how-heading">
        <div className="shell">
          <Reveal>
            <p className="type-eyebrow flex items-center gap-2.5 text-graphite">
              <span className="h-px w-6 bg-accent" aria-hidden="true" />
              How it works
            </p>
          </Reveal>

          <Reveal delay={70}>
            <h2 id="how-heading" className="type-h2 mt-5 max-w-2xl text-ink">
              No prior experience needed.
            </h2>
          </Reveal>

          <ol className="mt-14 grid grid-cols-1 sm:mt-20 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((item, index) => (
              <Reveal
                as="li"
                key={item.step}
                delay={index * 90}
                className="relative border-l border-ink/15 pb-11 pl-7 last:pb-0 md:border-l-0 md:border-t md:pb-14 md:pl-0 md:pr-10 md:pt-10 lg:pb-0"
              >
                <span
                  aria-hidden="true"
                  className="absolute left-[-4.5px] top-[0.4375rem] size-[9px] rounded-full bg-accent ring-4 ring-mist md:left-0 md:top-[-4.5px]"
                />
                <span className="block text-[0.75rem] tabular-nums tracking-[0.16em] text-silver">
                  {item.step}
                </span>
                <h3 className="type-h3 mt-3.5 max-w-[18ch] text-ink">
                  {item.title}
                </h3>
                <p className="type-body mt-3 max-w-[34ch] text-graphite">
                  {item.description}
                </p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <Contact serviceOptions={buildServiceOptions(services, courses)} />
    </>
  );
}
