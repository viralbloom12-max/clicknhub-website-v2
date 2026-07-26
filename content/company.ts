/**
 * Company profile: offices, contact details and social links.
 * Referenced by the footer, contact page, schema markup and WhatsApp button.
 */

export type Office = {
  label: string;
  lines: string[];
  country: string;
  region?: string;
  city?: string;
  postalCode?: string;
  street?: string;
};

const offices: Office[] = [
  {
    label: "USA Office",
    lines: ["732 S 6TH ST #4961", "Las Vegas, NV 89101", "USA"],
    country: "US",
    region: "NV",
    city: "Las Vegas",
    postalCode: "89101",
    street: "732 S 6TH ST #4961",
  },
  {
    label: "Ghana Workspace",
    lines: ["Accra", "Ghana"],
    country: "GH",
    city: "Accra",
  },
  {
    label: "Pakistan Workspace",
    lines: ["Lahore Workspace", "Pakistan"],
    country: "PK",
    city: "Lahore",
  },
];

export const company = {
  name: "ClicknHub",
  legalName: "ClicknHub",
  tagline: "Building Digital Solutions That Move Businesses Forward",
  description:
    "ClicknHub is a global digital solutions and technology agency. We combine technology, creativity, AI and strategic digital solutions to help companies improve their online presence, automate processes and scale their operations.",
  url: "https://clicknhub.com",
  email: "info@clicknhub.com",

  phones: {
    main: "+1 929 994 0315",
    mainRaw: "+19299940315",
    support: "+1 725 550 5060",
    supportRaw: "+17255505060",
  },

  whatsapp: {
    number: "+1 929 994 0315",
    link: "https://wa.me/19299940315",
  },

  offices,

  socials: {
    linkedin: "https://www.linkedin.com/company/clicknhub/",
    founderLinkedin: "https://www.linkedin.com/in/jamesakpo/",
    instagram: "https://www.instagram.com/clicknhub/",
    facebook: "https://www.facebook.com/profile.php?id=61558246365296",
  },

  stats: {
    responseTime: "12-24 Hours",
  },
} as const;

export type Company = typeof company;
