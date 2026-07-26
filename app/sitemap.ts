import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/utils";
import { services } from "@/content/services";
import { getPostSlugs } from "@/lib/sanity/queries";

// Force static generation so the sitemap is emitted as a file during export.
export const dynamic = "force-static";

/** Static sitemap generated at build time (works with output: export). */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticPaths = [
    { path: "/", priority: 1 },
    { path: "/about", priority: 0.8 },
    { path: "/services", priority: 0.9 },
    { path: "/it-outsourcing", priority: 0.8 },
    { path: "/our-work", priority: 0.7 },
    { path: "/insights", priority: 0.7 },
    { path: "/contact", priority: 0.8 },
    { path: "/legal/privacy-policy", priority: 0.3 },
    { path: "/legal/terms", priority: 0.3 },
    { path: "/legal/cookie-policy", priority: 0.3 },
    { path: "/accessibility", priority: 0.3 },
  ];

  const servicePaths = services.map((s) => ({
    path: `/services/${s.slug}`,
    priority: 0.8,
  }));

  const slugs = await getPostSlugs();
  const blogPaths = slugs.map((slug) => ({ path: `/insights/${slug}`, priority: 0.6 }));

  return [...staticPaths, ...servicePaths, ...blogPaths].map((entry) => ({
    url: absoluteUrl(entry.path),
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: entry.priority,
  }));
}
