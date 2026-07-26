import { createClient } from "@sanity/client";

export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
export const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2024-01-01";

/** True only when a Sanity project is configured. */
export const isSanityConfigured = Boolean(projectId);

/**
 * Sanity read client. Content is fetched at build time (static export), so a
 * new or edited post appears after a rebuild. When Sanity is not configured the
 * client is null and the blog falls back to placeholder content.
 */
export const sanityClient = isSanityConfigured
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: true,
      token: process.env.SANITY_API_READ_TOKEN || undefined,
    })
  : null;
