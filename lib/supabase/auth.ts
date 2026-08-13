import "server-only";

import {
  createAdminSupabase,
  createServerSupabase,
} from "@/lib/supabase/server";

export interface AdminSession {
  userId: string;
  email: string;
  isAdmin: boolean;
}

/**
 * Resolves the signed-in user and whether they are an admin.
 *
 * The membership lookup deliberately uses the secret-key client rather than the
 * user's own session: this check decides access, so it must not depend on a
 * Row Level Security policy on public.admins being correct. (An earlier
 * self-referential policy there failed with a recursion error, which silently
 * turned every admin into a non-admin — see supabase/06_fix_admins_policy.sql.)
 *
 * Returns null only when nobody is signed in.
 */
export async function getAdminSession(): Promise<AdminSession | null> {
  const supabase = await createServerSupabase();
  if (!supabase) return null;

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user?.email) return null;

  const admin = createAdminSupabase();

  // No secret key configured: fall back to the user's own session, which works
  // once the policy in 06_fix_admins_policy.sql has been applied.
  const client = admin ?? supabase;

  const { data, error } = await client
    .from("admins")
    .select("email")
    .eq("email", user.email)
    .maybeSingle();

  if (error) {
    console.error("[auth] admins lookup failed", error);
  }

  return {
    userId: user.id,
    email: user.email,
    isAdmin: Boolean(data),
  };
}

/** Throws unless the caller is a signed-in admin. Use at the top of every action. */
export async function requireAdmin(): Promise<AdminSession> {
  const session = await getAdminSession();
  if (!session?.isAdmin) {
    throw new Error("Not authorised.");
  }
  return session;
}
