import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CalendarDays, Clock, ArrowLeft } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { Section } from "@/components/ui/Section";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { articleSchema } from "@/lib/schema";
import { PortableBody } from "@/components/blog/PortableBody";
import { CTASection } from "@/components/sections/shared/CTASection";
import { getPostBySlug, getPostSlugs, getAllPosts } from "@/lib/sanity/queries";
import { urlForImage } from "@/lib/sanity/image";
import { absoluteUrl } from "@/lib/utils";

// Only pre-rendered slugs are valid; unknown slugs 404 (needed for static export).
export const dynamicParams = false;

type Params = { slug: string };

export async function generateStaticParams(): Promise<Params[]> {
  const slugs = await getPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return {};
  return buildMetadata({
    title: post.seoTitle || post.title,
    description: post.seoDescription || post.excerpt || post.title,
    path: `/insights/${post.slug}`,
    type: "article",
    ogImage: post.ogImage ? urlForImage(post.ogImage) : post.mainImage ? urlForImage(post.mainImage) : undefined,
  });
}

function formatDate(date?: string) {
  if (!date) return "";
  return new Date(date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

export default async function BlogPostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const related = (await getAllPosts()).filter((p) => p.slug !== post.slug).slice(0, 3);
  const heroImage = post.mainImage ? urlForImage(post.mainImage) : "";

  return (
    <>
      <JsonLd
        data={articleSchema({
          title: post.title,
          description: post.seoDescription || post.excerpt || post.title,
          path: `/insights/${post.slug}`,
          image: heroImage || undefined,
          publishedAt: post.publishedAt,
          updatedAt: post._updatedAt,
          author: post.author?.name,
        })}
      />

      <Section tone="dark" className="pt-32 md:pt-40">
        <div className="glow left-1/4 top-20 h-72 w-72 bg-brand-blue/15" />
        <article className="relative mx-auto max-w-3xl">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Insights", path: "/insights" },
              { name: post.title, path: `/insights/${post.slug}` },
            ]}
          />

          <h1 className="mt-6 font-[family-name:var(--font-display)] text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl">
            {post.title}
          </h1>

          <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-white/50">
            {post.author?.name && <span>By {post.author.name}</span>}
            {post.publishedAt && (
              <span className="flex items-center gap-1.5">
                <CalendarDays className="size-4" />
                {formatDate(post.publishedAt)}
              </span>
            )}
            {post.readingTime && (
              <span className="flex items-center gap-1.5">
                <Clock className="size-4" />
                {post.readingTime} min read
              </span>
            )}
          </div>

          {heroImage && (
            <div className="mt-8 overflow-hidden rounded-2xl border border-white/10">
              <Image src={heroImage} alt={post.title} width={1200} height={675} className="h-auto w-full" priority />
            </div>
          )}

          <div className="mt-10 text-base">
            <PortableBody value={post.body} />
          </div>

          <div className="mt-12 border-t border-white/10 pt-8">
            <Link href="/insights" className="inline-flex items-center gap-2 text-sm font-medium text-brand-blue">
              <ArrowLeft className="size-4" />
              Back to Insights
            </Link>
          </div>
        </article>
      </Section>

      {related.length > 0 && (
        <Section tone="darker">
          <h2 className="mb-10 font-[family-name:var(--font-display)] text-2xl font-bold text-white">
            Related Articles
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {related.map((rel) => (
              <Link
                key={rel._id}
                href={`/insights/${rel.slug}`}
                className="group glass flex flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-brand-blue/40"
              >
                <div className="relative aspect-video overflow-hidden bg-surface-2">
                  {rel.mainImage && urlForImage(rel.mainImage) ? (
                    <Image
                      src={urlForImage(rel.mainImage)}
                      alt={rel.title}
                      width={400}
                      height={225}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-white/30">Article</div>
                  )}
                </div>
                <div className="p-5">
                  <h3 className="font-semibold text-white">{rel.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </Section>
      )}

      <CTASection />
    </>
  );
}
