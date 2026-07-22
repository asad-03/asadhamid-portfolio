import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const css = readFileSync("app/globals.css", "utf8");

function rule(selector: string): string {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = css.match(new RegExp(`${escaped}\\s*\\{([^}]*)\\}`));
  expect(match, `Missing CSS rule for ${selector}`).not.toBeNull();
  return match?.[1] ?? "";
}

describe("final WhatsApp CTA spacing", () => {
  it("keeps stable inline padding and a three-column layout", () => {
    const link = rule(".contact__whatsapp");
    expect(link).toContain("display: grid");
    expect(link).toContain("grid-template-columns: auto minmax(0, 1fr) auto");
    expect(link).toContain("padding: 1.75rem 2rem");
    expect(rule(".contact__whatsapp:hover")).not.toMatch(/padding|margin/);
  });

  it("anchors the icon while moving only text and arrow on hover", () => {
    const icon = rule(".contact__whatsapp-icon");
    expect(icon).toContain("width: 3.5rem");
    expect(icon).toContain("height: 3.5rem");
    expect(icon).toContain("transform: none");
    expect(rule(".contact__whatsapp:hover .contact__whatsapp-text")).toContain(
      "transform: translateX(0.5rem)",
    );
    expect(rule(".contact__whatsapp:hover .contact__whatsapp-arrow")).toContain(
      "transform: translate(0.375rem, -0.375rem)",
    );
  });

  it("uses deliberate compact mobile spacing", () => {
    expect(css).toMatch(
      /@media \(max-width: 560px\)[\s\S]*?\.contact__whatsapp\s*\{[^}]*column-gap:\s*0\.875rem;[^}]*padding:\s*1\.375rem 1\.125rem;/,
    );
    expect(css).toMatch(
      /@media \(max-width: 560px\)[\s\S]*?\.contact__whatsapp-icon\s*\{[^}]*width:\s*2\.75rem;[^}]*height:\s*2\.75rem;/,
    );
  });
});
