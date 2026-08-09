import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const css = readFileSync("app/globals.css", "utf8");

describe("Services row layout", () => {
  it("removes arrow styling and gives content the freed grid width", () => {
    expect(css).not.toContain(".service__icon");
    expect(css).not.toMatch(/\.service:hover\s+\.service__icon/);
    expect(css).toMatch(
      /\.service\s*\{[^}]*grid-template-columns:\s*6rem minmax\(0, 1fr\);/s,
    );
  });

  it("keeps capability pills wrapping without horizontal overflow", () => {
    expect(css).toMatch(/\.service__body ul\s*\{[^}]*flex-wrap:\s*wrap;/s);
    expect(css).toMatch(/\.service__body\s*\{[^}]*min-width:\s*0;/s);
  });

  it("uses two-column rows at tablet and mobile breakpoints", () => {
    expect(css).toMatch(
      /@media \(max-width: 820px\)[\s\S]*?\.service\s*\{[^}]*grid-template-columns:\s*3rem 1fr;/,
    );
    expect(css).toMatch(
      /@media \(max-width: 560px\)[\s\S]*?\.service\s*\{[^}]*grid-template-columns:\s*2\.2rem 1fr;/,
    );
  });
});
