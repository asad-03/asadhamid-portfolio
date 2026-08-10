export type ProjectPlatform = "Shopify" | "WordPress" | "WooCommerce" | "Agency Support";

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

export type AgencyPillar = {
  number: string;
  title: string;
  description: string;
};

export type Service = {
  number: string;
  title: string;
  description: string;
  capabilities: readonly string[];
};

export type ProcessStep = {
  number: string;
  title: string;
  description: string;
};

export type TestimonialReview = {
  id: string;
  quote: string;
  client: string;
};

export type Stat = {
  value: string;
  label: string;
};

export const siteContent = {
  identity: {
    name: "Asad Hamid",
    role: "Shopify · WordPress · Webflow Developer",
    location: "Available worldwide",
    portrait: "/asad-potrait.png",
  },
  navigation: [
    { label: "Work", href: "#work" },
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Testimonials", href: "#testimonials" },
  ],
  contact: {
    phoneDisplay: "+92 334 4029197",
    whatsappPhone: "923344029197",
    whatsappMessage: "Hi Asad, I’d like to discuss a project with you.",
    email: "asadhamid3@gmail.com",
    linkedin: "https://www.linkedin.com/in/asad-hamid/",
  },
  hero: {
    eyebrow: "DEVELOPMENT PARTNER FOR AGENCIES — SHOPIFY · WORDPRESS · WEBFLOW",
    headline: ["You keep the client.", "I build the site."],
    intro:
      "White-label Shopify, WordPress, and Webflow development for agencies and brands that need accurate builds, dependable delivery, and a partner who stays invisible to the end client.",
    ctas: {
      whatsapp: "WhatsApp Asad",
      email: "Email Asad",
      work: "View selected work",
    },
    availability: "Open to agency partnerships and a few select direct projects.",
    scrollCue: "Scroll",
  },
  technologies: [
    "Shopify",
    "Shopify Plus",
    "Liquid",
    "WordPress",
    "WooCommerce",
    "Webflow",
    "Figma to Code",
    "CRO",
    "Performance",
    "White-Label Delivery",
  ],
  projectsIntro: {
    eyebrow: "02 / SELECTED WORK",
    heading: "Work we've shipped as a studio. For real businesses.",
    intro:
      "A selection of Shopify, WordPress, and Webflow projects my partner and I have delivered — for our own clients and as the build team behind agency partners.",
  },
  projects: [
    {
      id: "isaak",
      title: "ISAAK",
      platform: "Shopify",
      scope: ["Shopify Theme", "CRO", "Responsive Build"],
      summary:
        "A conversion-first Shopify storefront for an Australian furniture brand, built to make a deep catalogue of bedroom and living products easy to browse, compare, and buy.",
      image: "/projects/project-01.webp",
      href: "https://isaak.com.au/",
      linkType: "external",
      accent: "#d6ff49",
    },
    {
      id: "amanda-jean-nyc",
      title: "Amanda Jean NYC",
      platform: "Shopify",
      scope: ["Shopify Theme", "Email Marketing", "E-commerce UX"],
      summary:
        "A fashion storefront on Shopify built around product discovery and campaign-led merchandising, with a consistent journey stitched across the site and email.",
      image: "/projects/project-02.webp",
      href: "https://amandajeannyc.com/",
      linkType: "external",
      accent: "#9bc6ff",
    },
    {
      id: "increlex",
      title: "INCRELEX",
      platform: "WordPress",
      scope: ["WordPress", "Elementor", "Responsive Build"],
      summary:
        "A responsive healthcare information site in WordPress and Elementor, structured so patients, caregivers, and clinical audiences each find what they need quickly.",
      image: "/projects/project-03.webp",
      href: "https://increlex.com/",
      linkType: "external",
      accent: "#ffd9ca",
    },
    {
      id: "otto-tiles",
      title: "Otto Tiles & Design",
      platform: "Shopify",
      scope: ["Shopify Theme", "Custom App", "CRO"],
      summary:
        "A design-led Shopify build for a specialist tile brand, pairing a custom storefront with tailored app functionality and purchase journeys tuned for conversion.",
      image: "/projects/project-04.webp",
      href: "https://ottotiles.com/",
      linkType: "external",
      accent: "#d4ccff",
    },
    {
      id: "aldan-american",
      title: "Aldan American",
      platform: "WooCommerce",
      scope: ["WordPress", "WooCommerce", "Responsive E-commerce"],
      summary:
        "A custom WordPress + WooCommerce store for an automotive suspension manufacturer, presenting technical, spec-heavy products through a clear, responsive buying flow.",
      image: "/projects/project-05.webp",
      href: "https://aldanamerican.com/",
      linkType: "external",
      accent: "#b8e6bd",
    },
    {
      id: "priority1",
      title: "Priority1",
      platform: "WordPress",
      scope: ["WordPress", "Feathery Forms", "HubSpot"],
      summary:
        "A custom WordPress site for a freight and logistics company, wired with Feathery form journeys and HubSpot so lead capture is structured and sales-ready.",
      image: "/projects/project-06.webp",
      href: "https://www.priority1.com/",
      linkType: "external",
      accent: "#ffc36e",
    },
  ] satisfies Project[],
  agencies: {
    eyebrow: "HOW I WORK WITH AGENCIES",
    heading: "Your build team, under your brand.",
    intro:
      "Agencies bring me in to deliver the development while they own the client relationship. I stay in the background, match your process, and ship work your client assumes came from your own team.",
    pillars: [
      {
        number: "01",
        title: "Invisible & white-label",
        description:
          "I work under your brand, on your tools, with no trace back to me. Your client only ever sees you.",
      },
      {
        number: "02",
        title: "Pixel-accurate from Figma",
        description:
          "Designs get built the way they were drawn — spacing, states, and interactions included, not approximated.",
      },
      {
        number: "03",
        title: "Clear, low-maintenance comms",
        description:
          "Async updates, honest timelines, and no chasing. You always know where the build stands.",
      },
      {
        number: "04",
        title: "Retainers & overflow",
        description:
          "Ongoing capacity for the months you're slammed, so you can say yes to work without hiring ahead of it.",
      },
    ] satisfies AgencyPillar[],
  },
  servicesIntro: {
    eyebrow: "WHAT I BUILD",
    heading: "The right build fits the business — not whichever theme loaded first.",
    intro:
      "Every implementation should suit the business, the team who'll run it, and the customer using it. The platform serves that, never the other way around.",
  },
  services: [
    {
      number: "01",
      title: "Agency Development Support (White-Label)",
      description:
        "Dependable behind-the-scenes delivery for agencies: pixel-accurate builds, clean handoffs, retainers, and overflow capacity when your pipeline outruns your team.",
      capabilities: ["Figma to Code", "QA", "Retainers", "Overflow", "Documentation"],
    },
    {
      number: "02",
      title: "Shopify Development",
      description:
        "Custom themes, section systems, product experiences, app integrations, speed work, and ongoing storefront support.",
      capabilities: ["Liquid", "Shopify Plus", "Theme 2.0", "CRO", "App integrations"],
    },
    {
      number: "03",
      title: "WordPress & WooCommerce",
      description:
        "Purpose-built WordPress with tidy CMS architecture, custom fields, WooCommerce, and performance-first front ends.",
      capabilities: ["Custom themes", "ACF", "WooCommerce", "PHP", "Performance"],
    },
    {
      number: "04",
      title: "Webflow Development",
      description:
        "Polished Webflow builds with responsive layouts, smooth GSAP interactions, and clean CMS structures for brands that want a modern, animated feel.",
      capabilities: ["Webflow", "CMS", "GSAP", "Interactions", "Responsive"],
    },
  ] satisfies Service[],
  processIntro: {
    eyebrow: "THE WORKING RHYTHM",
    heading: "Plain enough to brief a team. Precise enough to build from.",
  },
  process: [
    {
      number: "01",
      title: "Understand",
      description:
        "The goals, the audience, the constraints, and the business problem hiding behind the ticket.",
    },
    {
      number: "02",
      title: "Build",
      description:
        "A maintainable implementation that works with the platform instead of forcing it.",
    },
    {
      number: "03",
      title: "Refine",
      description:
        "Responsive QA, performance passes, and the interaction details that make it feel finished.",
    },
    {
      number: "04",
      title: "Support",
      description:
        "A clean handoff, real documentation, and help after launch as the business shifts.",
    },
  ] satisfies ProcessStep[],
  testimonialsIntro: {
    eyebrow: "CLIENT & PARTNER FEEDBACK",
    heading: "Clients and agency partners. In their words.",
  },
  testimonials: [
    {
      id: "client-01",
      quote:
        "Asad took our Shopify design and turned it into a fast, polished storefront without losing the details that mattered. The build was clean, responsive, and easy for our team to manage after launch.",
      client: "Ethan Miller",
    },
    {
      id: "client-02",
      quote:
        "We worked with Asad across landing pages, conversion improvements, and campaign updates. He understood both the development side and what the marketing team actually needed.",
      client: "Olivia Carter",
    },
    {
      id: "client-03",
      quote:
        "Our WordPress site needed to do more than look good — it needed to generate leads. Asad improved the user journey, form experience, mobile layout, and overall reliability of the site.",
      client: "Daniel Brooks",
    },
    {
      id: "client-04",
      quote:
        "The Webflow build came out polished and responsive, with animations that feel smooth and intentional. The interactions added personality without making the site feel heavy or difficult to use.",
      client: "Sophia Bennett",
    },
    {
      id: "client-05",
      quote:
        "What stood out most was how easy Asad was to work with. Changes were handled quickly, communication stayed clear, and we always knew what was happening with the project.",
      client: "Michael Reynolds",
    },
  ] satisfies TestimonialReview[],
  about: {
    eyebrow: "ABOUT",
    primary:
      "Good development gets out of the way — the site is quick, the team can run it, and the customer never has to guess what's next.",
    body:
      "I build alongside a partner as a small, hands-on studio. We work directly with founders, in-house teams, and agencies, turning designs and requirements into Shopify, WordPress, and Webflow sites that hold up after launch. The work is practical and detail-led, and we care as much about month three as we do about launch day.",
    signal: "Direct collaboration · No handoffs",
  },
  stats: [
    { value: "100+", label: "projects" },
    { value: "5+", label: "years" },
    { value: "3", label: "client types" },
    { value: "1:1", label: "direct collaboration" },
  ] satisfies Stat[],
  contactCta: {
    label: "Open to agency partnerships & select projects",
    heading: "Let's build something your clients will thank you for.",
    phoneLabel: "WhatsApp / Call",
    emailLabel: "Email",
  },
  footer: {
    identity: "Asad Hamid — Shopify · WordPress · Webflow Developer",
    location: "Available worldwide",
    copyright: "© 2026",
  },
  metadata: {
    title: "Asad Hamid — Shopify · WordPress · Webflow Developer",
    description:
      "White-label Shopify, WordPress, and Webflow development for agencies and brands that need accurate builds and dependable delivery.",
    url: "https://asadhamid.co",
    siteName: "Asad Hamid",
  },
} as const;
