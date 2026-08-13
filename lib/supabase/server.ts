import "server-only";

import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import {
  isSupabaseAdminConfigured,
  isSupabaseConfigured,
  supabaseAnonKey,
  supabaseSecretKey,
  supabaseUrl,
} from "@/lib/supabase/config";

/**
 * Request-scoped client that carries the signed-in user's session.
 * Use for reads and for anything that must respect Row Level Security.
 */
export async function createServerSupabase(): Promise<SupabaseClient | null> {
  if (!isSupabaseConfigured) return null;

  const cookieStore = await cookies();

  return createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, options);
          });
        } catch {
          // Called from a Server Component, where cookies are read-only.
          // middleware.ts refreshes the session, so this is safe to ignore.
        }
      },
    },
  });
}

/**
 * Cookie-free public client.
 *
 * Public content is identical for everyone, so reading it must not touch
 * cookies() — that would opt every marketing page out of static generation.
 * Row Level Security still applies: with the public key it can only see rows
 * where published = true.
 */
export function createPublicSupabase(): SupabaseClient | null {
  if (!isSupabaseConfigured) return null;

  return createClient(supabaseUrl, supabaseAnonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

/**
 * Secret-key client. Bypasses Row Level Security entirely, so callers MUST
 * establish that the request is authorised first — see requireAdmin().
 */
export function createAdminSupabase(): SupabaseClient | null {
  if (!isSupabaseAdminConfigured) return null;

  return createClient(supabaseUrl, supabaseSecretKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
