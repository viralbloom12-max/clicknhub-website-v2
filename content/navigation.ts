/**
 * Site navigation model. Used by the header, mobile nav, services dropdown,
 * footer and sitemap so links stay consistent everywhere.
 */

export type NavLink = {
  label: string;
  href: string;
  children?: NavLink[];
};

export const serviceLinks: NavLink[] = [
  { label: "Web Development", href: "/services/web-development" },
  { label: "App Development", href: "/services/app-development" },
  { label: "E-commerce Development", href: "/services/ecommerce-development" },
  { label: "AI Development & Automation", href: "/services/ai-development-automation" },
  { label: "Digital Marketing", href: "/services/digital-marketing" },
  { label: "Social Media Marketing", href: "/services/social-media-marketing" },
  { label: "Content Writing", href: "/services/content-writing" },
  { label: "Digital Branding", href: "/services/digital-branding" },
  { label: "UX/UI Design", href: "/services/ux-ui-design" },
  { label: "Graphic Design", href: "/services/graphic-design" },
  { label: "Video Editing", href: "/services/video-editing" },
];

export const mainNav: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services", children: serviceLinks },
  { label: "IT Outsourcing", href: "/it-outsourcing" },
  { label: "Our Work", href: "/our-work" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

export const footerNav = {
  company: [
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Our Work", href: "/our-work" },
    { label: "Insights", href: "/insights" },
    { label: "Contact", href: "/contact" },
  ],
  services: [
    { label: "Web Development", href: "/services/web-development" },
    { label: "App Development", href: "/services/app-development" },
    { label: "AI Solutions", href: "/services/ai-development-automation" },
    { label: "Digital Marketing", href: "/services/digital-marketing" },
    { label: "IT Outsourcing", href: "/it-outsourcing" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/legal/privacy-policy" },
    { label: "Terms & Conditions", href: "/legal/terms" },
    { label: "Cookie Policy", href: "/legal/cookie-policy" },
    { label: "Accessibility", href: "/accessibility" },
  ],
} as const;
