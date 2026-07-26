import {
  Code2,
  Smartphone,
  ShoppingBag,
  BrainCircuit,
  TrendingUp,
  Share2,
  PenLine,
  Palette,
  LayoutGrid,
  Image as ImageIcon,
  Clapperboard,
  type LucideIcon,
} from "lucide-react";

export type ServiceBenefit = { title: string; description: string };
export type ServiceStep = { step: string; title: string; description: string };
export type ServiceFaq = { question: string; answer: string };

export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  icon: LucideIcon;
  excerpt: string;
  heroDescription: string;
  intro: string[];
  benefits: ServiceBenefit[];
  approach: ServiceStep[];
  techStack: string[];
  industries: string[];
  faqs: ServiceFaq[];
  seo: { title: string; description: string; keywords: string[] };
  featured?: boolean;
};

/** Standard four-step delivery approach reused across most services. */
const standardApproach: ServiceStep[] = [
  { step: "01", title: "Discovery", description: "We learn your business goals, audience and requirements so the solution fits your real needs." },
  { step: "02", title: "Planning", description: "We create a clear strategy, roadmap and design direction before any build begins." },
  { step: "03", title: "Development", description: "We build, test and refine the solution with regular check-ins and full transparency." },
  { step: "04", title: "Launch & Growth", description: "We deploy, support and optimize so your solution keeps performing after go-live." },
];

export const services: Service[] = [
  {
    slug: "web-development",
    title: "Web Development",
    shortTitle: "Web Development",
    icon: Code2,
    featured: true,
    excerpt: "Professional business websites, corporate platforms and custom web applications built to convert and scale.",
    heroDescription:
      "We design and build fast, secure and conversion-focused websites and web applications that represent your business at an enterprise level.",
    intro: [
      "Your website is often the first impression a client has of your business. A slow, dated or hard-to-use site quietly costs you leads every day. ClicknHub builds websites that load fast, look premium and guide visitors toward taking action.",
      "From corporate websites and business platforms to fully custom web applications, we combine clean design with reliable engineering. Every project is built for performance, search visibility and long-term growth, not just launch day.",
      "Whether you need a marketing website, a customer portal or a complex internal platform, our team delivers solutions that are scalable, maintainable and built around your specific business goals.",
    ],
    benefits: [
      { title: "Conversion-Focused Design", description: "Clear layouts and calls to action that turn visitors into qualified leads." },
      { title: "Built for Speed & SEO", description: "Optimized code and structure so your site ranks well and loads quickly." },
      { title: "Scalable Architecture", description: "Systems that grow with your business without needing a rebuild." },
      { title: "Custom Web Applications", description: "Portals, dashboards and platforms tailored to how your business works." },
      { title: "CMS Development", description: "Easy content management so your team can update the site without a developer." },
      { title: "Ongoing Support", description: "Maintenance, security and improvements long after launch." },
    ],
    approach: standardApproach,
    techStack: ["React", "Next.js", "Node.js", "WordPress", "PHP", "Laravel", "Shopify", "TypeScript"],
    industries: ["Healthcare", "Manufacturing", "Logistics", "Real Estate", "E-commerce", "Professional Services"],
    faqs: [
      { question: "How long does it take to build a website?", answer: "Most business websites take four to eight weeks depending on scope, content readiness and features. We share a clear timeline during planning and keep you updated throughout." },
      { question: "Will my website work on mobile devices?", answer: "Yes. Every site we build is fully responsive and tested across phones, tablets and desktops so it looks and works well on any screen." },
      { question: "Can I update the website myself after launch?", answer: "Absolutely. We build on content management systems that let your team edit text, images and pages without touching code, and we provide training." },
      { question: "Do you help with hosting and maintenance?", answer: "Yes. We can advise on hosting, handle deployment and offer ongoing maintenance plans that cover updates, security and performance." },
    ],
    seo: {
      title: "Web Development Services",
      description: "ClicknHub builds fast, secure and conversion-focused business websites, corporate platforms and custom web applications for companies worldwide.",
      keywords: ["web development", "business website development", "custom web applications", "corporate website design", "next.js development agency"],
    },
  },
  {
    slug: "app-development",
    title: "App Development",
    shortTitle: "App Development",
    icon: Smartphone,
    featured: true,
    excerpt: "iOS, Android and cross-platform mobile apps that help you connect with customers and streamline operations.",
    heroDescription:
      "We design and build mobile applications that help businesses reach customers, improve operations and deliver smooth digital experiences on every device.",
    intro: [
      "A well-built mobile app puts your business directly in your customers' hands. Whether you want to serve customers, manage field teams or streamline internal processes, the right app removes friction and builds loyalty.",
      "ClicknHub develops iOS, Android and cross-platform applications that are fast, reliable and easy to use. We focus on clean interfaces and solid engineering so your app performs well and is simple to maintain.",
      "From customer-facing apps to internal business tools, we handle the full journey from concept and design through development, testing and launch on the app stores.",
    ],
    benefits: [
      { title: "Native & Cross-Platform", description: "Reach iOS and Android users efficiently with the right technology for your goals." },
      { title: "Intuitive User Experience", description: "Interfaces customers find easy and enjoyable to use." },
      { title: "Business Process Apps", description: "Tools that streamline operations and reduce manual work." },
      { title: "Secure & Reliable", description: "Built with data protection and stability in mind." },
      { title: "App Store Ready", description: "We handle the submission and launch process end to end." },
      { title: "Ongoing Improvement", description: "Updates and new features as your business evolves." },
    ],
    approach: standardApproach,
    techStack: ["React Native", "Flutter", "iOS", "Android", "Node.js", "Firebase"],
    industries: ["Healthcare", "Logistics", "Real Estate", "E-commerce", "Startups"],
    faqs: [
      { question: "Should I build for iOS, Android or both?", answer: "It depends on your audience. Cross-platform development lets us build for both from one codebase, saving time and cost while reaching more users. We advise on the best fit during discovery." },
      { question: "How much does an app cost?", answer: "Cost depends on features, complexity and platforms. We provide a clear quote after understanding your requirements so there are no surprises." },
      { question: "Can you update an existing app?", answer: "Yes. We can improve, maintain or add features to an existing app, or rebuild it if the current version is holding you back." },
      { question: "Do you help publish to the app stores?", answer: "Yes. We manage the full submission process for the Apple App Store and Google Play and help you meet their requirements." },
    ],
    seo: {
      title: "Mobile App Development Services",
      description: "ClicknHub builds iOS, Android and cross-platform mobile apps that help businesses connect with customers and improve operations.",
      keywords: ["mobile app development", "ios app development", "android app development", "cross-platform apps", "business app development"],
    },
  },
  {
    slug: "ecommerce-development",
    title: "E-commerce Development",
    shortTitle: "E-commerce Solutions",
    icon: ShoppingBag,
    featured: true,
    excerpt: "Online stores built for growth with Shopify, WooCommerce, secure payments and inventory management.",
    heroDescription:
      "We build online stores that are fast, easy to manage and designed to turn browsers into buyers, with secure payments and inventory built in.",
    intro: [
      "An online store is only as good as the sales it drives. Confusing checkouts, slow pages and poor product presentation lose customers before they buy. ClicknHub builds e-commerce experiences designed around conversions.",
      "We develop stores on Shopify, WooCommerce and custom platforms, with secure payment integrations, product systems and inventory management that keep operations running smoothly as you scale.",
      "From launching a new store to improving an existing one, we focus on the details that matter: fast load times, clear product pages, trusted checkout and a backend your team can actually manage.",
    ],
    benefits: [
      { title: "Conversion-Optimized Stores", description: "Product pages and checkouts designed to increase sales." },
      { title: "Secure Payments", description: "Trusted payment gateways that protect you and your customers." },
      { title: "Inventory Management", description: "Systems that keep stock, orders and fulfillment organized." },
      { title: "Scalable Platforms", description: "Stores that handle growth in traffic and product range." },
      { title: "Mobile Shopping", description: "Smooth buying experiences on every device." },
      { title: "Marketing Ready", description: "Built to work with SEO, email and ad campaigns." },
    ],
    approach: standardApproach,
    techStack: ["Shopify", "WooCommerce", "WordPress", "Stripe", "PayPal", "React"],
    industries: ["E-commerce", "Manufacturing", "Real Estate", "Professional Services", "Startups"],
    faqs: [
      { question: "Which platform is best, Shopify or WooCommerce?", answer: "Both are excellent. Shopify is fully hosted and simple to manage, while WooCommerce offers more flexibility on WordPress. We recommend the right fit based on your products, budget and goals." },
      { question: "Can you integrate my payment provider?", answer: "Yes. We integrate major gateways including Stripe, PayPal and regional providers so customers can pay the way they prefer." },
      { question: "Can you migrate my existing store?", answer: "Yes. We can move your products, customers and content to a new platform while protecting your SEO and minimizing downtime." },
      { question: "Will I be able to manage products myself?", answer: "Yes. We set up an easy backend and provide training so your team can add products, manage stock and process orders confidently." },
    ],
    seo: {
      title: "E-commerce Development Services",
      description: "ClicknHub builds high-converting online stores with Shopify, WooCommerce, secure payment integration and inventory management.",
      keywords: ["ecommerce development", "shopify development", "woocommerce development", "online store development", "ecommerce agency"],
    },
  },
  {
    slug: "ai-development-automation",
    title: "AI Development and Automation",
    shortTitle: "AI Development & Automation",
    icon: BrainCircuit,
    featured: true,
    excerpt: "Custom AI solutions, workflow automation and intelligent systems that improve efficiency and cut manual work.",
    heroDescription:
      "We help businesses automate workflows, integrate AI and build intelligent systems that save time, reduce errors and create smarter digital experiences.",
    intro: [
      "Artificial intelligence and automation are changing how businesses operate. Repetitive tasks, slow processes and disconnected tools drain time and money. ClicknHub helps you put AI to practical use where it delivers real value.",
      "We build custom AI solutions, integrate AI into your existing tools and automate business workflows so your team can focus on higher-value work. From intelligent chat systems to data-driven automation, we design solutions around measurable outcomes.",
      "Our approach is practical, not hype. We identify where AI and automation actually improve your operations, then build reliable systems that fit into how your business already works.",
    ],
    benefits: [
      { title: "Workflow Automation", description: "Remove repetitive manual tasks and speed up operations." },
      { title: "Custom AI Solutions", description: "Intelligent systems built around your specific business needs." },
      { title: "AI Integrations", description: "Add AI capabilities to the tools and platforms you already use." },
      { title: "Data-Driven Insights", description: "Turn your data into decisions with smarter systems." },
      { title: "Reduced Errors", description: "Automated processes that are consistent and reliable." },
      { title: "Scalable Efficiency", description: "Systems that let you do more without adding headcount." },
    ],
    approach: [
      { step: "01", title: "Discovery", description: "We identify where AI and automation can deliver the most value in your operations." },
      { step: "02", title: "Planning", description: "We map the solution, data needs and integration points before building." },
      { step: "03", title: "Development", description: "We build and test intelligent systems that fit into your existing workflow." },
      { step: "04", title: "Launch & Optimize", description: "We deploy, monitor and refine so the system keeps improving over time." },
    ],
    techStack: ["Python", "Machine Learning", "OpenAI APIs", "Automation Tools", "Node.js", "Cloud Platforms"],
    industries: ["Healthcare", "Manufacturing", "Logistics", "E-commerce", "Professional Services"],
    faqs: [
      { question: "Do I need a lot of data to use AI?", answer: "Not always. Many automation and AI integrations work well with modest data or existing tools. During discovery we assess what you have and recommend a realistic path." },
      { question: "What kinds of tasks can be automated?", answer: "Common examples include lead handling, data entry, reporting, customer responses and repetitive back-office processes. We focus on tasks that save meaningful time." },
      { question: "Is AI automation secure?", answer: "Yes. We design systems with data protection and access controls in mind and follow security best practices for every integration." },
      { question: "Will AI replace my team?", answer: "Our goal is to support your team, not replace it. Automation handles repetitive work so your people can focus on higher-value tasks." },
    ],
    seo: {
      title: "AI Development and Automation Services",
      description: "ClicknHub builds custom AI solutions, workflow automation and intelligent systems that help businesses improve efficiency and reduce manual work.",
      keywords: ["ai development", "business automation", "workflow automation", "ai integration", "custom ai solutions", "intelligent systems"],
    },
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    shortTitle: "Digital Marketing",
    icon: TrendingUp,
    featured: true,
    excerpt: "SEO, paid advertising, content strategy and analytics that grow visibility and generate qualified leads.",
    heroDescription:
      "We help businesses get found, get clicks and get customers through SEO, paid advertising, content strategy and conversion optimization.",
    intro: [
      "Great products and services still need to be found. ClicknHub builds digital marketing strategies that increase your visibility, drive qualified traffic and turn that traffic into real business.",
      "We combine SEO, paid advertising, content strategy and analytics into a clear plan focused on results. Instead of chasing vanity metrics, we track what matters: leads, sales and return on investment.",
      "Whether you need to rank higher on search, run effective ad campaigns or improve your conversion rate, we tailor the approach to your goals, market and budget.",
    ],
    benefits: [
      { title: "Search Visibility", description: "Rank higher and get found by customers searching for what you offer." },
      { title: "Qualified Traffic", description: "Attract the right visitors, not just more visitors." },
      { title: "Paid Advertising", description: "Targeted campaigns that make your ad budget work harder." },
      { title: "Conversion Optimization", description: "Turn more of your traffic into leads and sales." },
      { title: "Content Strategy", description: "Content that builds authority and supports your rankings." },
      { title: "Clear Reporting", description: "Transparent analytics so you always know what is working." },
    ],
    approach: standardApproach,
    techStack: ["SEO", "Google Ads", "Meta Ads", "Google Analytics", "Content Strategy", "Conversion Optimization"],
    industries: ["Healthcare", "Real Estate", "E-commerce", "Professional Services", "Startups"],
    faqs: [
      { question: "How long does SEO take to show results?", answer: "SEO is a long-term investment. Early improvements often appear within a few months, with stronger results building over time as authority grows. We set realistic expectations upfront." },
      { question: "Do you manage paid ad budgets?", answer: "Yes. We plan, launch and manage campaigns on Google and social platforms, and we optimize continuously to improve your return on ad spend." },
      { question: "How do you measure success?", answer: "We focus on outcomes that matter to your business such as leads, sales and cost per acquisition, and we report on them clearly." },
      { question: "Can you work with my existing marketing team?", answer: "Yes. We often complement in-house teams, providing specialist support where it is needed most." },
    ],
    seo: {
      title: "Digital Marketing Services",
      description: "ClicknHub offers SEO, paid advertising, content strategy and conversion optimization that grow visibility and generate qualified leads.",
      keywords: ["digital marketing", "seo services", "paid advertising", "ppc management", "conversion optimization", "digital marketing agency"],
    },
  },
  {
    slug: "social-media-marketing",
    title: "Social Media Marketing",
    shortTitle: "Social Media Marketing",
    icon: Share2,
    excerpt: "Social media strategy, content creation and campaign management that grow your brand and audience.",
    heroDescription:
      "We help brands grow on social media with clear strategy, engaging content and campaigns that build audience and drive real engagement.",
    intro: [
      "Social media is where many customers discover and judge brands. A weak or inconsistent presence sends the wrong message. ClicknHub helps you show up consistently with content that reflects your brand and connects with your audience.",
      "We handle social media strategy, content creation and campaign management so your channels stay active, on-brand and focused on growth. We plan content around your goals, not just posting for the sake of it.",
      "From building your presence to running targeted campaigns, we help you grow followers who actually matter to your business.",
    ],
    benefits: [
      { title: "Consistent Presence", description: "Regular, on-brand content that keeps your audience engaged." },
      { title: "Content Creation", description: "Scroll-stopping posts, graphics and videos made for social." },
      { title: "Audience Growth", description: "Build a following that is genuinely interested in your brand." },
      { title: "Campaign Management", description: "Targeted campaigns that reach the right people." },
      { title: "Brand Consistency", description: "A unified voice and look across every platform." },
      { title: "Engagement Focus", description: "Content designed to spark interaction, not just views." },
    ],
    approach: standardApproach,
    techStack: ["Content Strategy", "Meta", "Instagram", "LinkedIn", "TikTok", "Campaign Management"],
    industries: ["E-commerce", "Real Estate", "Professional Services", "Startups", "Education"],
    faqs: [
      { question: "Which platforms should my business be on?", answer: "It depends on where your audience spends time. We recommend focusing on the platforms that fit your industry and goals rather than trying to be everywhere." },
      { question: "Do you create the content too?", answer: "Yes. We produce graphics, captions and video content tailored to each platform and aligned with your brand." },
      { question: "Can you run paid social campaigns?", answer: "Yes. We plan and manage paid campaigns to grow reach, engagement and conversions, and we track performance closely." },
      { question: "How often will you post?", answer: "We agree on a posting schedule that fits your goals and capacity, then keep it consistent so your presence stays strong." },
    ],
    seo: {
      title: "Social Media Marketing Services",
      description: "ClicknHub provides social media strategy, content creation and campaign management that grow your brand and audience.",
      keywords: ["social media marketing", "social media management", "content creation", "social media campaigns", "brand growth"],
    },
  },
  {
    slug: "content-writing",
    title: "Content Writing",
    shortTitle: "Content Writing",
    icon: PenLine,
    excerpt: "Website content, SEO blogs, marketing copy and brand storytelling that inform, rank and convert.",
    heroDescription:
      "We create clear, engaging and SEO-friendly content that tells your story, builds authority and helps turn readers into customers.",
    intro: [
      "Words shape how customers understand your business. Weak or generic content fails to build trust or rank on search. ClicknHub creates content that is clear, human and written with both readers and search engines in mind.",
      "We produce website content, SEO blog articles, marketing copy and brand storytelling that reflect your voice and support your goals. Every piece is written to inform, engage and move readers toward action.",
      "From a full website of copy to an ongoing blog program, we help you communicate with clarity and consistency across every touchpoint.",
    ],
    benefits: [
      { title: "SEO-Friendly Writing", description: "Content structured to rank without keyword stuffing." },
      { title: "Clear Brand Voice", description: "Copy that sounds like you and speaks to your audience." },
      { title: "Website Content", description: "Persuasive page copy that supports conversions." },
      { title: "Blog Articles", description: "Helpful, authoritative content that builds search visibility." },
      { title: "Marketing Copy", description: "Words that sell across ads, emails and landing pages." },
      { title: "Brand Storytelling", description: "Narratives that make your business memorable." },
    ],
    approach: standardApproach,
    techStack: ["SEO Writing", "Copywriting", "Content Strategy", "Editing", "Brand Voice"],
    industries: ["Healthcare", "Real Estate", "E-commerce", "Professional Services", "Education"],
    faqs: [
      { question: "Is your content written by humans?", answer: "Yes. Our content is written in a natural, human style and carefully edited. We focus on clarity, accuracy and reader value, not keyword stuffing." },
      { question: "Can you match our brand voice?", answer: "Yes. We take time to understand your tone and audience so the content sounds authentically like your brand." },
      { question: "Do you handle SEO in the content?", answer: "Yes. We research relevant topics and keywords and structure content to perform well in search while staying readable." },
      { question: "Can you provide ongoing blog content?", answer: "Yes. We offer regular content programs to keep your blog active and steadily build search authority." },
    ],
    seo: {
      title: "Content Writing Services",
      description: "ClicknHub creates website content, SEO blogs, marketing copy and brand storytelling that inform, rank and convert.",
      keywords: ["content writing", "seo content writing", "copywriting services", "blog writing", "website content"],
    },
  },
  {
    slug: "digital-branding",
    title: "Digital Branding",
    shortTitle: "Digital Branding",
    icon: Palette,
    featured: true,
    excerpt: "Brand identity, visual systems and strategy that make your business recognizable and trusted online.",
    heroDescription:
      "We build strong, consistent brand identities and digital presence that help your business stand out and earn trust across every channel.",
    intro: [
      "A strong brand makes you memorable and trusted. Inconsistent visuals and unclear messaging make even great businesses look unreliable. ClicknHub helps you build a brand that looks professional and feels credible everywhere it appears.",
      "We develop brand identity, visual systems and brand strategy that give your business a clear, consistent presence. From logos and color systems to how your brand shows up online, we create cohesive identities that scale.",
      "Whether you are launching, rebranding or refining, we help you present a brand that reflects the quality of your work.",
    ],
    benefits: [
      { title: "Brand Identity", description: "Logos, colors and visuals that define who you are." },
      { title: "Visual Systems", description: "Consistent design elements across every touchpoint." },
      { title: "Brand Strategy", description: "Clear positioning and messaging that guide your presence." },
      { title: "Digital Presence", description: "A cohesive look and feel across web and social." },
      { title: "Professional Credibility", description: "A brand that earns trust at first glance." },
      { title: "Scalable Guidelines", description: "Brand rules that keep everything consistent as you grow." },
    ],
    approach: standardApproach,
    techStack: ["Brand Identity", "Visual Design", "Brand Strategy", "Guidelines", "Logo Design"],
    industries: ["Healthcare", "Real Estate", "E-commerce", "Professional Services", "Startups"],
    faqs: [
      { question: "What is included in a brand identity?", answer: "Typically a logo, color palette, typography, visual style and usage guidelines. We tailor the deliverables to your needs and stage of growth." },
      { question: "Can you refresh our existing brand?", answer: "Yes. We can modernize and strengthen your current brand while keeping the elements that already work well." },
      { question: "Do you provide brand guidelines?", answer: "Yes. We deliver clear guidelines so your brand stays consistent across every team and channel." },
      { question: "How is branding different from a logo?", answer: "A logo is one part of a brand. Branding covers the full visual system, messaging and experience that shape how people perceive your business." },
    ],
    seo: {
      title: "Digital Branding Services",
      description: "ClicknHub builds brand identity, visual systems and brand strategy that make your business recognizable and trusted online.",
      keywords: ["digital branding", "brand identity", "brand strategy", "visual identity", "branding agency"],
    },
  },
  {
    slug: "ux-ui-design",
    title: "UX/UI Design",
    shortTitle: "UX/UI Design",
    icon: LayoutGrid,
    excerpt: "User research, wireframes, prototypes and modern interfaces that are easy, intuitive and enjoyable to use.",
    heroDescription:
      "We design intuitive, modern interfaces backed by real user research so your digital products are easy to use and a pleasure to interact with.",
    intro: [
      "Good design is more than looks. If users cannot find what they need or complete a task easily, they leave. ClicknHub designs experiences that are intuitive, clear and enjoyable, which keeps users engaged and improves results.",
      "We combine user research, wireframing, prototyping and interface design to create products that work for real people. Every design decision is guided by usability and your business goals.",
      "From websites and apps to complex platforms, we craft interfaces that reduce friction, build confidence and help users get things done.",
    ],
    benefits: [
      { title: "User Research", description: "Design decisions based on real user needs and behavior." },
      { title: "Intuitive Interfaces", description: "Products that are easy to understand and navigate." },
      { title: "Wireframes & Prototypes", description: "See and test the experience before it is built." },
      { title: "Modern Visual Design", description: "Clean, premium interfaces that feel current." },
      { title: "Improved Conversions", description: "Better usability that turns visitors into customers." },
      { title: "Consistent Systems", description: "Design systems that keep products cohesive as they grow." },
    ],
    approach: standardApproach,
    techStack: ["User Research", "Figma", "Wireframing", "Prototyping", "Design Systems"],
    industries: ["Healthcare", "Logistics", "E-commerce", "Professional Services", "Startups"],
    faqs: [
      { question: "What is the difference between UX and UI?", answer: "UX is how a product works and feels to use, while UI is how it looks. We handle both so your product is intuitive and visually strong." },
      { question: "Do you test designs with users?", answer: "Where it adds value, yes. We use research and prototypes to validate designs before development, reducing costly changes later." },
      { question: "Can you redesign our existing product?", answer: "Yes. We can improve the usability and look of an existing website, app or platform without starting from scratch." },
      { question: "Do you deliver design systems?", answer: "Yes. For larger products we create reusable design systems so everything stays consistent as you add features." },
    ],
    seo: {
      title: "UX/UI Design Services",
      description: "ClicknHub delivers user research, wireframes, prototypes and modern interfaces that are intuitive and enjoyable to use.",
      keywords: ["ux design", "ui design", "user experience design", "interface design", "product design agency"],
    },
  },
  {
    slug: "graphic-design",
    title: "Graphic Design",
    shortTitle: "Graphic Design",
    icon: ImageIcon,
    excerpt: "Marketing graphics, social media designs and brand assets that communicate clearly and look professional.",
    heroDescription:
      "We create polished marketing graphics, social media designs and brand assets that help your business communicate clearly and look its best.",
    intro: [
      "Strong visuals grab attention and communicate faster than words. Poor design undermines your message and your credibility. ClicknHub creates professional graphics that make your brand look sharp across every channel.",
      "We design marketing materials, social media graphics and brand assets that are on-brand, consistent and made for their purpose. Whether it is a campaign, a pitch or a social feed, we help you look the part.",
      "From single assets to full sets of marketing collateral, our designs balance creativity with clarity so your message lands.",
    ],
    benefits: [
      { title: "Marketing Graphics", description: "Eye-catching visuals for campaigns and promotions." },
      { title: "Social Media Designs", description: "On-brand graphics made for each platform." },
      { title: "Brand Assets", description: "Consistent visual elements for all your materials." },
      { title: "Professional Quality", description: "Polished designs that reflect your standards." },
      { title: "Fast Turnaround", description: "Reliable delivery when you need assets quickly." },
      { title: "Brand Consistency", description: "Designs that stay true to your identity." },
    ],
    approach: standardApproach,
    techStack: ["Adobe Photoshop", "Illustrator", "Figma", "Brand Assets", "Print & Digital"],
    industries: ["E-commerce", "Real Estate", "Professional Services", "Startups", "Education"],
    faqs: [
      { question: "What types of graphics do you design?", answer: "We create social media graphics, ads, banners, presentations, brochures, brand assets and more, tailored to your needs." },
      { question: "Will the designs match my brand?", answer: "Yes. We work within your brand guidelines, or help establish them, so every graphic stays consistent." },
      { question: "How fast can you deliver?", answer: "Turnaround depends on scope, but we prioritize reliable delivery and can move quickly for time-sensitive assets." },
      { question: "Do you provide source files?", answer: "Yes. We can provide editable source files and export formats suited to print and digital use." },
    ],
    seo: {
      title: "Graphic Design Services",
      description: "ClicknHub creates marketing graphics, social media designs and brand assets that communicate clearly and look professional.",
      keywords: ["graphic design", "marketing design", "social media graphics", "brand assets", "graphic design agency"],
    },
  },
  {
    slug: "video-editing",
    title: "Video Editing",
    shortTitle: "Video Editing",
    icon: Clapperboard,
    excerpt: "Marketing videos, social clips, brand films and promotional content edited to engage and convert.",
    heroDescription:
      "We edit engaging marketing videos, social clips and brand content that hold attention and help your message stand out.",
    intro: [
      "Video is one of the most powerful ways to connect with an audience, but only when it is edited well. Slow, unclear or low-quality edits lose viewers fast. ClicknHub produces sharp, engaging video content that keeps people watching.",
      "We edit marketing videos, social media clips, brand videos and promotional content designed for your goals and platforms. From pacing and captions to motion and sound, we handle the details that make video effective.",
      "Whether you have raw footage or need help shaping a full video, we turn your content into polished pieces that drive engagement.",
    ],
    benefits: [
      { title: "Marketing Videos", description: "Compelling videos that promote your business and offers." },
      { title: "Social Media Clips", description: "Short, engaging edits made for each platform." },
      { title: "Brand Videos", description: "Story-driven content that builds connection." },
      { title: "Promotional Content", description: "Videos designed to drive action and conversions." },
      { title: "Professional Editing", description: "Clean cuts, motion, captions and sound design." },
      { title: "Platform Optimized", description: "Formats and lengths suited to where they will be seen." },
    ],
    approach: standardApproach,
    techStack: ["Adobe Premiere Pro", "After Effects", "Motion Graphics", "Captioning", "Sound Design"],
    industries: ["E-commerce", "Real Estate", "Professional Services", "Startups", "Education"],
    faqs: [
      { question: "Do you edit footage I already have?", answer: "Yes. We can work with your existing footage to create polished videos, or advise on what additional shots would help." },
      { question: "Can you make videos for social media?", answer: "Yes. We edit short-form content optimized for platforms like Instagram, TikTok and LinkedIn, including captions and correct formats." },
      { question: "Do you add motion graphics?", answer: "Yes. We can add titles, animations and motion graphics to make your videos more dynamic and on-brand." },
      { question: "How long does editing take?", answer: "It depends on length and complexity. We agree on a timeline upfront and keep you updated through revisions." },
    ],
    seo: {
      title: "Video Editing Services",
      description: "ClicknHub edits marketing videos, social clips, brand films and promotional content designed to engage and convert.",
      keywords: ["video editing", "marketing video editing", "social media video", "brand video", "promotional video editing"],
    },
  },
];

export const getServiceBySlug = (slug: string) =>
  services.find((s) => s.slug === slug);

export const featuredServices = services.filter((s) => s.featured);
