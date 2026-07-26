import {
  PortableText,
  type PortableTextComponents,
  type PortableTextBlock,
} from "@portabletext/react";
import Image from "next/image";
import { urlForImage } from "@/lib/sanity/image";

const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p className="mb-5 leading-relaxed text-white/75">{children}</p>,
    h2: ({ children }) => (
      <h2 className="mb-4 mt-10 font-[family-name:var(--font-display)] text-2xl font-bold text-white">{children}</h2>
    ),
    h3: ({ children }) => (
      <h3 className="mb-3 mt-8 font-[family-name:var(--font-display)] text-xl font-semibold text-white">{children}</h3>
    ),
    h4: ({ children }) => <h4 className="mb-2 mt-6 text-lg font-semibold text-white">{children}</h4>,
    blockquote: ({ children }) => (
      <blockquote className="my-6 border-l-2 border-brand-blue pl-5 italic text-white/70">{children}</blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => <ul className="mb-5 ml-5 list-disc space-y-2 text-white/75">{children}</ul>,
    number: ({ children }) => <ol className="mb-5 ml-5 list-decimal space-y-2 text-white/75">{children}</ol>,
  },
  marks: {
    strong: ({ children }) => <strong className="font-semibold text-white">{children}</strong>,
    code: ({ children }) => (
      <code className="rounded bg-white/10 px-1.5 py-0.5 text-sm text-brand-blue">{children}</code>
    ),
    link: ({ children, value }) => (
      <a href={value?.href} target="_blank" rel="noopener noreferrer" className="text-brand-blue underline">
        {children}
      </a>
    ),
  },
  types: {
    image: ({ value }) => {
      const url = urlForImage(value);
      if (!url) return null;
      return (
        <span className="my-8 block overflow-hidden rounded-2xl border border-white/10">
          <Image src={url} alt={value?.alt || ""} width={1200} height={675} className="h-auto w-full" />
        </span>
      );
    },
  },
};

export function PortableBody({ value }: { value: unknown }) {
  if (!value) return null;
  return (
    <PortableText
      value={value as PortableTextBlock[]}
      components={components}
    />
  );
}
