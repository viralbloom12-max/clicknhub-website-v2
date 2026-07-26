import { assets } from "./assets";

export type WorkProject = {
  name: string;
  industry: string;
  description: string;
  logo: string;
  services: string[];
};

/**
 * Delivered client projects. Descriptions are factual and reflect real work.
 * Full case studies are marked "coming soon" until approved detail is available.
 */
export const projects: WorkProject[] = [
  {
    name: "Zeal Environmental Technologies",
    industry: "Environmental Technology",
    description:
      "Website redesign and a custom team and company management platform that streamlined internal workflows.",
    logo: assets.clients.zealEnvironmental,
    services: ["Web Development", "Business Platform"],
  },
  {
    name: "Luxe Loc & Braid Studio",
    industry: "Beauty & Local Business",
    description:
      "Custom website for a local studio, with ongoing website management and SEO to grow their online presence.",
    logo: assets.clients.luxeLoc,
    services: ["Web Development", "SEO"],
  },
  {
    name: "Zeal Family Services",
    industry: "Professional Services",
    description:
      "A professional website that created an engaging and trustworthy online presence for the organization.",
    logo: assets.clients.zealFamily,
    services: ["Web Development"],
  },
  {
    name: "GD Supply Chains",
    industry: "Logistics",
    description:
      "A logistics service website built to strengthen digital presence and make the business easier to find and engage.",
    logo: assets.clients.gdSupply,
    services: ["Web Development"],
  },
  {
    name: "Sifa Prime",
    industry: "Real Estate",
    description:
      "A complete real estate digital experience including website development, 3D modeling and project visualizations.",
    logo: assets.clients.sifaPrime,
    services: ["Web Development", "3D Modeling"],
  },
  {
    name: "TeePhlow",
    industry: "Entertainment",
    description:
      "Digital presence work supporting an entertainment brand with a modern, engaging online experience.",
    logo: assets.clients.teephlow,
    services: ["Web Development", "Branding"],
  },
];
