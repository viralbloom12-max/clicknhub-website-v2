import type { BlogPost } from "@/lib/sanity/queries";

/**
 * Static fallback articles used only when Sanity is not yet connected. They let
 * /insights and individual post pages render and build (static export needs at
 * least one param). Once Sanity has published posts, real content replaces these
 * automatically. Bodies use the Sanity Portable Text block shape so the same
 * renderer handles both sources.
 */
type Node = { tag: "h2" | "p"; text: string };

function toBlocks(nodes: Node[]) {
  return nodes.map((node, i) => ({
    _type: "block",
    _key: `b${i}`,
    style: node.tag === "h2" ? "h2" : "normal",
    markDefs: [],
    children: [{ _type: "span", _key: `s${i}`, text: node.text, marks: [] }],
  }));
}

const posts: (Omit<BlogPost, "body"> & { body: unknown })[] = [
  {
    _id: "fallback-1",
    title: "How AI Automation Helps Growing Businesses Do More With Less",
    slug: "ai-automation-for-growing-businesses",
    excerpt:
      "Practical ways small and mid-size businesses use AI and automation to save time, reduce errors and scale operations without adding headcount.",
    publishedAt: "2026-06-15",
    _updatedAt: "2026-06-15",
    readingTime: 5,
    author: { name: "ClicknHub Team" },
    categories: [{ title: "AI & Automation", slug: "ai-automation" }],
    tags: ["AI", "Automation", "Productivity"],
    body: toBlocks([
      { tag: "p", text: "Automation is no longer just for large enterprises. Today, businesses of every size can use AI and automation to remove repetitive work, respond to customers faster and make better decisions with their data." },
      { tag: "h2", text: "Start with repetitive, rule-based tasks" },
      { tag: "p", text: "The best place to begin is with tasks your team does the same way every time: data entry, lead routing, reporting and routine customer responses. Automating these frees your people to focus on higher-value work." },
      { tag: "h2", text: "Use AI to support, not replace, your team" },
      { tag: "p", text: "Practical AI handles the busywork and surfaces useful insights, while your team stays in control of decisions. The goal is efficiency and consistency, not removing the human touch that customers value." },
      { tag: "h2", text: "Measure the outcomes that matter" },
      { tag: "p", text: "Track time saved, errors reduced and faster response times. When automation is tied to clear business outcomes, it becomes an investment that pays for itself." },
    ]),
  },
  {
    _id: "fallback-2",
    title: "What Makes a Business Website Actually Convert",
    slug: "what-makes-a-business-website-convert",
    excerpt:
      "A fast, clear and trustworthy website turns visitors into leads. Here are the fundamentals that separate high-performing sites from the rest.",
    publishedAt: "2026-05-28",
    _updatedAt: "2026-05-28",
    readingTime: 4,
    author: { name: "ClicknHub Team" },
    categories: [{ title: "Web Development", slug: "web-development" }],
    tags: ["Web Development", "Conversion", "UX"],
    body: toBlocks([
      { tag: "p", text: "Your website is often the first impression a customer has of your business. A slow or confusing site quietly costs you leads every day, while a clear, fast one builds trust and drives action." },
      { tag: "h2", text: "Speed and clarity come first" },
      { tag: "p", text: "Visitors decide quickly whether to stay. Fast load times, a clean layout and an obvious next step keep people engaged and moving toward contacting you." },
      { tag: "h2", text: "Make the path to action obvious" },
      { tag: "p", text: "Every page should guide the visitor toward a clear call to action, whether that is booking a call, requesting a quote or exploring your services. Remove friction wherever you can." },
      { tag: "h2", text: "Build trust at every step" },
      { tag: "p", text: "Testimonials, clear contact details and professional design signal credibility. When visitors trust your business, they are far more likely to reach out." },
    ]),
  },
  {
    _id: "fallback-3",
    title: "Why Global Businesses Are Turning to IT Resource Outsourcing",
    slug: "why-businesses-choose-it-outsourcing",
    excerpt:
      "Outsourcing skilled technology talent helps companies move faster and control costs. Here is when it makes sense and how to do it well.",
    publishedAt: "2026-05-10",
    _updatedAt: "2026-05-10",
    readingTime: 4,
    author: { name: "ClicknHub Team" },
    categories: [{ title: "IT Outsourcing", slug: "it-outsourcing" }],
    tags: ["Outsourcing", "Hiring", "Scaling"],
    body: toBlocks([
      { tag: "p", text: "Finding skilled technology professionals can be slow and expensive. IT resource outsourcing gives businesses access to experienced talent without the overhead of traditional hiring." },
      { tag: "h2", text: "Scale your team to match your projects" },
      { tag: "p", text: "Outsourcing lets you add developers, designers or specialists exactly when you need them, then adjust as project demands change. You pay for the expertise you use." },
      { tag: "h2", text: "Move faster without long recruitment cycles" },
      { tag: "p", text: "Instead of spending months recruiting, you can match with qualified professionals quickly and keep your projects on schedule." },
      { tag: "h2", text: "Choose a partner, not just a provider" },
      { tag: "p", text: "The best results come from a partner who understands your goals, integrates smoothly with your workflow and manages performance over time." },
    ]),
  },
];

export const fallbackPosts = posts as unknown as BlogPost[];
