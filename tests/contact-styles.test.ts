import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const css = readFileSync("app/globals.css", "utf8");

function rule(selector: string): string {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = css.match(new RegExp(`${escaped}\\s*\\{([^}]*)\\}`));
  expect(match, `Missing CSS rule for ${selector}`).not.toBeNull();
  return match?.[1] ?? "";
}

describe("paired contact hierarchy", () => {
  it("gives WhatsApp and email the same editorial channel structure", () => {
    expect(rule(".contact__channels")).toContain(
      "grid-template-columns: repeat(2, minmax(0, 1fr))",
    );
    const channel = rule(".contact__channel");
    expect(channel).toContain("display: grid");
    expect(channel).toContain("border-top: 1px solid var(--line-light)");
    expect(channel).toContain("border-bottom: 1px solid var(--line-light)");
  });

  it("uses display typography for both contact values and UI typography for labels", () => {
    expect(rule(".contact__channel-value")).toContain(
      "font-family: var(--font-heading), sans-serif",
    );
    expect(css).toMatch(
      /\.contact__channel-label,\s*\.contact__channel-action\s*\{[^}]*font-family:\s*var\(--font-ui\), sans-serif;/s,
    );
  });

  it("keeps both channels comfortably tappable in one mobile column", () => {
    expect(css).toMatch(
      /@media \(max-width: 560px\)[\s\S]*?\.contact__channels\s*\{[^}]*grid-template-columns:\s*1fr;/,
    );
    expect(css).toMatch(
      /@media \(max-width: 560px\)[\s\S]*?\.contact__channel\s*\{[^}]*min-height:\s*8rem;/,
    );
  });

  it("gives footer phone and email one shared emphasis class", () => {
    const footerChannel = rule(".contact__footer-channel");
    expect(footerChannel).toContain("color: var(--cream)");
    expect(footerChannel).toContain("font-weight: 650");
  });
});
