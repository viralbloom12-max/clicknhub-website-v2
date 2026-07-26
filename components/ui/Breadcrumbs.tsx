import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export type Crumb = { name: string; path: string };

/** Visual breadcrumb trail plus matching BreadcrumbList schema for SEO. */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <>
      <JsonLd data={breadcrumbSchema(items)} />
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm text-white/50">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <span key={item.path} className="flex items-center gap-1.5">
              {last ? (
                <span className="text-white/80">{item.name}</span>
              ) : (
                <Link href={item.path} className="transition-colors hover:text-brand-blue">
                  {item.name}
                </Link>
              )}
              {!last && <ChevronRight className="size-3.5 text-white/30" />}
            </span>
          );
        })}
      </nav>
    </>
  );
}
