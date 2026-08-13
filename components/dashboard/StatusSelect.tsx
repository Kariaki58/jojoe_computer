"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { AdminResult } from "@/app/actions/admin";

interface StatusSelectProps {
  id: string;
  value: string;
  options: { value: string; label: string }[];
  action: (id: string, status: string) => Promise<AdminResult>;
}

export function StatusSelect({
  id,
  value,
  options,
  action,
}: StatusSelectProps) {
  const router = useRouter();
  const [current, setCurrent] = useState(value);
  const [pending, setPending] = useState(false);

  return (
    <select
      value={current}
      disabled={pending}
      aria-label="Status"
      onChange={async (event) => {
        const next = event.target.value;
        const previous = current;

        setCurrent(next);
        setPending(true);

        const result = await action(id, next);
        setPending(false);

        if (!result.ok) {
          setCurrent(previous);
          return;
        }
        router.refresh();
      }}
      className="rounded-full border border-ink/[0.14] bg-paper px-3 py-1.5 text-[0.75rem] font-medium text-ink outline-none transition-colors focus:border-accent disabled:opacity-60"
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}
