export type ProjectPlatform =
  | "Shopify"
  | "WordPress"
  | "WooCommerce"
  | "Agency Support";

export type ProjectLinkType = "internal" | "external";

export type ProjectResult = {
  label: string;
  value: string;
};

export type Project = {
  id: string;
  title: string;
  platform: ProjectPlatform;
  year?: string;
  scope: readonly string[];
  summary: string;
  image: string;
  href?: string;
  linkType?: ProjectLinkType;
  accent: string;
  result?: ProjectResult;
};

export type Service = {
  number: string;
  title: string;
  description: string;
  capabilities: string[];
};

export type ProcessStep = {
  number: string;
  title: string;
  description: string;
};

export type TestimonialVideo = {
  id: string;
  video: string;
  label: string;
};

export type Stat = {
  value: string;
  label: string;
};

export const siteContent = {
  identity: {
    name: "Ahmad Anwer",
    role: "Shopify & WordPress Developer",
    location: "Available worldwide",
    availability: "Available for selected projects",
    headline: ["I build storefronts", "that move businesses", "forward."],
    intro:
      "Custom Shopify and WordPress development for brands, businesses, and agencies that care about speed, detail, and measurable growth.",
    portrait: "/images/ahmad-portrait.png",
    aboutImage: "/images/ahmad-about.jpg",
  },
  contact: {
    whatsappPhone: "923438449566",
    whatsappMessage:
      "Hi Ahmad, I saw your portfolio and would like to discuss a Shopify or WordPress project.",
    email: "ahmadanwer68@gmail.com",
    linkedin: "https://www.linkedin.com/in/ahmad-anwer-099a431b3/",
  },
  technologies: [
    "Shopify",
    "Shopify Plus",
    "Liquid",
    "WordPress",
    "WooCommerce",
    "PHP",
    "JavaScript",
    "Custom Themes",
    "Performance",
    "CRO",
    "Agency Support",
  ],
  projects: [
    {
      id: "isaak",
      title: "ISAAK",
      platform: "Shopify",
      scope: [
        "Shopify Theme Development",
        "Conversion Rate Optimisation",
        "Responsive Development",
      ],
      summary:
        "A conversion-focused Shopify storefront for an Australian furniture brand, designed to make a large catalogue of bedroom and living products easier to explore and shop.",
      image: "/projects/project-01.webp",
      href: "https://isaak.com.au/",
      linkType: "external",
      accent: "#d6ff49",
    },
    {
      id: "amanda-jean-nyc",
      title: "Amanda Jean NYC",
      platform: "Shopify",
      scope: ["Shopify Theme Development", "Email Marketing", "E-commerce UX"],
      summary:
        "A fashion-focused Shopify storefront supporting product discovery, campaign-led merchandising, and a cohesive customer journey across the website and email channel.",
      image: "/projects/project-02.webp",
      href: "https://amandajeannyc.com/",
      linkType: "external",
      accent: "#9bc6ff",
    },
    {
      id: "increlex",
      title: "INCRELEX",
      platform: "WordPress",
      scope: [
        "WordPress Development",
        "Elementor Development",
        "Responsive Implementation",
      ],
      summary:
        "A responsive healthcare information website built in WordPress and Elementor, with a structured content experience for patients, caregivers, and healthcare audiences.",
      image: "/projects/project-03.webp",
      href: "https://increlex.com/",
      linkType: "external",
      accent: "#ffd9ca",
    },
    {
      id: "otto-tiles",
      title: "Otto Tiles & Design",
      platform: "Shopify",
      scope: [
        "Shopify Theme Development",
        "Custom Shopify App",
        "Conversion Rate Optimisation",
      ],
      summary:
        "A design-led Shopify commerce experience for a specialist tile brand, combining custom storefront development, tailored app functionality, and conversion-focused user journeys.",
      image: "/projects/project-04.webp",
      href: "https://ottotiles.com/",
      linkType: "external",
      accent: "#d4ccff",
    },
    {
      id: "aldan-american",
      title: "Aldan American",
      platform: "WooCommerce",
      scope: [
        "Custom WordPress Development",
        "WooCommerce Development",
        "Responsive E-commerce",
      ],
      summary:
        "A custom WordPress and WooCommerce storefront for an automotive suspension manufacturer, presenting technical products through a structured and responsive buying experience.",
      image: "/projects/project-05.webp",
      href: "https://aldanamerican.com/",
      linkType: "external",
      accent: "#b8e6bd",
    },
    {
      id: "priority1",
      title: "Priority1",
      platform: "WordPress",
      scope: ["Custom WordPress Development", "Feathery Forms", "HubSpot Integration"],
      summary:
        "A custom WordPress experience for a freight and logistics company, supported by Feathery form journeys and HubSpot integration for structured lead capture.",
      image: "/projects/project-06.webp",
      href: "https://www.priority1.com/",
      linkType: "external",
      accent: "#ffc36e",
    },
  ] satisfies Project[],
  services: [
    {
      number: "01",
      title: "Shopify Development",
      description:
        "Custom themes, section systems, product experiences, app integrations, speed improvements, and ongoing storefront support.",
      capabilities: ["Liquid", "Shopify Plus", "Theme 2.0", "CRO", "App integrations"],
    },
    {
      number: "02",
      title: "WordPress & WooCommerce",
      description:
        "Purpose-built WordPress experiences with clean CMS architecture, custom fields, WooCommerce, and performance-first front ends.",
      capabilities: ["Custom themes", "ACF", "WooCommerce", "PHP", "Performance"],
    },
    {
      number: "03",
      title: "Agency Development Support",
      description:
        "Reliable white-label implementation for agencies that need pixel-accurate builds, clear communication, and dependable delivery.",
      capabilities: ["Figma to code", "QA", "Retainers", "Overflow support", "Documentation"],
    },
  ] satisfies Service[],
  process: [
    {
      number: "01",
      title: "Understand",
      description: "Goals, audience, constraints, content, and the real business problem behind the request.",
    },
    {
      number: "02",
      title: "Build",
      description: "A maintainable implementation using the platform properly instead of fighting it.",
    },
    {
      number: "03",
      title: "Refine",
      description: "Responsive QA, performance checks, interaction polish, and content-level details.",
    },
    {
      number: "04",
      title: "Support",
      description: "A clean handoff, practical documentation, and help after launch when the business changes.",
    },
  ] satisfies ProcessStep[],
  testimonials: [
    {
      id: "client-01",
      video: "/testimonials/client-01.mp4",
      label: "Client testimonial video 1",
    },
    {
      id: "client-02",
      video: "/testimonials/client-02.mp4",
      label: "Client testimonial video 2",
    },
    {
      id: "client-03",
      video: "/testimonials/client-03.mp4",
      label: "Client testimonial video 3",
    },
    {
      id: "client-04",
      video: "/testimonials/client-04.mp4",
      label: "Client testimonial video 4",
    },
    {
      id: "client-05",
      video: "/testimonials/client-05.mp4",
      label: "Client testimonial video 5",
    },
  ] satisfies TestimonialVideo[],
  stats: [
    { value: "100+", label: "Projects supported" },
    { value: "5+", label: "Years building" },
    { value: "3", label: "Client types served" },
    { value: "1:1", label: "Direct collaboration" },
  ] satisfies Stat[],
  about: {
    statement:
      "The best development work feels invisible: the site is fast, the team can manage it, and the customer always knows what to do next.",
    body:
      "I work directly with founders, internal teams, and agencies to turn designs and business requirements into reliable Shopify and WordPress experiences. My approach is practical, detail-oriented, and focused on what happens after launch—not only how the first screen looks.",
  },
} as const;
