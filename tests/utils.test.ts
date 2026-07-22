import { describe, expect, it } from "vitest";
import { buildWhatsAppUrl, cn } from "@/lib/utils";

describe("buildWhatsAppUrl", () => {
  it("normalizes the phone and encodes the message", () => {
    expect(buildWhatsAppUrl("+92 343 8449566", "Hello Ahmad & team")).toBe(
      "https://wa.me/923438449566?text=Hello%20Ahmad%20%26%20team",
    );
  });
});

describe("cn", () => {
  it("joins truthy class names", () => {
    expect(cn("a", false, "b", undefined)).toBe("a b");
  });
});
