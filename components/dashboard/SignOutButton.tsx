"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { LogOut } from "lucide-react";
import { getBrowserSupabase } from "@/lib/supabase/client";

/** Standalone sign out, for screens that render outside the dashboard shell. */
export function SignOutButton() {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  return (
    <button
      type="button"
      disabled={pending}
      onClick={async () => {
        setPending(true);
        await getBrowserSupabase()?.auth.signOut();
        router.replace("/login");
        router.refresh();
      }}
      className="inline-flex h-11 items-center gap-2 rounded-full bg-ink px-5 text-[0.875rem] font-medium text-white transition-colors hover:bg-ink-raised disabled:opacity-50"
    >
      <LogOut className="size-4" aria-hidden="true" />
      {pending ? "Signing out…" : "Sign out"}
    </button>
  );
}
