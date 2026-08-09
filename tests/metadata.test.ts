import { beforeAll, describe, expect, it, vi } from "vitest";
import type { Metadata } from "next";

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
});
