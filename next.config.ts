import type { NextConfig } from "next";

/**
 * Product and project images live in Supabase Storage, so next/image needs to
 * trust that host. The hostname is derived from the configured project URL —
 * nothing is allowed that isn't explicitly set in the environment.
 */
function supabaseImagePattern() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  if (!url) return [];

  try {
    const { hostname } = new URL(url);
    return [
      {
        protocol: "https" as const,
        hostname,
        pathname: "/storage/v1/object/public/**",
      },
    ];
  } catch {
    console.warn("[next.config] NEXT_PUBLIC_SUPABASE_URL is not a valid URL.");
    return [];
  }
}

const nextConfig: NextConfig = {
  images: {
    remotePatterns: supabaseImagePattern(),
  },
};

export default nextConfig;
