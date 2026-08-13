import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { LoginForm } from "@/components/dashboard/LoginForm";
import { LogoLockup } from "@/components/ui/Logo";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const metadata: Metadata = {
  title: "Sign in",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <main className="flex min-h-svh flex-col bg-mist">
      <div className="shell flex flex-1 items-center justify-center py-16">
        <div className="w-full max-w-[26rem]">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 text-[0.8125rem] text-graphite transition-colors hover:text-ink"
          >
            <ArrowLeft
              className="size-[15px] transition-transform duration-300 group-hover:-translate-x-1"
              aria-hidden="true"
            />
            Back to the website
          </Link>

          <div className="mt-8 border border-ink/[0.09] bg-paper p-8 sm:p-10">
            <LogoLockup className="h-8 w-auto" />

            <h1 className="type-h3 mt-8 text-ink">Dashboard sign in</h1>
            <p className="type-body mt-2 text-graphite">
              For JoJoe Computer Services staff.
            </p>

            {isSupabaseConfigured ? (
              // LoginForm reads ?next= with useSearchParams, which opts the
              // page out of static rendering unless it sits behind Suspense.
              <Suspense fallback={<FormSkeleton />}>
                <LoginForm />
              </Suspense>
            ) : (
              <div className="mt-8 rounded-[10px] border border-ink/[0.12] bg-mist p-5">
                <p className="text-[0.875rem] font-medium text-ink">
                  Supabase isn&rsquo;t connected yet.
                </p>
                <p className="mt-2 text-[0.8125rem] leading-relaxed text-graphite">
                  Add <code className="text-ink">NEXT_PUBLIC_SUPABASE_URL</code>{" "}
                  and{" "}
                  <code className="text-ink">
                    NEXT_PUBLIC_SUPABASE_ANON_KEY
                  </code>{" "}
                  to <code className="text-ink">.env.local</code>, run the files
                  in <code className="text-ink">supabase/</code>, then restart
                  the dev server.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

function FormSkeleton() {
  return (
    <div className="mt-8 space-y-3" aria-hidden="true">
      <div className="h-[4.5rem] rounded-[10px] bg-mist" />
      <div className="h-[4.5rem] rounded-[10px] bg-mist" />
      <div className="mt-6 h-[3.25rem] rounded-full bg-mist" />
    </div>
  );
}
