"use client";

import { ChevronDown, Plus } from "lucide-react";
import {
  deleteService,
  deleteTestimonial,
  saveService,
  saveTestimonial,
} from "@/app/actions/admin";
import { DeleteButton } from "@/components/dashboard/DeleteButton";
import { RecordForm } from "@/components/dashboard/RecordForm";
import { Field, Toggle, controlClass } from "@/components/dashboard/fields";
import { SERVICE_ICON_KEYS } from "@/lib/icons";
import type { ServiceRow, TestimonialRow } from "@/lib/supabase/types";

/**
 * Services and testimonials are short records, so they're edited in place
 * inside disclosure rows rather than on their own pages.
 */

function Disclosure({
  summary,
  meta,
  children,
  defaultOpen,
}: {
  summary: string;
  meta?: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  return (
    <details
      open={defaultOpen}
      className="group border-b border-ink/[0.07] last:border-b-0"
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-4 hover:bg-mist/60 [&::-webkit-details-marker]:hidden">
        <span className="min-w-0">
          <span className="block truncate text-[0.9375rem] font-medium text-ink">
            {summary}
          </span>
          {meta ? (
            <span className="mt-0.5 block truncate text-[0.75rem] text-silver">
              {meta}
            </span>
          ) : null}
        </span>
        <ChevronDown
          className="size-4 shrink-0 text-silver transition-transform duration-300 group-open:rotate-180"
          aria-hidden="true"
        />
      </summary>

      <div className="border-t border-ink/[0.07] bg-mist/40 p-5">
        {children}
      </div>
    </details>
  );
}

export function ServiceEditor({ service }: { service?: ServiceRow }) {
  return (
    <RecordForm
      action={saveService}
      submitLabel={service ? "Save changes" : "Add service"}
      footer={
        service ? (
          <DeleteButton
            id={service.id}
            action={deleteService}
            label={service.title}
          />
        ) : null
      }
    >
      {service ? <input type="hidden" name="id" value={service.id} /> : null}

      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Title" htmlFor={`title-${service?.id ?? "new"}`}>
          <input
            id={`title-${service?.id ?? "new"}`}
            name="title"
            defaultValue={service?.title}
            className={controlClass}
          />
        </Field>

        <Field
          label="Web address (slug)"
          htmlFor={`slug-${service?.id ?? "new"}`}
          hint="Leave blank to generate from the title."
        >
          <input
            id={`slug-${service?.id ?? "new"}`}
            name="slug"
            defaultValue={service?.slug}
            className={controlClass}
          />
        </Field>

        <Field
          label="Description"
          htmlFor={`description-${service?.id ?? "new"}`}
          className="md:col-span-2"
        >
          <textarea
            id={`description-${service?.id ?? "new"}`}
            name="description"
            rows={2}
            defaultValue={service?.description}
            className={`${controlClass} resize-y`}
          />
        </Field>

        <Field
          label="Highlights"
          htmlFor={`highlights-${service?.id ?? "new"}`}
          hint="One per line. Shown as small tags on the card."
          className="md:col-span-2"
        >
          <textarea
            id={`highlights-${service?.id ?? "new"}`}
            name="highlights"
            rows={3}
            defaultValue={service?.highlights.join("\n") ?? ""}
            className={`${controlClass} resize-y`}
          />
        </Field>

        <Field label="Icon" htmlFor={`icon-${service?.id ?? "new"}`}>
          <select
            id={`icon-${service?.id ?? "new"}`}
            name="icon"
            defaultValue={service?.icon ?? "wrench"}
            className={controlClass}
          >
            {SERVICE_ICON_KEYS.map((key) => (
              <option key={key} value={key}>
                {key}
              </option>
            ))}
          </select>
        </Field>

        <Field
          label="Sort order"
          htmlFor={`sort-${service?.id ?? "new"}`}
          hint="Lower numbers appear first."
        >
          <input
            id={`sort-${service?.id ?? "new"}`}
            name="sort_order"
            inputMode="numeric"
            defaultValue={service?.sort_order ?? 100}
            className={controlClass}
          />
        </Field>

        <div className="md:col-span-2">
          <Toggle
            name="published"
            label="Published"
            hint="Shown on the website and in the enquiry form's service list."
            defaultChecked={service?.published ?? true}
          />
        </div>
      </div>
    </RecordForm>
  );
}

export function TestimonialEditor({
  testimonial,
}: {
  testimonial?: TestimonialRow;
}) {
  const key = testimonial?.id ?? "new";

  return (
    <RecordForm
      action={saveTestimonial}
      submitLabel={testimonial ? "Save changes" : "Add testimonial"}
      footer={
        testimonial ? (
          <DeleteButton
            id={testimonial.id}
            action={deleteTestimonial}
            label={testimonial.name}
          />
        ) : null
      }
    >
      {testimonial ? (
        <input type="hidden" name="id" value={testimonial.id} />
      ) : null}

      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Quote" htmlFor={`quote-${key}`} className="md:col-span-2">
          <textarea
            id={`quote-${key}`}
            name="quote"
            rows={3}
            defaultValue={testimonial?.quote}
            className={`${controlClass} resize-y`}
          />
        </Field>

        <Field label="Customer name" htmlFor={`name-${key}`}>
          <input
            id={`name-${key}`}
            name="name"
            defaultValue={testimonial?.name}
            className={controlClass}
          />
        </Field>

        <Field
          label="Context"
          htmlFor={`context-${key}`}
          hint="e.g. Laptop repair, October 2026"
        >
          <input
            id={`context-${key}`}
            name="context"
            defaultValue={testimonial?.context ?? ""}
            className={controlClass}
          />
        </Field>

        <Field label="Rating" htmlFor={`rating-${key}`}>
          <select
            id={`rating-${key}`}
            name="rating"
            defaultValue={String(testimonial?.rating ?? 5)}
            className={controlClass}
          >
            {[5, 4, 3, 2, 1].map((value) => (
              <option key={value} value={value}>
                {value} star{value === 1 ? "" : "s"}
              </option>
            ))}
          </select>
        </Field>

        <Field
          label="Sort order"
          htmlFor={`t-sort-${key}`}
          hint="Lower numbers appear first."
        >
          <input
            id={`t-sort-${key}`}
            name="sort_order"
            inputMode="numeric"
            defaultValue={testimonial?.sort_order ?? 100}
            className={controlClass}
          />
        </Field>

        <div className="space-y-3 md:col-span-2">
          <Toggle
            name="published"
            label="Published"
            defaultChecked={testimonial?.published ?? true}
          />
          <Toggle
            name="is_sample"
            label="This is a sample, not a real review"
            hint="While any testimonial is marked as a sample, the website shows a disclaimer. Untick only for genuine, permission-granted feedback."
            defaultChecked={testimonial?.is_sample ?? true}
          />
        </div>
      </div>
    </RecordForm>
  );
}

export function AddNew({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <details className="group rounded-[6px] border border-dashed border-ink/[0.18] bg-paper">
      <summary className="flex cursor-pointer list-none items-center gap-2 p-4 text-[0.875rem] font-medium text-ink hover:bg-mist/60 [&::-webkit-details-marker]:hidden">
        <Plus
          className="size-4 text-accent transition-transform duration-300 group-open:rotate-45"
          aria-hidden="true"
        />
        {label}
      </summary>
      <div className="border-t border-ink/[0.07] p-5">{children}</div>
    </details>
  );
}

export { Disclosure };
