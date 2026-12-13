import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";

afterEach(cleanup);
import sitemap from "@/app/sitemap";
import { sitePages } from "@/lib/site";
import { siteContent } from "@/lib/content";
import { WorkIndex } from "@/components/subpage/work-index";

vi.mock("next/font/google", () => ({
  Bricolage_Grotesque: () => ({ variable: "--font-display" }),
  Manrope: () => ({ variable: "--font-body" }),
}));

const pages = [
  {
    path: "/white-label-development",
    load: () => import("@/app/white-label-development/page"),
    title: "White-Label Shopify, WordPress & Webflow Development for Agencies",
  },
  {
    path: "/shopify-configurator-development",
    load: () => import("@/app/shopify-configurator-development/page"),
    title: "Custom Shopify Product Configurators & Pricing Calculators",
  },
  {
    path: "/work",
    load: () => import("@/app/work/page"),
    title: "Shopify, WordPress & Configurator Case Studies – Asad Hamid",
  },
  {
    path: "/work/otto-tiles",
    load: () => import("@/app/work/otto-tiles/page"),
    title: "Otto Tiles Case Study: Shopify Trade Accounts & Pricing",
  },
];

describe("stage 2 pages", () => {
  it.each(pages)("$path has its own title, canonical and share card", async ({ path, load, title }) => {
    const { metadata } = await load();
    expect(metadata.title).toEqual({ absolute: title });
    expect(metadata.alternates).toEqual({ canonical: path });
    expect(metadata.openGraph).toMatchObject({ url: `https://www.asadhamid.co${path}` });
    expect(metadata.twitter).toMatchObject({ card: "summary_large_image" });
    expect((metadata.description ?? "").length).toBeLessThanOrEqual(160);
  });

  it("lists every new page in the sitemap", () => {
    const urls = sitemap().map((entry) => entry.url);
    for (const { path } of pages) {
      expect(urls).toContain(`https://www.asadhamid.co${path}`);
    }
    expect(urls).toHaveLength(sitePages.length);
  });

  it("points the main navigation at real pages", () => {
    expect(siteContent.navigation.map((item) => item.href)).toEqual([
      "/work",
      "/white-label-development",
      "/shopify-configurator-development",
      "/#about",
    ]);
  });

  it("links Otto Tiles to its case study instead of the client's site", () => {
    const otto = siteContent.projects.find((project) => project.id === "otto-tiles");
    expect(otto).toMatchObject({ href: "/work/otto-tiles", linkType: "internal" });
  });
});

describe("work index", () => {
  it("links projects with a case study internally and marks the rest as coming soon", () => {
    render(<WorkIndex projects={siteContent.projects} liveSites={{ "otto-tiles": "https://ottotiles.com/" }} />);
    const cards = screen.getAllByRole("listitem");
    expect(cards).toHaveLength(siteContent.projects.length);
    const otto = cards.find((card) => within(card).queryByText("Otto Tiles & Design"));
    expect(within(otto!).getByRole("link", { name: /Read the case study/ })).toHaveAttribute(
      "href",
      "/work/otto-tiles",
    );
    expect(screen.getAllByText("Case study coming soon")).toHaveLength(siteContent.projects.length - 1);
  });

  it("filters by platform", async () => {
    render(<WorkIndex projects={siteContent.projects} liveSites={{}} />);
    const shopify = screen.getByRole("button", { name: "Shopify" });
    fireEvent.click(shopify);
    const shopifyCount = siteContent.projects.filter((project) => project.platform === "Shopify").length;
    expect(await screen.findAllByRole("listitem")).toHaveLength(shopifyCount);
    expect(shopify).toHaveAttribute("aria-pressed", "true");
  });
});
