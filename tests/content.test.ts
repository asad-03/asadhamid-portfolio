import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { siteContent } from "@/lib/content";
import type { Project } from "@/lib/content";

const supportedPlatforms = new Set([
  "Shopify",
  "WordPress",
  "WooCommerce",
  "Agency Support",
]);

describe("siteContent", () => {
  it("uses Asad Hamid as the live owner identity", () => {
    expect(siteContent.identity.name).toBe("Asad Hamid");
  });

  it("contains exactly six featured projects", () => {
    expect(siteContent.projects).toHaveLength(6);
    expect(new Set(siteContent.projects.map((project) => project.id)).size).toBe(6);
  });

  it("keeps the approved project order and identifiers", () => {
    expect(siteContent.projects.map((project) => project.title)).toEqual([
      "ISAAK",
      "Amanda Jean NYC",
      "INCRELEX",
      "Otto Tiles & Design",
      "Aldan American",
      "Priority1",
    ]);
    expect(siteContent.projects.map((project) => project.id)).toEqual([
      "isaak",
      "amanda-jean-nyc",
      "increlex",
      "otto-tiles",
      "aldan-american",
      "priority1",
    ]);
  });

  it("maps every project to its approved screenshot", () => {
    expect(siteContent.projects.map((project) => project.image)).toEqual([
      "/projects/project-01.webp",
      "/projects/project-02.webp",
      "/projects/project-03.webp",
      "/projects/project-04.webp",
      "/projects/project-05.webp",
      "/projects/project-06.webp",
    ]);
  });

  it("preserves project-specific artwork accents independently of the site brand", () => {
    expect(siteContent.projects.map((project) => project.accent)).toEqual([
      "#d6ff49",
      "#9bc6ff",
      "#ffd9ca",
      "#d4ccff",
      "#b8e6bd",
      "#ffc36e",
    ]);
  });

  it("uses Asad's current phone and WhatsApp details", () => {
    expect(siteContent.contact.phoneDisplay).toBe("+92 334 4029197");
    expect(siteContent.contact.whatsappPhone).toBe("923344029197");
    expect(siteContent.contact.whatsappMessage).toBe(
      "Hi Asad, I’d like to discuss a project with you.",
    );
  });

  it("uses Asad's current email and LinkedIn profile", () => {
    expect(siteContent.contact.email).toBe("asadhamid3@gmail.com");
    expect(siteContent.contact.linkedin).toBe(
      "https://www.linkedin.com/in/asad-hamid/",
    );
  });

  it("removes Ahmad's previous contact values from live content", () => {
    const liveContent = JSON.stringify(siteContent);

    expect(liveContent).not.toContain("923438449566");
    expect(liveContent).not.toContain("ahmadanwer68@gmail.com");
    expect(liveContent).not.toContain("ahmad-anwer-099a431b3");
  });

  it("does not retain unsupported outcome claims", () => {
    for (const project of siteContent.projects) {
      expect(project).not.toHaveProperty("outcome");
    }
  });

  it("keeps every project factual and presentation-ready", () => {
    for (const project of siteContent.projects) {
      expect(supportedPlatforms.has(project.platform)).toBe(true);
      expect(project.title.trim().length).toBeGreaterThan(0);
      expect(project.summary.trim().length).toBeGreaterThan(0);
      expect(project.image).toMatch(/^\/projects\/project-0[1-6]\.webp$/);
      expect(project.scope).toHaveLength(3);
      expect(project.scope.every((item) => item.trim().length > 0)).toBe(true);
      expect(project).not.toHaveProperty("year");
      expect(project).not.toHaveProperty("result");
      expect(project).not.toHaveProperty("outcome");
    }
  });

  it("uses the approved external project URLs", () => {
    expect(siteContent.projects.map((project) => project.href)).toEqual([
      "https://isaak.com.au/",
      "https://amandajeannyc.com/",
      "https://increlex.com/",
      "https://ottotiles.com/",
      "https://aldanamerican.com/",
      "https://www.priority1.com/",
    ]);

    for (const project of siteContent.projects) {
      expect(project.linkType).toBe("external");
    }
  });

  it("requires explicit link behavior only when an href exists", () => {
    for (const projectRecord of siteContent.projects) {
      const project: Project = projectRecord;
      if (project.href) {
        expect(["internal", "external"]).toContain(project.linkType);
      } else {
        expect(project.linkType).toBeUndefined();
      }
    }
  });

  it("does not reserve empty verified-result data", () => {
    for (const projectRecord of siteContent.projects) {
      const project: Project = projectRecord;
      if (project.result) {
        expect(project.result.label.trim().length).toBeGreaterThan(0);
        expect(project.result.value.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it("keeps the four services in their approved order", () => {
    expect(siteContent.services.map(({ number, title }) => ({ number, title }))).toEqual([
      { number: "01", title: "Shopify Development" },
      { number: "02", title: "WordPress & WooCommerce" },
      { number: "03", title: "Webflow Development" },
      { number: "04", title: "Agency Development Support" },
    ]);
  });

  it("defines the Webflow service and preserves agency support copy", () => {
    const webflow = siteContent.services[2];
    const agency = siteContent.services[3];

    expect(webflow.description).toBe(
      "High-end Webflow builds with responsive layouts, custom interactions, smooth animations, and clean CMS structures for brands that want a polished, modern web experience.",
    );
    expect(webflow.capabilities).toEqual([
      "Webflow",
      "CMS",
      "GSAP",
      "Interactions",
      "Responsive builds",
    ]);
    expect(agency).toMatchObject({
      number: "04",
      title: "Agency Development Support",
      description:
        "Reliable white-label implementation for agencies that need pixel-accurate builds, clear communication, and dependable delivery.",
      capabilities: ["Figma to code", "QA", "Retainers", "Overflow support", "Documentation"],
    });
  });

  it("contains exactly five minimal temporary review records", () => {
    expect(siteContent.testimonials).toHaveLength(5);
    expect(new Set(siteContent.testimonials.map((testimonial) => testimonial.id)).size).toBe(5);
    expect(new Set(siteContent.testimonials.map((testimonial) => testimonial.quote))).toHaveLength(5);
    expect(siteContent.testimonials.map((testimonial) => testimonial.client)).toEqual([
      "Ethan Miller",
      "Olivia Carter",
      "Daniel Brooks",
      "Sophia Bennett",
      "Michael Reynolds",
    ]);

    for (const testimonial of siteContent.testimonials) {
      expect(testimonial.quote.length).toBeGreaterThan(100);
    }

    expect(siteContent.testimonials.map((testimonial) => testimonial.quote)).toEqual(
      expect.arrayContaining([
        expect.stringMatching(/Shopify design.*storefront/i),
        expect.stringMatching(/landing pages.*conversion/i),
        expect.stringMatching(/WordPress site.*generate leads/i),
        expect.stringMatching(/Webflow build.*animations/i),
        expect.stringMatching(/Changes were handled quickly.*communication stayed clear/i),
      ]),
    );
  });

  it("keeps the temporary testimonial disclaimer beside the content source", () => {
    const contentSource = readFileSync("lib/content.ts", "utf8");

    expect(contentSource).toContain("// Temporary draft testimonial copy and client names.");
    expect(contentSource).toContain("// Replace with verified client reviews before launch.");
  });

  it("keeps each review to quote and client text without video metadata", () => {
    for (const testimonial of siteContent.testimonials) {
      expect(Object.keys(testimonial).sort()).toEqual(["client", "id", "quote"]);
      expect(testimonial).not.toHaveProperty("video");
      expect(testimonial).not.toHaveProperty("label");
      expect(testimonial).not.toHaveProperty("poster");
      expect(testimonial).not.toHaveProperty("name");
      expect(testimonial).not.toHaveProperty("company");
      expect(testimonial).not.toHaveProperty("role");
      expect(testimonial).not.toHaveProperty("avatar");
      expect(testimonial).not.toHaveProperty("rating");
      expect(testimonial).not.toHaveProperty("project");
      expect(testimonial).not.toHaveProperty("projectType");
      expect(testimonial).not.toHaveProperty("duration");
    }
  });

  it("retains the approved first-person About structure", () => {
    expect(siteContent.about.body).toContain("I work directly");
    expect(siteContent.about.body).toContain("My approach");
    expect(siteContent.about.body).not.toMatch(
      /Ahmad (?:works|builds|helps)|His approach/,
    );
  });
});
