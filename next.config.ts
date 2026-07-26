import type { NextConfig } from "next";

/**
 * ClicknHub is deployed as a fully static site to a Hostinger Business account.
 * `output: "export"` produces a static `out/` folder that can be uploaded to
 * public_html without a Node server. This disables API routes, ISR and the
 * Next.js image optimizer, so images are served as-is and dynamic behavior is
 * handled client-side (Supabase) or by external functions (Supabase Edge).
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  reactStrictMode: true,
  images: {
    // Required for static export: the on-demand optimizer is unavailable.
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "clicknhub.com" },
      { protocol: "https", hostname: "cdn.sanity.io" },
    ],
  },
  eslint: {
    // Do not fail production builds on lint warnings; linting runs separately.
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
