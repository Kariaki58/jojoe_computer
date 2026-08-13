import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  Check,
  Clock,
  GraduationCap,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { formatPrice } from "@/lib/format";
import { getCourseBySlug, getCourses } from "@/lib/supabase/queries";
import { whatsappLink } from "@/lib/whatsapp";
import { site, telHref } from "@/data/site";

export const revalidate = 60;

interface CoursePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: CoursePageProps): Promise<Metadata> {
  const { slug } = await params;
  const course = await getCourseBySlug(slug);

  if (!course) return { title: "Course not found" };

  return {
    title: `${course.title} — Training`,
    description: course.summary,
    alternates: { canonical: `/training/${course.slug}` },
    openGraph: course.image_url
      ? { images: [{ url: course.image_url }] }
      : undefined,
  };
}

export default async function CoursePage({ params }: CoursePageProps) {
  const { slug } = await params;
  const course = await getCourseBySlug(slug);

  if (!course) notFound();

  const others = (await getCourses()).filter(
    (item) => item.slug !== course.slug,
  );

  const enrolLink = whatsappLink(
    `Hello ${site.shortName}, I'd like to enrol on the ${course.title} course.`,
  );

  return (
    <>
      <PageHeader
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Training", href: "/training" },
          { label: course.title },
        ]}
        eyebrow="Training"
        title={course.title}
        subtitle={course.summary}
      />

      <section className="section-y bg-paper" aria-label={course.title}>
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Outline */}
            <div className="lg:col-span-7">
              {course.image_url ? (
                <Reveal>
                  <div className="relative mb-12 aspect-[16/9] overflow-hidden border border-ink/[0.09] bg-mist">
                    <Image
                      src={course.image_url}
                      alt={course.title}
                      fill
                      priority
                      sizes="(min-width: 1024px) 58vw, 92vw"
                      className="object-cover"
                    />
                  </div>
                </Reveal>
              ) : null}

              {course.description ? (
                <Reveal>
                  <p className="type-lead whitespace-pre-line text-graphite">
                    {course.description}
                  </p>
                </Reveal>
              ) : null}

              {course.outline.length ? (
                <Reveal delay={70}>
                  <div className="mt-12">
                    <h2 className="type-h3 text-ink">
                      What you&rsquo;ll cover
                    </h2>
                    <ul className="mt-7 border-t border-ink/[0.09]">
                      {course.outline.map((item, index) => (
                        <li
                          key={item}
                          className="flex items-start gap-4 border-b border-ink/[0.09] py-5"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-0.5 text-[0.75rem] tabular-nums tracking-[0.14em] text-silver"
                          >
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span className="text-[1rem] leading-relaxed tracking-[-0.012em] text-ink/85">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ) : null}
            </div>

            {/* Enrol panel */}
            <div className="lg:col-span-5">
              <Reveal delay={60}>
                <div className="border border-ink/[0.09] bg-mist p-7 lg:sticky lg:top-28 lg:p-8">
                  <p className="text-[2rem] font-semibold tabular-nums tracking-[-0.03em] text-ink">
                    {formatPrice(course.price)}
                  </p>

                  <dl className="mt-7 border-t border-ink/[0.09]">
                    <Detail
                      icon={
                        <GraduationCap
                          className="size-[15px]"
                          strokeWidth={1.7}
                        />
                      }
                      label="Level"
                      value={course.level}
                    />
                    <Detail
                      icon={
                        <MapPin className="size-[15px]" strokeWidth={1.7} />
                      }
                      label="Format"
                      value={course.format}
                    />
                    {course.duration ? (
                      <Detail
                        icon={
                          <Clock className="size-[15px]" strokeWidth={1.7} />
                        }
                        label="Duration"
                        value={course.duration}
                      />
                    ) : null}
                  </dl>

                  <div className="mt-7 flex flex-col gap-3">
                    <ButtonLink
                      href={enrolLink}
                      external
                      size="lg"
                      className="w-full"
                    >
                      <MessageCircle
                        className="size-[17px]"
                        aria-hidden="true"
                      />
                      Enrol on WhatsApp
                    </ButtonLink>

                    <ButtonLink
                      href="/#contact"
                      size="lg"
                      variant="outlineLight"
                      className="w-full"
                    >
                      Send an enquiry
                    </ButtonLink>
                  </div>

                  <p className="mt-5 text-[0.8125rem] leading-relaxed text-graphite">
                    Prefer to talk it through? Call{" "}
                    <a
                      href={telHref}
                      className="font-medium text-ink underline underline-offset-4 transition-colors hover:text-accent"
                    >
                      {site.phoneDisplay}
                    </a>
                    , or come to {site.address.street}, {site.address.area}.
                  </p>

                  <ul className="mt-7 border-t border-ink/[0.09] pt-5">
                    {[
                      "Taught on real projects",
                      "Beginners welcome",
                      "Ask questions after the course ends",
                    ].map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 py-1.5 text-[0.875rem] text-graphite"
                      >
                        <Check
                          className="size-[15px] shrink-0 text-accent"
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {others.length ? (
        <section className="section-y bg-mist" aria-labelledby="other-courses">
          <div className="shell">
            <h2 id="other-courses" className="type-h3 text-ink">
              Other courses
            </h2>

            <ul className="mt-8 border-t border-ink/[0.09]">
              {others.map((item) => (
                <li key={item.id} className="border-b border-ink/[0.09]">
                  <a
                    href={`/training/${item.slug}`}
                    className="group flex flex-wrap items-center justify-between gap-4 py-6"
                  >
                    <span className="min-w-0">
                      <span className="block text-[1.0625rem] font-medium tracking-[-0.02em] text-ink transition-colors group-hover:text-accent">
                        {item.title}
                      </span>
                      <span className="mt-1 block max-w-xl text-[0.875rem] leading-relaxed text-graphite">
                        {item.summary}
                      </span>
                    </span>
                    <span className="text-[0.8125rem] tabular-nums text-graphite">
                      {formatPrice(item.price)}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
    </>
  );
}

function Detail({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-ink/[0.09] py-3.5">
      <dt className="flex items-center gap-2.5 text-[0.875rem] text-graphite">
        <span className="text-accent" aria-hidden="true">
          {icon}
        </span>
        {label}
      </dt>
      <dd className="text-right text-[0.875rem] font-medium text-ink">
        {value}
      </dd>
    </div>
  );
}
