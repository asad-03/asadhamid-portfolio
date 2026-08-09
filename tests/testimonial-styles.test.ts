import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const css = readFileSync("app/globals.css", "utf8");

describe("text review carousel styles", () => {
  it("removes the native video rail and every testimonial media selector", () => {
    expect(css).not.toContain(".testimonials__viewport");
    expect(css).not.toContain(".testimonials__rail");
    expect(css).not.toContain(".testimonial-video-card");
    expect(css).not.toContain(".testimonial-video-card__media");
    expect(css).not.toContain(".testimonial-video-card__control");
  });

  it("constrains the Swiper to the portfolio grid without partial-card widths", () => {
    expect(css).toMatch(
      /\.testimonials__carousel\s*\{[^}]*width:\s*min\(100%,\s*var\(--container\)\);[^}]*min-width:\s*0;[^}]*padding-inline:\s*var\(--gutter\);/s,
    );
    expect(css).toMatch(/\.testimonials__swiper\s*\{[^}]*min-width:\s*0;/s);
    expect(css).not.toMatch(/\.testimonial-review-card\s*\{[^}]*width:/s);
    expect(css).not.toContain("82vw");
  });

  it("uses editorial rules and the established display/body typography", () => {
    expect(css).toMatch(
      /\.testimonial-review-card\s*\{[^}]*border-top:\s*1px solid var\(--brand\);/s,
    );
    expect(css).toMatch(
      /\.testimonial-review-card blockquote\s*\{[^}]*font-family:\s*var\(--font-heading\),\s*sans-serif;/s,
    );
    expect(css).toMatch(
      /\.testimonial-review-card__client\s*\{[^}]*font-family:\s*var\(--font-ui\),\s*sans-serif;/s,
    );
  });

  it("keeps review cards and quote typography compact across breakpoints", () => {
    expect(css).toMatch(
      /\.testimonial-review-card\s*\{[^}]*min-height:\s*clamp\(17\.5rem,\s*21vw,\s*20rem\);/s,
    );
    expect(css).toMatch(
      /\.testimonial-review-card blockquote\s*\{[^}]*font-size:\s*clamp\(1\.15rem,\s*1\.35vw,\s*1\.45rem\);[^}]*font-weight:\s*500;[^}]*line-height:\s*1\.4;/s,
    );
    expect(css).toMatch(
      /\.testimonial-review-card__client\s*\{[^}]*margin-top:\s*clamp\(0\.9rem,\s*1\.5vw,\s*1\.25rem\);[^}]*font-size:\s*0\.875rem;[^}]*font-weight:\s*600;/s,
    );
  });

  it("keeps the carousel controls visually attached to the cards", () => {
    expect(css).toMatch(
      /\.testimonials__control-bar\s*\{[^}]*margin-top:\s*clamp\(0\.75rem,\s*1\.5vw,\s*1\.1rem\);/s,
    );
  });

  it("keeps arrows and pagination understated but usable", () => {
    expect(css).toMatch(
      /\.testimonials__nav\s*\{[^}]*min-width:\s*2\.75rem;[^}]*min-height:\s*2\.75rem;/s,
    );
    expect(css).toMatch(
      /\.testimonials__pagination \.swiper-pagination-bullet\s*\{[^}]*min-width:\s*2rem;[^}]*min-height:\s*2rem;/s,
    );
    expect(css).toMatch(/\.testimonials__nav\s*\{[^}]*font-family:\s*var\(--font-ui\),\s*sans-serif;/s);
  });

  it("does not override Swiper translation ownership", () => {
    expect(css).not.toMatch(/\.testimonials[^}]*\.swiper-wrapper\s*\{[^}]*transform:/s);
    expect(css).not.toMatch(/\.testimonials__swiper\s*\{[^}]*transform:/s);
  });
});
