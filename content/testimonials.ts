import { assets } from "./assets";

export type Testimonial = {
  quote: string;
  client: string;
  service: string;
  logo?: string;
  placeholder?: boolean;
};

/**
 * Real client testimonials are rewritten professionally while preserving the
 * original meaning. Entries marked `placeholder: true` are clearly labeled and
 * must be replaced with genuine approved quotes before launch. Never present a
 * placeholder as a real customer review.
 */
export const testimonials: Testimonial[] = [
  {
    quote:
      "ClicknHub redesigned our website and built a complete team and company management platform. Their technology solutions streamlined our workflow and helped move our company forward.",
    client: "Zeal Environmental Technologies",
    service: "Website Development and Business Platform Development",
    logo: assets.clients.zealEnvironmental,
  },
  {
    quote:
      "ClicknHub created a custom website for our local business and continues to manage our site and SEO. They have been a reliable partner in growing our online presence.",
    client: "Luxe Loc & Braid Studio",
    service: "Website Development and SEO Management",
    logo: assets.clients.luxeLoc,
  },
  {
    quote:
      "ClicknHub built our website and created an engaging, professional online presence that reflects the quality of our services.",
    client: "Zeal Family Services",
    service: "Website Development",
    logo: assets.clients.zealFamily,
  },
  {
    quote:
      "ClicknHub developed our logistics service website and strengthened our digital presence, making it easier for clients to find and work with us.",
    client: "GD Supply Chains",
    service: "Logistics Website Development",
    logo: assets.clients.gdSupply,
  },
  {
    quote:
      "ClicknHub created our complete real estate digital experience, including website development, 3D modeling and detailed project visualizations that help buyers picture the finished spaces.",
    client: "Sifa Prime",
    service: "Real Estate Digital Experience",
    logo: assets.clients.sifaPrime,
  },
  {
    quote: "Placeholder testimonial - replace before launch.",
    client: "Client Name",
    service: "Service",
    placeholder: true,
  },
  {
    quote: "Placeholder testimonial - replace before launch.",
    client: "Client Name",
    service: "Service",
    placeholder: true,
  },
];
