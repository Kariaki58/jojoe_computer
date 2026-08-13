"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { FormError } from "@/components/dashboard/fields";
import type { AdminResult } from "@/app/actions/admin";

interface RecordFormProps {
  action: (form: FormData) => Promise<AdminResult>;
  /** Where to go after a successful save. Omit to stay put and refresh. */
  redirectTo?: string;
  submitLabel?: string;
  children: ReactNode;
  footer?: ReactNode;
}

/**
 * Wraps a Server Action so save errors appear inline instead of throwing, and
 * a successful save refreshes the surrounding server-rendered list.
 */
export function RecordForm({
  action,
  redirectTo,
  submitLabel = "Save",
  children,
  footer,
}: RecordFormProps) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setSaved(false);
    setPending(true);

    try {
      const result = await action(new FormData(event.currentTarget));

      if (!result.ok) {
        setError(result.message ?? "Couldn't save. Please try again.");
        return;
      }

      if (redirectTo) {
        router.push(redirectTo);
        router.refresh();
        return;
      }

      setSaved(true);
      router.refresh();
      window.setTimeout(() => setSaved(false), 2500);
    } catch (caught) {
      setError(
        caught instanceof Error && caught.message === "Not authorised."
          ? "Your session expired. Sign in again."
          : "Couldn't save. Please try again.",
      );
    } finally {
      setPending(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      {children}

      <div className="mt-8 space-y-4">
        <FormError message={error} />

        <div className="flex flex-wrap items-center gap-4">
          <Button type="submit" disabled={pending}>
            {pending ? "Saving…" : submitLabel}
          </Button>

          {saved ? (
            <span role="status" className="text-[0.8125rem] text-[#1c6b3f]">
              Saved.
            </span>
          ) : null}

          {footer}
        </div>
      </div>
    </form>
  );
}
