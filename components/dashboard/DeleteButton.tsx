"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Trash2 } from "lucide-react";
import type { AdminResult } from "@/app/actions/admin";

interface DeleteButtonProps {
  id: string;
  action: (id: string) => Promise<AdminResult>;
  /** Shown in the confirmation step so nothing is deleted by a stray click. */
  label: string;
  redirectTo?: string;
}

export function DeleteButton({
  id,
  action,
  label,
  redirectTo,
}: DeleteButtonProps) {
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!confirming) {
    return (
      <button
        type="button"
        onClick={() => setConfirming(true)}
        className="inline-flex items-center gap-1.5 text-[0.8125rem] text-graphite transition-colors hover:text-[#a32424]"
      >
        <Trash2 className="size-[15px]" aria-hidden="true" />
        Delete
      </button>
    );
  }

  return (
    <span className="inline-flex flex-wrap items-center gap-3">
      <span className="text-[0.8125rem] text-ink">Delete “{label}”?</span>

      <button
        type="button"
        disabled={pending}
        onClick={async () => {
          setPending(true);
          setError(null);
          try {
            const result = await action(id);
            if (!result.ok) {
              setError(result.message ?? "Couldn't delete.");
              return;
            }
            if (redirectTo) router.push(redirectTo);
            router.refresh();
          } catch {
            setError("Couldn't delete.");
          } finally {
            setPending(false);
          }
        }}
        className="text-[0.8125rem] font-medium text-[#a32424] underline underline-offset-4 disabled:opacity-50"
      >
        {pending ? "Deleting…" : "Yes, delete"}
      </button>

      <button
        type="button"
        onClick={() => setConfirming(false)}
        className="text-[0.8125rem] text-graphite underline underline-offset-4"
      >
        Cancel
      </button>

      {error ? (
        <span role="alert" className="text-[0.8125rem] text-[#a32424]">
          {error}
        </span>
      ) : null}
    </span>
  );
}
