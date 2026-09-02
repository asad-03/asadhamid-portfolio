import { beforeAll, describe, expect, it, vi } from "vitest";
import type { Metadata } from "next";

const description = "White-label Shopify, WordPress, and Webflow development for agencies and brands — including pricing and configurator builds for made-to-order products.";

vi.mock("next/font/google", () => ({
  Bricolage_Grotesque: () => ({ variable: "--font-display" }),
  Manrope: () => ({ variable: "--font-body" }),
}));

let metadata: Metadata;

beforeAll(async () => {
  ({ metadata } = await import("@/app/layout"));
});

describe("production metadata domain", () => {
  it("uses Asad's production origin for the metadata base and Open Graph URL", () => {
    expect(metadata.metadataBase?.toString()).toBe("https://asadhamid.co/");
    expect(metadata.openGraph).toMatchObject({ url: "https://asadhamid.co" });
  });

  it("propagates the centralized configurator description to standard, Open Graph, and Twitter metadata", () => {
    expect(metadata.description).toBe(description);
    expect(metadata.openGraph).toMatchObject({ description });
    expect(metadata.twitter).toMatchObject({ description });
  });
});
