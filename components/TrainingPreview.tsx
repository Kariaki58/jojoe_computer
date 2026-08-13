import Link from "next/link";
import { ArrowRight, GraduationCap } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import type { CourseRow } from "@/lib/supabase/types";

/**
 * Homepage teaser for the training side of the business. Deliberately quiet:
 * one dark band, the course names, and a way through to the detail.
 */
export function TrainingPreview({ courses }: { courses: CourseRow[] }) {
  if (!courses.length) return null;

  return (
    <section
      id="training"
      className="on-dark relative isolate overflow-hidden bg-ink"
      aria-labelledby="training-heading"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute inset-0 grid-field opacity-60 mask-fade" />
        <div className="absolute left-1/2 top-0 h-[30rem] w-[52rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(15,98,254,0.16),transparent)]" />
      </div>

      <div className="shell section-y">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="type-eyebrow flex items-center gap-2.5 text-silver">
                <span className="h-px w-6 bg-accent" aria-hidden="true" />
                Training
              </p>
            </Reveal>

            <Reveal delay={70}>
              <h2 id="training-heading" className="type-h2 mt-5 text-white">
                Learn to build it yourself.
              </h2>
            </Reveal>

            <Reveal delay={130}>
              <p className="type-lead mt-6 max-w-md text-white/60">
                We teach the two skills people ask us for most: building for the
                web, and getting a business found online. Practical, hands-on,
                and taught on real projects.
              </p>
            </Reveal>

            <Reveal delay={190}>
              <Link
                href="/training"
                className="group mt-9 inline-flex h-[3.25rem] items-center gap-2 rounded-full bg-white px-7 text-[0.9688rem] font-medium tracking-[-0.01em] text-ink transition-all duration-300 hover:bg-white/90 active:scale-[0.98]"
              >
                Explore training
                <ArrowRight
                  className="size-[17px] transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </Reveal>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <ul>
              {courses.map((course, index) => (
                <Reveal
                  as="li"
                  key={course.id}
                  delay={index * 90}
                  className="border-t border-white/[0.1] last:border-b"
                >
                  <Link
                    href={`/training/${course.slug}`}
                    className="group flex items-start gap-5 py-7"
                  >
                    <span
                      aria-hidden="true"
                      className="flex size-11 shrink-0 items-center justify-center rounded-[10px] border border-white/[0.12] text-white/70 transition-colors duration-300 group-hover:border-accent/50 group-hover:text-accent"
                    >
                      <GraduationCap
                        className="size-[18px]"
                        strokeWidth={1.6}
                      />
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="block text-[1.0625rem] font-medium tracking-[-0.02em] text-white">
                        {course.title}
                      </span>
                      <span className="mt-2 block text-[0.875rem] leading-relaxed text-white/50">
                        {course.summary}
                      </span>
                      <span className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.75rem] text-white/35">
                        <span>{course.level}</span>
                        <span>{course.format}</span>
                        {course.duration ? (
                          <span>{course.duration}</span>
                        ) : null}
                      </span>
                    </span>

                    <ArrowRight
                      className="mt-3 size-[17px] shrink-0 text-white/25 transition-all duration-300 group-hover:translate-x-1 group-hover:text-white"
                      aria-hidden="true"
                    />
                  </Link>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
