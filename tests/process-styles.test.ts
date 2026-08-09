import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const css = readFileSync("app/globals.css", "utf8");

describe("Process editorial progression styles", () => {
  it("removes all obsolete timeline, line, node, marker, and index styles", () => {
    expect(css).not.toMatch(/\.process-timeline/);
    expect(css).not.toMatch(/\.process-stage__(?:marker|point|index)/);
  });

  it("keeps the four-column desktop and vertical mobile stage layouts", () => {
    expect(css).toMatch(
      /\.process-stages__list\s*\{[^}]*display:\s*grid;[^}]*grid-template-columns:\s*repeat\(4,\s*minmax\(0,\s*1fr\)\);/s,
    );
    expect(css).toMatch(
      /@media \(max-width: 560px\)[\s\S]*?\.process-stages__list\s*\{[^}]*display:\s*block;/,
    );
  });

  it("keeps decorative numbers in normal flow and spacing variation transform-free", () => {
    expect(css).toMatch(
      /\.process-stage__number\s*\{(?![^}]*position:\s*absolute)[^}]*display:\s*block;/s,
    );
    expect(css).toMatch(
      /\.process-stage:nth-child\(2n\)\s*\{[^}]*(?:margin|padding)-top:\s*[^;]+;/s,
    );
    expect(css).not.toMatch(
      /\.process-stage:nth-child\(2n\)\s*\{[^}]*transform:/s,
    );
  });
});
