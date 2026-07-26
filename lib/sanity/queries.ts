import { sanityClient } from "./client";
import { fallbackPosts } from "@/content/fallbackPosts";

/** Minimal GROQ template tag (passthrough) so we avoid the next-sanity runtime,
 *  which bundles server actions that are incompatible with static export. */
const groq = (strings: TemplateStringsArray, ...values: unknown[]) =>
  strings.reduce((acc, str, i) => acc + str + (i < values.length ? String(values[i]) : ""), "");

export type PostAuthor = { name?: string; image?: unknown };
export type PostCategory = { title?: string; slug?: string };

export type BlogPost = {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  mainImage?: unknown;
  publishedAt?: string;
  _updatedAt?: string;
  readingTime?: number;
  author?: PostAuthor;
  categories?: PostCategory[];
  tags?: string[];
  body?: unknown;
  seoTitle?: string;
  seoDescription?: string;
  ogImage?: unknown;
};

const postFields = groq`
  _id,
  title,
  "slug": slug.current,
  excerpt,
  mainImage,
  publishedAt,
  _updatedAt,
  readingTime,
  author->{name, image},
  categories[]->{title, "slug": slug.current},
  tags,
  seoTitle,
  seoDescription,
  ogImage
`;

const allPostsQuery = groq`*[_type == "post" && defined(slug.current)] | order(publishedAt desc) { ${postFields} }`;
const postBySlugQuery = groq`*[_type == "post" && slug.current == $slug][0] { ${postFields}, body }`;
const slugsQuery = groq`*[_type == "post" && defined(slug.current)][].slug.current`;

/**
 * Fetch all posts at build time. Falls back to static sample articles when
 * Sanity is not configured (or returns nothing), so the blog always renders and
 * the static export always has at least one post to pre-render.
 */
export async function getAllPosts(): Promise<BlogPost[]> {
  if (!sanityClient) return fallbackPosts;
  try {
    const posts: BlogPost[] = await sanityClient.fetch(allPostsQuery);
    return posts.length > 0 ? posts : fallbackPosts;
  } catch {
    return fallbackPosts;
  }
}

export async function getPostSlugs(): Promise<string[]> {
  const posts = await getAllPosts();
  return posts.map((p) => p.slug);
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  if (sanityClient) {
    try {
      const post: BlogPost | null = await sanityClient.fetch(postBySlugQuery, { slug });
      if (post) return post;
    } catch {
      // fall through to fallback content
    }
  }
  return fallbackPosts.find((p) => p.slug === slug) || null;
}
