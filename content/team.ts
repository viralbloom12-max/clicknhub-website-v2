import { assets } from "./assets";

export type TeamMember = {
  name: string;
  role: string;
  image: string;
  bio: string;
  linkedin?: string;
};

/** Team members shown on the About page. Bios are professional and factual. */
export const team: TeamMember[] = [
  {
    name: "James Akpo",
    role: "CEO & Founder",
    image: assets.team.james,
    bio: "James founded ClicknHub with a vision shaped by experience across African, UK and USA markets. He leads the company's strategy and global growth.",
    linkedin: "https://www.linkedin.com/in/jamesakpo/",
  },
  {
    name: "Ibrahim Malik",
    role: "Director of Global Operations & CMO",
    image: assets.team.ibrahim,
    bio: "Ibrahim oversees global operations and marketing, making sure projects run smoothly and clients receive a consistent, high-quality experience.",
  },
  {
    name: "Aimal Aemi",
    role: "Chief Technology Officer",
    image: assets.team.aimal,
    bio: "Aimal leads ClicknHub's technology direction, guiding engineering standards and helping the team deliver reliable, modern solutions.",
  },
  {
    name: "GD Attipoe",
    role: "VP, E-commerce & Supply Chains",
    image: assets.team.gd,
    bio: "GD leads e-commerce and supply chain projects, helping clients build digital systems that support logistics and online sales.",
  },
  {
    name: "Adnan Arshad",
    role: "Full Stack Developer",
    image: assets.team.adnan,
    bio: "Adnan builds robust web applications across the stack, turning requirements into clean, dependable and maintainable code.",
  },
  {
    name: "Noor Fatimah",
    role: "AI Engineer & Full Stack Developer",
    image: assets.team.noor,
    bio: "Noor works across AI and full stack development, building intelligent features and the systems that power them.",
  },
  {
    name: "Sikander Jamil",
    role: "SEO Manager",
    image: assets.team.sikander,
    bio: "Sikander leads SEO strategy, helping clients improve their search visibility and reach the right audiences online.",
  },
];
