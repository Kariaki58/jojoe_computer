"use client";

import { useState, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { getBrowserSupabase } from "@/lib/supabase/client";

type Mode = "signin" | "signup";

const inputClass =
  "w-full rounded-[10px] border border-ink/[0.14] px-4 py-3 text-[0.9375rem] text-ink outline-none " +
  "transition-colors placeholder:text-silver focus:border-accent";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = searchParams.get("next") ?? "/dashboard";

  const [mode, setMode] = useState<Mode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setNotice(null);

    const supabase = getBrowserSupabase();
    if (!supabase) {
      setError("Supabase isn't configured.");
      return;
    }

    setPending(true);

    try {
      if (mode === "signup") {
        const { error: signUpError } = await supabase.auth.signUp({
          email,
          password,
        });
        if (signUpError) throw signUpError;

        setNotice(
          "Account created. If email confirmation is on, confirm the address, then sign in.",
        );
        setMode("signin");
        return;
      }

      const { error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (signInError) throw signInError;

      router.replace(next);
      router.refresh();
    } catch (caught) {
      setError(
        caught instanceof Error
          ? caught.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setPending(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mt-8" noValidate>
      <div className="space-y-3">
        <div>
          <label
            htmlFor="login-email"
            className="type-eyebrow block text-graphite"
          >
            Email
          </label>
          <input
            id="login-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            className={`${inputClass} mt-2`}
          />
        </div>

        <div>
          <label
            htmlFor="login-password"
            className="type-eyebrow block text-graphite"
          >
            Password
          </label>
          <input
            id="login-password"
            type="password"
            autoComplete={
              mode === "signup" ? "new-password" : "current-password"
            }
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="••••••••"
            className={`${inputClass} mt-2`}
          />
        </div>
      </div>

      {error ? (
        <p
          role="alert"
          className="mt-4 rounded-[10px] border border-[#e0b4b4] bg-[#fdf3f3] px-4 py-3 text-[0.8125rem] text-[#a32424]"
        >
          {error}
        </p>
      ) : null}

      {notice ? (
        <p
          role="status"
          className="mt-4 rounded-[10px] border border-accent/25 bg-accent-tint px-4 py-3 text-[0.8125rem] text-accent-deep"
        >
          {notice}
        </p>
      ) : null}

      <Button
        type="submit"
        size="lg"
        disabled={pending}
        className="mt-6 w-full"
      >
        {pending
          ? "Please wait…"
          : mode === "signup"
            ? "Create account"
            : "Sign in"}
      </Button>

      <button
        type="button"
        onClick={() => {
          setMode(mode === "signup" ? "signin" : "signup");
          setError(null);
          setNotice(null);
        }}
        className="mt-5 w-full text-center text-[0.8125rem] text-graphite underline underline-offset-4 transition-colors hover:text-ink"
      >
        {mode === "signup"
          ? "Already have an account? Sign in"
          : "First time here? Create your account"}
      </button>

      <p className="mt-6 text-center text-[0.75rem] leading-relaxed text-silver">
        Your email must already be listed in the admins table — see
        supabase/README.md.
      </p>
    </form>
  );
}
