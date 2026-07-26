import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CalendarDays, Clock } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { Section } from "@/components/ui/Section";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/ui/Reveal";
import { CTASection } from "@/components/sections/shared/CTASection";
import { getAllPosts } from "@/lib/sanity/queries";
import { urlForImage } from "@/lib/sanity/image";

export const metadata: Metadata = buildMetadata({
  title: "Insights & Blog",
  description:
    "Insights from ClicknHub on web development, AI, automation, digital marketing and technology trends that help businesses grow.",
  path: "/insights",
  keywords: ["technology insights", "digital marketing blog", "web development blog", "ai automation articles"],
});

function formatDate(date?: string) {
  if (!date) return "";
  return new Date(date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

export default async function InsightsPage() {
  const posts = await getAllPosts();
  const [featured, ...rest] = posts;

  return (
    <>
      <Section tone="dark" className="pt-32 md:pt-40">
        <div className="bg-grid absolute inset-0 opacity-30" />
        <div className="glow left-1/4 top-20 h-72 w-72 bg-brand-blue/20" />
        <div className="relative max-w-3xl">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Insights", path: "/insights" }]} />
          <h1 className="mt-6 font-[family-name:var(--font-display)] text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl">
            Latest Insights
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-white/70">
            Practical ideas and expert perspectives on technology, AI, digital
            marketing and growth for modern businesses.
          </p>
        </div>
      </Section>

      <Section tone="darker" className="pt-0 md:pt-0">
        {posts.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="space-y-14">
            {/* Featured */}
            {featured && (
              <Reveal>
                <Link
                  href={`/insights/${featured.slug}`}
                  className="group grid gap-8 rounded-3xl border border-white/10 bg-surface p-6 transition-colors hover:border-brand-blue/40 md:grid-cols-2 md:p-8"
                >
                  <div className="relative aspect-video overflow-hidden rounded-2xl bg-surface-2">
                    {featured.mainImage && urlForImage(featured.mainImage) ? (
                      <Image
                        src={urlForImage(featured.mainImage)}
                        alt={featured.title}
                        width={800}
                        height={450}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-white/30">Featured</div>
                    )}
                  </div>
                  <div className="flex flex-col justify-center">
                    <span className="mb-3 w-fit rounded-full bg-brand-blue/10 px-3 py-1 text-xs font-medium text-brand-blue">
                      Featured
                    </span>
                    <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-white md:text-3xl">
                      {featured.title}
                    </h2>
                    {featured.excerpt && (
                      <p className="mt-3 leading-relaxed text-white/65">{featured.excerpt}</p>
                    )}
                    <PostMeta post={featured} />
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-brand-blue">
                      Read Article <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            )}

            {/* Grid */}
            {rest.length > 0 && (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {rest.map((post, i) => (
                  <Reveal key={post._id} delay={(i % 3) * 0.06}>
                    <Link
                      href={`/insights/${post.slug}`}
                      className="group glass flex h-full flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-brand-blue/40"
                    >
                      <div className="relative aspect-video overflow-hidden bg-surface-2">
                        {post.mainImage && urlForImage(post.mainImage) ? (
                          <Image
                            src={urlForImage(post.mainImage)}
                            alt={post.title}
                            width={600}
                            height={338}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center text-white/30">Article</div>
                        )}
                      </div>
                      <div className="flex flex-1 flex-col p-6">
                        <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-white">
                          {post.title}
                        </h3>
                        {post.excerpt && (
                          <p className="mt-2 flex-1 text-sm leading-relaxed text-white/60">{post.excerpt}</p>
                        )}
                        <PostMeta post={post} />
                      </div>
                    </Link>
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        )}
      </Section>

      <CTASection />
    </>
  );
}

function PostMeta({ post }: { post: { publishedAt?: string; readingTime?: number } }) {
  return (
    <div className="mt-4 flex items-center gap-4 text-xs text-white/45">
      {post.publishedAt && (
        <span className="flex items-center gap-1.5">
          <CalendarDays className="size-3.5" />
          {formatDate(post.publishedAt)}
        </span>
      )}
      {post.readingTime && (
        <span className="flex items-center gap-1.5">
          <Clock className="size-3.5" />
          {post.readingTime} min read
        </span>
      )}
    </div>
  );
}

function EmptyState() {
  return (
    <div className="mx-auto max-w-lg rounded-3xl border border-dashed border-white/15 bg-white/[0.02] p-12 text-center">
      <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-white">
        Insights Coming Soon
      </h2>
      <p className="mt-3 text-white/60">
        Our team is preparing helpful articles on technology, AI and digital
        growth. Once the blog is connected to the CMS, published articles will
        appear here automatically.
      </p>
    </div>
  );
}
