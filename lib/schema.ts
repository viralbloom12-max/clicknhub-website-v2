import { absoluteUrl } from "@/lib/utils";
import { company } from "@/content/company";
import { assets } from "@/content/assets";

/**
 * JSON-LD structured data builders. Rendered through the <JsonLd> component as
 * <script type="application/ld+json"> for rich results and better SEO.
 */

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.name,
    url: company.url,
    logo: assets.logo.full,
    email: company.email,
    description: company.description,
    telephone: company.phones.main,
    sameAs: [
      company.socials.linkedin,
      company.socials.instagram,
      company.socials.facebook,
    ],
    address: company.offices.map((o) => ({
      "@type": "PostalAddress",
      addressCountry: o.country,
      addressLocality: o.city,
      ...(o.region ? { addressRegion: o.region } : {}),
      ...(o.postalCode ? { postalCode: o.postalCode } : {}),
      ...(o.street ? { streetAddress: o.street } : {}),
    })),
  };
}

export function localBusinessSchema() {
  const usa = company.offices[0];
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${company.url}/#business`,
    name: company.name,
    url: company.url,
    image: assets.logo.full,
    email: company.email,
    telephone: company.phones.main,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: usa.street,
      addressLocality: usa.city,
      addressRegion: usa.region,
      postalCode: usa.postalCode,
      addressCountry: usa.country,
    },
    areaServed: ["US", "GH", "GB", "AE", "Worldwide"],
  };
}

export function serviceSchema(name: string, description: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: name,
    name,
    description,
    url: absoluteUrl(path),
    provider: {
      "@type": "Organization",
      name: company.name,
      url: company.url,
    },
    areaServed: ["US", "GH", "GB", "AE", "Worldwide"],
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function articleSchema(input: {
  title: string;
  description: string;
  path: string;
  image?: string;
  publishedAt?: string;
  updatedAt?: string;
  author?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: input.title,
    description: input.description,
    image: input.image ? [input.image] : undefined,
    datePublished: input.publishedAt,
    dateModified: input.updatedAt || input.publishedAt,
    author: { "@type": "Person", name: input.author || company.name },
    publisher: {
      "@type": "Organization",
      name: company.name,
      logo: { "@type": "ImageObject", url: assets.logo.full },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": absoluteUrl(input.path) },
  };
}
