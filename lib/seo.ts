import type { Metadata } from "next";
import { absoluteUrl } from "@/lib/utils";
import { assets } from "@/content/assets";
import { company } from "@/content/company";

type SeoInput = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  ogImage?: string;
  type?: "website" | "article";
  noIndex?: boolean;
};

/**
 * Central metadata builder. Every page calls this so titles, descriptions,
 * canonical URLs and Open Graph / Twitter tags stay consistent and unique.
 */
export function buildMetadata({
  title,
  description,
  path,
  keywords,
  ogImage,
  type = "website",
  noIndex = false,
}: SeoInput): Metadata {
  const canonical = absoluteUrl(path);
  const image = ogImage || absoluteUrl(assets.ogDefault);
  const fullTitle =
    path === "/" ? `${company.name} | ${company.tagline}` : `${title} | ${company.name}`;

  return {
    title: fullTitle,
    description,
    keywords,
    alternates: { canonical },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      title: fullTitle,
      description,
      url: canonical,
      siteName: company.name,
      type,
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}
