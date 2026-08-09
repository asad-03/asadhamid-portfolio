import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const css = readFileSync("app/globals.css", "utf8");

function rule(selector: string) {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return css.match(new RegExp(`${escaped}\\s*\\{([^}]*)\\}`))?.[1] ?? "";
}

describe("About compact editorial split", () => {
  it("uses a compact display headline and smaller supporting statement", () => {
    expect(rule(".about__headline")).toMatch(
      /max-width:\s*10ch;[\s\S]*font-size:\s*clamp\(3rem,\s*4vw,\s*4\.5rem\);[\s\S]*line-height:\s*0\.95;/,
    );
    expect(rule(".about__supporting")).toMatch(
      /max-width:\s*20ch;[\s\S]*font-size:\s*clamp\(1\.5rem,\s*2vw,\s*2\.25rem\);[\s\S]*line-height:\s*1\.1;/,
    );
    expect(rule(".about__stage")).not.toContain("min-height");
  });

  it("renders stats as a four-column editorial row without card surfaces", () => {
    expect(rule(".about__stats")).toMatch(
      /position:\s*relative;[\s\S]*grid-template-columns:\s*repeat\(4,\s*minmax\(0,\s*1fr\)\);/,
    );
    expect(rule(".about__stat")).not.toMatch(
      /background|border-radius|box-shadow|backdrop-filter|min-height/,
    );
    expect(css).toMatch(
      /\.about__stat \+ \.about__stat\s*\{[^}]*border-left:\s*1px solid rgba\(245,\s*240,\s*232,\s*0\.2\);/,
    );
  });

  it("uses compact tablet and mobile layouts without oversized type", () => {
    expect(css).toMatch(
      /@media \(max-width: 820px\)[\s\S]*?\.about__stats\s*\{[^}]*grid-template-columns:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\);/,
    );
    expect(css).toMatch(
      /@media \(max-width: 560px\)[\s\S]*?\.about__headline\s*\{[^}]*font-size:\s*clamp\(2\.5rem,\s*12vw,\s*3\.5rem\);/,
    );
  });
});
