import imageUrlBuilder from "@sanity/image-url";
import type { SanityImageSource } from "@sanity/image-url/lib/types/types";
import { projectId, dataset, isSanityConfigured } from "./client";

const builder = isSanityConfigured
  ? imageUrlBuilder({ projectId, dataset })
  : null;

/** Build an optimized Sanity image URL, or empty string when unconfigured. */
export function urlForImage(source: SanityImageSource): string {
  if (!builder || !source) return "";
  return builder.image(source).auto("format").fit("max").url();
}
