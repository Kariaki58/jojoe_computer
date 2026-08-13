/**
 * Environment plumbing for Supabase.
 *
 * Every value is optional on purpose: with nothing configured the site still
 * renders, using the built-in content in data/. That means the marketing site
 * can go live before the database exists, and a database outage degrades to
 * the seed content rather than a 500.
 */

export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() ?? "";

/** Public key — safe in the browser, constrained by RLS. */
export const supabaseAnonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() ?? "";

/** Secret key — server only. Never import this into a client component. */
export const supabaseSecretKey =
  process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() ?? "";

/** True when the public side (reads, auth) can talk to Supabase. */
export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

/** True when server-side writes (dashboard, form submissions) are possible. */
export const isSupabaseAdminConfigured = Boolean(
  supabaseUrl && supabaseSecretKey,
);

export const MEDIA_BUCKET = "media";
