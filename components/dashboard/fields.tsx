import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Shared form primitives for the dashboard. Plain, dense, unfussy. */

export const controlClass =
  "w-full rounded-[8px] border border-ink/[0.14] bg-paper px-3.5 py-2.5 text-[0.9375rem] text-ink " +
  "outline-none transition-colors placeholder:text-silver focus:border-accent " +
  "disabled:bg-mist disabled:text-graphite";

interface FieldProps {
  label: string;
  htmlFor?: string;
  hint?: string;
  children: ReactNode;
  className?: string;
}

export function Field({
  label,
  htmlFor,
  hint,
  children,
  className,
}: FieldProps) {
  return (
    <div className={className}>
      <label
        htmlFor={htmlFor}
        className="block text-[0.8125rem] font-medium text-ink"
      >
        {label}
      </label>
      <div className="mt-2">{children}</div>
      {hint ? (
        <p className="mt-1.5 text-[0.75rem] leading-relaxed text-silver">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

interface ToggleProps {
  name: string;
  label: string;
  hint?: string;
  defaultChecked?: boolean;
}

export function Toggle({ name, label, hint, defaultChecked }: ToggleProps) {
  return (
    <label className="flex cursor-pointer items-start gap-3 rounded-[8px] border border-ink/[0.12] p-3.5 transition-colors hover:border-ink/25">
      <input
        type="checkbox"
        name={name}
        defaultChecked={defaultChecked}
        className="mt-0.5 size-4 accent-[var(--color-accent)]"
      />
      <span>
        <span className="block text-[0.875rem] font-medium text-ink">
          {label}
        </span>
        {hint ? (
          <span className="mt-0.5 block text-[0.75rem] leading-relaxed text-graphite">
            {hint}
          </span>
        ) : null}
      </span>
    </label>
  );
}

export function FormError({ message }: { message?: string | null }) {
  if (!message) return null;
  return (
    <p
      role="alert"
      className="rounded-[8px] border border-[#e0b4b4] bg-[#fdf3f3] px-4 py-3 text-[0.8125rem] text-[#a32424]"
    >
      {message}
    </p>
  );
}

const statusStyles: Record<string, string> = {
  new: "bg-accent/10 text-accent",
  in_progress: "bg-[#fff4e5] text-[#9a5b00]",
  confirmed: "bg-[#fff4e5] text-[#9a5b00]",
  closed: "bg-ink/[0.06] text-graphite",
  fulfilled: "bg-[#e8f6ee] text-[#1c6b3f]",
  cancelled: "bg-ink/[0.06] text-graphite",
  published: "bg-[#e8f6ee] text-[#1c6b3f]",
  draft: "bg-ink/[0.06] text-graphite",
};

export function Badge({
  status,
  children,
}: {
  status: string;
  children: ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-[0.6875rem] font-medium uppercase tracking-[0.06em]",
        statusStyles[status] ?? "bg-ink/[0.06] text-graphite",
      )}
    >
      {children}
    </span>
  );
}
