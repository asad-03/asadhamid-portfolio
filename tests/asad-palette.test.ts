import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const css = readFileSync("app/globals.css", "utf8");

function rule(selector: string) {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return css.match(new RegExp(`${escaped}\\s*\\{([^}]*)\\}`))?.[1] ?? "";
}

describe("Asad semantic color system", () => {
  it("defines the approved burgundy, cream, and ink foundation", () => {
    const root = rule(":root");

    expect(root).toMatch(/--brand:\s*#7a1f3d;/i);
    expect(root).toMatch(/--brand-dark:\s*#5e1730;/i);
    expect(root).toMatch(/--paper:\s*#f5f0e8;/i);
    expect(root).toMatch(/--ink:\s*#171412;/i);
  });

  it("removes legacy blue and lime tokens from the live stylesheet", () => {
    expect(css).not.toMatch(/--(?:blue|blue-deep|lime)\s*:/);
    expect(css).not.toMatch(/var\(--(?:blue|blue-deep|lime)\)/);
    expect(css).not.toContain("#2563eb");
    expect(css).not.toContain("#1649bd");
    expect(css).not.toContain("#d6ff49");
  });

  it("uses semantic brand classes and section treatments", () => {
    expect(rule(".button--brand")).toContain("background: var(--brand)");
    expect(rule(".section--brand")).toContain("background: var(--brand)");
    expect(css).not.toMatch(/\.button--blue\b|\.section--blue\b/);
    expect(rule(".process__accent")).toContain("color: var(--brand)");
    expect(rule(".custom-cursor")).toContain("background: var(--brand)");
    expect(rule(".custom-cursor--active")).not.toMatch(/lime|blue/i);
  });

  it("keeps focus indicators visible on brand and dark surfaces", () => {
    expect(css).toMatch(
      /\.section--brand :focus-visible,[\s\S]*?\.contact :focus-visible\s*\{[^}]*outline-color:\s*var\(--cream\);/,
    );
  });

  it("keeps mobile navigation index text readable on the ink surface", () => {
    expect(rule(".mobile-menu nav a span")).toMatch(
      /color:\s*rgba\(245,\s*240,\s*232,\s*0\.55\);/,
    );
  });
});
