import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const css = readFileSync("app/globals.css", "utf8");
const revealSource = readFileSync(
  "components/motion/reveal-text.tsx",
  "utf8",
);

describe("typography progressive-enhancement styles", () => {
  it("does not use flex or grid for word wrapping", () => {
    expect(css).not.toMatch(
      /\.reveal-text__(?:visual|line)\s*\{[^}]display:\s*(?:flex|grid)/s,
    );
  });

  it("does not globally hide typography before hydration", () => {
    expect(css).not.toMatch(
      /\.(?:reveal-text|kinetic-text)(?:__\w+)?\s*\{[^}]*(?:opacity:\s*0|visibility:\s*hidden)/s,
    );
  });

  it("uses word-safe clipping masks with normal wrapping whitespace", () => {
    expect(revealSource).toContain('className="reveal-text__mask"');
    expect(revealSource).not.toContain('"\\u00A0"');
    expect(css).toMatch(
      /\.reveal-text__mask\s*\{[^}]*display:\s*inline-block;[^}]*overflow:\s*hidden;/s,
    );
  });
});
