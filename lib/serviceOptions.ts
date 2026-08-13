import type { ServiceOption } from "@/components/ContactForm";
import type { CourseRow, ServiceRow } from "@/lib/supabase/types";

/**
 * Options for the enquiry form's service picker, built from whatever is
 * currently published. Courses are prefixed so the owner can tell a training
 * enquiry from a repair one at a glance in the dashboard.
 */
export function buildServiceOptions(
  services: ServiceRow[],
  courses: CourseRow[] = [],
): ServiceOption[] {
  return [
    ...services.map((service) => ({
      value: service.slug,
      label: service.title,
    })),
    ...courses.map((course) => ({
      value: `training-${course.slug}`,
      label: `Training — ${course.title}`,
    })),
    { value: "other", label: "Something else / Not sure yet" },
  ];
}
