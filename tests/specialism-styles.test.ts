import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const css = readFileSync("app/globals.css", "utf8");

describe("Specialism header layout", () => {
  it("uses a compact single-column editorial stack rather than a split intro grid", () => {
    expect(css).toMatch(
      /\.section-heading h2,[\s\S]*?font-size:\s*var\(--font-section-xl\);[^}]*line-height:\s*1\.01;/,
    );
    expect(css).toMatch(
      /\.specialism__intro\s*\{[^}]*margin-bottom:\s*clamp\(2\.5rem,\s*4vw,\s*4rem\);/s,
    );
    expect(css).toMatch(
      /\.specialism__copy\s*\{[^}]*max-width:\s*42rem;[^}]*margin-top:\s*clamp\(1\.5rem,\s*2\.5vw,\s*2\.25rem\);[^}]*font-size:\s*var\(--font-body-lg\);[^}]*line-height:\s*1\.65;/s,
    );
  });

  it("keeps its single-column structure at every responsive breakpoint", () => {
    expect(css).not.toMatch(/\.specialism__intro\s*\{[^}]*grid-template-columns:/s);
  });
});
