import {
  HeartPulse,
  Factory,
  Truck,
  Building2,
  ShoppingCart,
  GraduationCap,
  Briefcase,
  Rocket,
  type LucideIcon,
} from "lucide-react";

export type Industry = {
  name: string;
  description: string;
  icon: LucideIcon;
};

/** Industries ClicknHub serves. Used on the homepage and service pages. */
export const industries: Industry[] = [
  {
    name: "Healthcare",
    description: "Secure patient portals, booking systems and digital tools for hospitals and clinics.",
    icon: HeartPulse,
  },
  {
    name: "Manufacturing",
    description: "Operations platforms, automation and websites that showcase industrial capability.",
    icon: Factory,
  },
  {
    name: "Logistics",
    description: "Tracking systems, supply chain platforms and websites built for reliability.",
    icon: Truck,
  },
  {
    name: "Real Estate",
    description: "Property listings, 3D visualizations and lead-generating digital experiences.",
    icon: Building2,
  },
  {
    name: "E-commerce",
    description: "Online stores, payment integrations and inventory systems that scale with sales.",
    icon: ShoppingCart,
  },
  {
    name: "Education",
    description: "Learning platforms, enrollment systems and engaging institutional websites.",
    icon: GraduationCap,
  },
  {
    name: "Professional Services",
    description: "Credibility-building websites and automation for firms and consultancies.",
    icon: Briefcase,
  },
  {
    name: "Startups",
    description: "MVPs, product platforms and brand identities that help new ventures launch fast.",
    icon: Rocket,
  },
];
