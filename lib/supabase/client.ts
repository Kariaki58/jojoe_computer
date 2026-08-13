"use client";

import { createBrowserClient } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";
import {
  isSupabaseConfigured,
  supabaseAnonKey,
  supabaseUrl,
} from "@/lib/supabase/config";

let cached: SupabaseClient | null = null;

/**
 * Browser client, used only for authentication (sign in / sign out).
 * All data writes go through Server Actions — nothing in the browser holds a
 * key that can write.
 */
export function getBrowserSupabase(): SupabaseClient | null {
  if (!isSupabaseConfigured) return null;
  if (!cached) {
    cached = createBrowserClient(supabaseUrl, supabaseAnonKey);
  }
  return cached;
}
