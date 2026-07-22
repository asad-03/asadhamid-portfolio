import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const css = readFileSync("app/globals.css", "utf8");
const component = readFileSync("components/testimonials.tsx", "utf8");

describe("testimonial carousel styles", () => {
  it("uses a native horizontal rail without persistent translation", () => {
    expect(css).toMatch(/\.testimonials__viewport\s*\{[^}]*overflow-x:\s*auto;/s);
    expect(css).toMatch(/\.testimonials__rail\s*\{[^}]*display:\s*flex;/s);
    expect(css).not.toMatch(/\.testimonials__rail\s*\{[^}]*transform:/s);
    expect(component).toContain("onPanEnd={handlePanEnd}");
    expect(component).not.toMatch(/<motion\.div[^>]*\sdrag=/s);
    expect(component).not.toContain("window.scrollTo");
    expect(component).toContain('block: "nearest"');
    expect(component).toContain('inline: "center"');
  });

  it("provides video-only cards and accessible controls", () => {
    expect(css).toMatch(/\.testimonial-video-card\s*\{[^}]*position:\s*relative;/s);
    expect(css).toMatch(/\.testimonial-video-card__control\s*\{[^}]*min-width:\s*[^;]+;[^}]*min-height:\s*[^;]+;/s);
    expect(css).toMatch(/\.testimonials__nav\s*\{[^}]*min-width:\s*[^;]+;[^}]*min-height:\s*[^;]+;/s);
  });

  it("removes obsolete poster and testimonial metadata styles", () => {
    expect(css).not.toContain(".testimonial-card__fallback");
    expect(css).not.toContain(".testimonial-card__content");
    expect(css).not.toContain(".testimonial-card__duration");
    expect(css).not.toContain(".testimonial-card__index");
    expect(css).not.toContain(".testimonial-card blockquote");
  });
});
