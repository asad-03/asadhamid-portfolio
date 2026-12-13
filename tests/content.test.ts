import { describe, expect, it } from "vitest";
import { siteContent } from "@/lib/content";
import type { Project } from "@/lib/content";

describe("agency-first siteContent", () => {
  it("centralizes the approved Hero positioning and availability", () => {
    expect(siteContent.identity.name).toBe("Asad Hamid");
    expect(siteContent.hero).toEqual({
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
    });
  });

  it("uses the same approved technology strip for both marquees", () => {
    expect(siteContent.technologies).toEqual([
      "Shopify",
      "Shopify Plus",
      "Liquid",
      "WordPress",
      "WooCommerce",
      "Webflow",
      "Figma to Code",
      "CRO",
      "Performance",
      "Configurators",
      "White-Label Delivery",
    ]);
  });

  it("keeps the approved project order, URLs, screenshots, summaries, and scopes", () => {
    expect(siteContent.projects.map(({ title, platform, summary, scope }) => ({
      title,
      platform,
      summary,
      scope,
    }))).toEqual([
      {
        title: "ISAAK",
        platform: "Shopify",
        summary: "A conversion-first Shopify storefront for an Australian furniture brand, built to make a deep catalogue of bedroom and living products easy to browse, compare, and buy.",
        scope: ["Shopify Theme", "CRO", "Responsive Build"],
      },
      {
        title: "Amanda Jean NYC",
        platform: "Shopify",
        summary: "A fashion storefront on Shopify built around product discovery and campaign-led merchandising, with a consistent journey stitched across the site and email.",
        scope: ["Shopify Theme", "Email Marketing", "E-commerce UX"],
      },
      {
        title: "INCRELEX",
        platform: "WordPress",
        summary: "A responsive healthcare information site in WordPress and Elementor, structured so patients, caregivers, and clinical audiences each find what they need quickly.",
        scope: ["WordPress", "Elementor", "Responsive Build"],
      },
      {
        title: "Otto Tiles & Design",
        platform: "Shopify",
        summary: "A design-led Shopify build for a specialist tile brand, pairing a custom storefront with tailored app functionality and purchase journeys tuned for conversion.",
        scope: ["Shopify Theme", "Custom App", "CRO"],
      },
      {
        title: "Aldan American",
        platform: "WooCommerce",
        summary: "A custom WordPress + WooCommerce store for an automotive suspension manufacturer, presenting technical, spec-heavy products through a clear, responsive buying flow.",
        scope: ["WordPress", "WooCommerce", "Responsive E-commerce"],
      },
      {
        title: "Priority1",
        platform: "WordPress",
        summary: "A custom WordPress site for a freight and logistics company, wired with Feathery form journeys and HubSpot so lead capture is structured and sales-ready.",
        scope: ["WordPress", "Feathery Forms", "HubSpot"],
      },
    ]);
    expect(siteContent.projects.map((project) => project.href)).toEqual([
      "https://isaak.com.au/",
      "https://amandajeannyc.com/",
      "https://increlex.com/",
      "/work/otto-tiles",
      "https://aldanamerican.com/",
      "https://www.priority1.com/",
    ]);
    expect(siteContent.projects.map((project) => project.image)).toEqual([
      "/projects/project-01.webp",
      "/projects/project-02.webp",
      "/projects/project-03.webp",
      "/projects/project-04.webp",
      "/projects/project-05.webp",
      "/projects/project-06.webp",
    ]);
  });

  it("centralizes the Selected Work and Agency section copy", () => {
    expect(siteContent.projectsIntro).toEqual({
      eyebrow: "02 / SELECTED WORK",
      heading: "Work we've shipped as a studio. For real businesses.",
      intro: "A selection of Shopify, WordPress, and Webflow projects my partner and I have delivered — for our own clients and as the build team behind agency partners.",
    });
    expect(siteContent.agencies.pillars.map(({ title }) => title)).toEqual([
      "Invisible & white-label",
      "Pixel-accurate from Figma",
      "Clear, low-maintenance comms",
      "Retainers & overflow",
    ]);
  });

  it("defines five services in the approved agency-first order and exact capabilities", () => {
    expect(siteContent.services.map(({ number, title, capabilities }) => ({ number, title, capabilities }))).toEqual([
      { number: "01", title: "Agency Development Support (White-Label)", capabilities: ["Figma to Code", "QA", "Retainers", "Overflow", "Documentation"] },
      { number: "02", title: "Shopify Development", capabilities: ["Liquid", "Shopify Plus", "Theme 2.0", "CRO", "App integrations"] },
      { number: "03", title: "WordPress & WooCommerce", capabilities: ["Custom themes", "ACF", "WooCommerce", "PHP", "Performance"] },
      { number: "04", title: "Webflow Development", capabilities: ["Webflow", "CMS", "GSAP", "Interactions", "Responsive"] },
      { number: "05", title: "Made-to-Order & Configurator Builds", capabilities: ["Configurators", "Pricing logic", "Option sets", "Cart & checkout", "Mobile"] },
    ]);
  });

  it("centralizes Process, Testimonials, About, CTA, and footer copy", () => {
    expect(siteContent.processIntro.heading).toBe("Plain enough to brief a team. Precise enough to build from.");
    expect(siteContent.process.map((step) => step.description)).toEqual([
      "The goals, the audience, the constraints, and the business problem hiding behind the ticket.",
      "A maintainable implementation that works with the platform instead of forcing it.",
      "Responsive QA, performance passes, and the interaction details that make it feel finished.",
      "A clean handoff, real documentation, and help after launch as the business shifts.",
    ]);
    expect(siteContent.testimonialsIntro.heading).toBe("Clients and agency partners. In their words.");
    expect(siteContent.testimonials).toEqual([
      {
        id: "client-01",
        quote: "Asad took our website from a rough idea to something that actually felt like our brand. He was able to work with our existing content, improve the overall structure, and make everything feel much more polished. I especially appreciated how quickly he understood what we were trying to achieve without needing everything spelled out.",
        name: "Mo Cheng",
        company: "Goodcar Map PDX, Teragy Solar",
      },
      {
        id: "client-02",
        quote: "We’ve worked with a number of developers over the years, and Asad stands out for being dependable and easy to work with. He didn’t just follow instructions — he caught issues, suggested better solutions, and kept things moving. The finished site was professional, functional, and exactly what we needed.",
        name: "Charles Levine",
        company: "Laketown Mills",
      },
      {
        id: "client-03",
        quote: "I had a very good experience working with Asad. He was patient with all my feedback and revisions and never made the process feel difficult. The attention to detail was impressive, especially when it came to making sure the site looked right across different screen sizes. I’m very happy with the final result.",
        name: "David",
        company: "Sinupulse",
      },
      {
        id: "client-04",
        quote: "Asad was great to work with from start to finish. He understood the technical requirements quickly, communicated clearly, and was able to take care of the details without a lot of back and forth. The quality of the work was excellent, and I’d be happy to work with him again.",
        name: "Brent Siemers",
        company: "Admios",
      },
    ]);
    expect(siteContent.about.primary).toBe("Good development gets out of the way — the site is quick, the team can run it, and the customer never has to guess what's next.");
    expect(siteContent.stats).toEqual([
      { value: "100+", label: "projects" },
      { value: "5+", label: "years" },
      { value: "3", label: "client types" },
      { value: "1:1", label: "direct collaboration" },
    ]);
    expect(siteContent.contactCta.heading).toBe("Let's build something your clients will thank you for.");
    expect(siteContent.footer.identity).toBe("Asad Hamid — Shopify · WordPress · Webflow Developer");
  });

  it("preserves Asad contacts and excludes old contact values", () => {
    expect(siteContent.contact).toMatchObject({
      phoneDisplay: "+92 334 4029197",
      whatsappPhone: "923344029197",
      email: "asadhamid3@gmail.com",
      linkedin: "https://www.linkedin.com/in/asad-hamid/",
    });
    const liveContent = JSON.stringify(siteContent);
    expect(liveContent).not.toMatch(/923438449566|ahmadanwer68@gmail\.com|ahmad-anwer-099a431b3/);
  });

  it("keeps project records factual and free of unsupported result claims", () => {
    expect(siteContent.projects).toHaveLength(6);
    for (const projectRecord of siteContent.projects) {
      const project: Project = projectRecord;
      expect(project.scope).toHaveLength(3);
      expect(project.linkType).toBe(project.href?.startsWith("/") ? "internal" : "external");
      expect(project).not.toHaveProperty("outcome");
      expect(project).not.toHaveProperty("result");
    }
  });
});
