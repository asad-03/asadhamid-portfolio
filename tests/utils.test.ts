import { describe, expect, it } from "vitest";
import { buildWhatsAppUrl, cn } from "@/lib/utils";

describe("buildWhatsAppUrl", () => {
  it("normalizes the phone and encodes the message", () => {
    expect(buildWhatsAppUrl("+1 202 555 0147", "Hello there & team")).toBe(
      "https://wa.me/12025550147?text=Hello%20there%20%26%20team",
    );
  });

  it("builds Asad's live WhatsApp destination from canonical values", () => {
    expect(
      buildWhatsAppUrl("923344029197", "Hi Asad, I’d like to discuss a project with you."),
    ).toBe(
      "https://wa.me/923344029197?text=Hi%20Asad%2C%20I%E2%80%99d%20like%20to%20discuss%20a%20project%20with%20you.",
    );
  });
});

describe("cn", () => {
  it("joins truthy class names", () => {
    expect(cn("a", false, "b", undefined)).toBe("a b");
  });
});
