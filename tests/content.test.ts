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

  it("uses WhatsApp as the primary contact", () => {
    expect(siteContent.contact.whatsappPhone).toBe("923438449566");
    expect(siteContent.contact.whatsappMessage.length).toBeGreaterThan(10);
  });

  it("stores Ahmad's verified email and LinkedIn profile", () => {
    expect(siteContent.contact.email).toBe("ahmadanwer68@gmail.com");
    expect(siteContent.contact.linkedin).toBe(
      "https://www.linkedin.com/in/ahmad-anwer-099a431b3/",
    );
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

  it("contains exactly five minimal testimonial video records", () => {
    expect(siteContent.testimonials).toHaveLength(5);
    expect(new Set(siteContent.testimonials.map((testimonial) => testimonial.id)).size).toBe(5);
    expect(siteContent.testimonials.map((testimonial) => testimonial.video)).toEqual([
      "/testimonials/client-01.mp4",
      "/testimonials/client-02.mp4",
      "/testimonials/client-03.mp4",
      "/testimonials/client-04.mp4",
      "/testimonials/client-05.mp4",
    ]);
    expect(siteContent.testimonials.map((testimonial) => testimonial.label)).toEqual([
      "Client testimonial video 1",
      "Client testimonial video 2",
      "Client testimonial video 3",
      "Client testimonial video 4",
      "Client testimonial video 5",
    ]);
  });

  it("does not retain testimonial poster or identity metadata", () => {
    for (const testimonial of siteContent.testimonials) {
      expect(Object.keys(testimonial).sort()).toEqual(["id", "label", "video"]);
      expect(testimonial).not.toHaveProperty("poster");
      expect(testimonial).not.toHaveProperty("quote");
      expect(testimonial).not.toHaveProperty("name");
      expect(testimonial).not.toHaveProperty("company");
      expect(testimonial).not.toHaveProperty("project");
      expect(testimonial).not.toHaveProperty("projectType");
      expect(testimonial).not.toHaveProperty("duration");
    }
  });

  it("uses Ahmad's approved first-person About biography", () => {
    expect(siteContent.about.body).toContain("I work directly");
    expect(siteContent.about.body).toContain("My approach");
    expect(siteContent.about.body).not.toMatch(
      /Ahmad (?:works|builds|helps)|His approach/,
    );
  });
});
