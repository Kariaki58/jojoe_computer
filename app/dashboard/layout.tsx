import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { DashboardNav } from "@/components/dashboard/DashboardNav";
import { SignOutButton } from "@/components/dashboard/SignOutButton";
import { LogoMark } from "@/components/ui/Logo";
import { getAdminSession } from "@/lib/supabase/auth";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const metadata: Metadata = {
  title: "Dashboard",
  robots: { index: false, follow: false },
};

export default async function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  /* Setup notice — shown before anything else so the screen is never blank. */
  if (!isSupabaseConfigured) {
    return <SetupNotice />;
  }

  const session = await getAdminSession();

  /* Nobody signed in — middleware normally catches this first. */
  if (!session) redirect("/login");

  /*
   * Signed in but not on the allowlist. This must NOT redirect to /login:
   * the middleware sends anyone with a session straight back here, so a
   * redirect would bounce forever. Say so plainly instead.
   */
  if (!session.isAdmin) {
    return <NoAccessNotice email={session.email} />;
  }

  return (
    <div className="min-h-svh bg-mist">
      <DashboardNav email={session.email} />

      <div className="mx-auto w-full max-w-[1400px] px-5 py-8 sm:px-8 lg:py-12">
        {children}
      </div>
    </div>
  );
}

function NoAccessNotice({ email }: { email: string }) {
  return (
    <main className="flex min-h-svh items-center justify-center bg-mist px-5 py-16">
      <div className="w-full max-w-lg border border-ink/[0.09] bg-paper p-8 sm:p-10">
        <LogoMark className="h-9 w-auto" />

        <h1 className="type-h3 mt-8 text-ink">
          This account can&rsquo;t open the dashboard.
        </h1>
        <p className="type-body mt-3 text-graphite">
          You&rsquo;re signed in as{" "}
          <span className="font-medium text-ink">{email}</span>, but that
          address isn&rsquo;t on the admin list.
        </p>

        <div className="mt-7 border-t border-ink/[0.09] pt-6">
          <p className="text-[0.875rem] font-medium text-ink">To fix it</p>
          <p className="mt-2 text-[0.875rem] leading-relaxed text-graphite">
            Run this in the Supabase SQL Editor, then reload:
          </p>
          <pre className="mt-3 overflow-x-auto rounded-[6px] bg-ink px-4 py-3 text-[0.75rem] leading-relaxed text-white/85">
            {`insert into public.admins (email)\nvalues ('${email}')\non conflict (email) do nothing;`}
          </pre>
          <p className="mt-4 text-[0.8125rem] leading-relaxed text-silver">
            If you expected this to work already, make sure
            supabase/06_fix_admins_policy.sql has been run — an earlier policy
            could stop the check finding your row.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-5">
          <SignOutButton />
          <Link
            href="/"
            className="text-[0.875rem] font-medium text-graphite underline underline-offset-4 transition-colors hover:text-ink"
          >
            Back to the website
          </Link>
        </div>
      </div>
    </main>
  );
}

function SetupNotice() {
  return (
    <main className="flex min-h-svh items-center justify-center bg-mist px-5 py-16">
      <div className="w-full max-w-lg border border-ink/[0.09] bg-paper p-8 sm:p-10">
        <LogoMark className="h-9 w-auto" />

        <h1 className="type-h3 mt-8 text-ink">Connect Supabase to continue.</h1>
        <p className="type-body mt-3 text-graphite">
          The dashboard needs a database. The public website works without one —
          it falls back to the built-in content.
        </p>

        <ol className="mt-7 space-y-3 border-t border-ink/[0.09] pt-6 text-[0.875rem] leading-relaxed text-graphite">
          <li>
            <span className="font-medium text-ink">1.</span> Create a project at
            supabase.com.
          </li>
          <li>
            <span className="font-medium text-ink">2.</span> Run the four SQL
            files in <code className="text-ink">supabase/</code>, in order.
          </li>
          <li>
            <span className="font-medium text-ink">3.</span> Copy{" "}
            <code className="text-ink">.env.example</code> to{" "}
            <code className="text-ink">.env.local</code> and fill in the three
            Supabase values.
          </li>
          <li>
            <span className="font-medium text-ink">4.</span> Restart the dev
            server, then sign up at <code className="text-ink">/login</code>.
          </li>
        </ol>

        <Link
          href="/"
          className="mt-8 inline-block text-[0.875rem] font-medium text-accent underline underline-offset-4"
        >
          Back to the website
        </Link>
      </div>
    </main>
  );
}
