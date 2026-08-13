import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, GraduationCap, MapPin } from "lucide-react";
import { formatPrice } from "@/lib/format";
import type { CourseRow } from "@/lib/supabase/types";

export function CourseCard({ course }: { course: CourseRow }) {
  return (
    <li className="group relative flex flex-col bg-paper">
      {course.image_url ? (
        <Link
          href={`/training/${course.slug}`}
          className="relative block aspect-[16/10] overflow-hidden bg-mist"
        >
          <Image
            src={course.image_url}
            alt={course.title}
            fill
            sizes="(min-width: 1024px) 45vw, 92vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        </Link>
      ) : null}

      <div className="flex flex-1 flex-col p-8 lg:p-10">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <span className="flex items-center gap-1.5 text-[0.75rem] text-graphite">
            <GraduationCap
              className="size-[15px] text-accent"
              strokeWidth={1.7}
              aria-hidden="true"
            />
            {course.level}
          </span>
          <span className="flex items-center gap-1.5 text-[0.75rem] text-graphite">
            <MapPin
              className="size-[14px] text-accent"
              strokeWidth={1.7}
              aria-hidden="true"
            />
            {course.format}
          </span>
          {course.duration ? (
            <span className="flex items-center gap-1.5 text-[0.75rem] text-graphite">
              <Clock
                className="size-[14px] text-accent"
                strokeWidth={1.7}
                aria-hidden="true"
              />
              {course.duration}
            </span>
          ) : null}
        </div>

        <h3 className="type-h3 mt-5 text-ink">
          <Link
            href={`/training/${course.slug}`}
            className="after:absolute after:inset-0 after:content-['']"
          >
            {course.title}
          </Link>
        </h3>

        <p className="type-body mt-3 max-w-[46ch] text-graphite">
          {course.summary}
        </p>

        {course.outline.length ? (
          <ul className="mt-6 border-t border-ink/[0.09] pt-5">
            {course.outline.slice(0, 3).map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 py-1.5 text-[0.875rem] leading-snug text-graphite"
              >
                <span
                  aria-hidden="true"
                  className="mt-[0.4375rem] size-1 shrink-0 rounded-full bg-accent"
                />
                {item}
              </li>
            ))}
            {course.outline.length > 3 ? (
              <li className="py-1.5 pl-6 text-[0.8125rem] text-silver">
                + {course.outline.length - 3} more modules
              </li>
            ) : null}
          </ul>
        ) : null}

        <div className="mt-auto flex items-center justify-between gap-4 pt-8">
          <span className="text-[1.0625rem] font-semibold tabular-nums tracking-[-0.02em] text-ink">
            {formatPrice(course.price)}
          </span>
          <span className="flex items-center gap-2 text-[0.8125rem] font-medium text-ink transition-colors duration-300 group-hover:text-accent">
            Course details
            <ArrowRight
              className="size-[15px] transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </span>
        </div>
      </div>
    </li>
  );
}
