import { beforeAll, describe, expect, it, vi } from "vitest";
import type { Metadata } from "next";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { homepageJsonLd, sitePages } from "@/lib/site";

const title = "White-Label Shopify & WordPress Developer for Agencies – Asad Hamid";
const description =
  "Your agency keeps the client. I build the site: white-label Shopify, WordPress and Webflow development, plus custom pricing calculators and product configurators.";

vi.mock("next/font/google", () => ({
  Bricolage_Grotesque: () => ({ variable: "--font-display" }),
  Manrope: () => ({ variable: "--font-body" }),
}));

let metadata: Metadata;

beforeAll(async () => {
  ({ metadata } = await import("@/app/layout"));
});

describe("production metadata domain", () => {
  it("uses the www origin for the metadata base, canonical and Open Graph URL", () => {
    expect(metadata.metadataBase?.toString()).toBe("https://www.asadhamid.co/");
    expect(metadata.alternates).toMatchObject({ canonical: "/" });
    expect(metadata.openGraph).toMatchObject({ url: "https://www.asadhamid.co" });
  });

  it("uses the agency-focused title and description everywhere", () => {
    expect(metadata.title).toBe(title);
    expect(metadata.description).toBe(description);
    expect(metadata.openGraph).toMatchObject({ title, description });
    expect(metadata.twitter).toMatchObject({ title, description });
  });

  it("ships a 1200×630 link preview image with a large Twitter card", () => {
    const image = { url: "/og-image.jpg", width: 1200, height: 630 };
    expect(metadata.openGraph).toMatchObject({ images: [expect.objectContaining(image)] });
    expect(metadata.twitter).toMatchObject({
      card: "summary_large_image",
      images: [expect.objectContaining(image)],
    });
  });
});

describe("sitemap and robots", () => {
  it("lists every page in the page list on the www origin", () => {
    const entries = sitemap();
    expect(entries).toHaveLength(sitePages.length);
    expect(entries[0]).toMatchObject({ url: "https://www.asadhamid.co/" });
  });

  it("allows crawling and points to the sitemap", () => {
    expect(robots()).toMatchObject({
      rules: { userAgent: "*", allow: "/" },
      sitemap: "https://www.asadhamid.co/sitemap.xml",
    });
  });
});

describe("homepage structured data", () => {
  it("describes Asad as a Person and the site as a WebSite, with no LocalBusiness", () => {
    const graph = homepageJsonLd()["@graph"];
    expect(graph.map((node) => node["@type"])).toEqual(["Person", "WebSite"]);
    expect(graph[0]).toMatchObject({
      name: "Asad Hamid",
      image: "https://www.asadhamid.co/asad-hamid-portrait.webp",
      sameAs: ["https://www.linkedin.com/in/asad-hamid/"],
    });
  });
});
