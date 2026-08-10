import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { siteContent } from "@/lib/content";

const projectRoot = process.cwd();
const css = readFileSync(join(projectRoot, "app/globals.css"), "utf8");

describe("hero layout contract", () => {
  it("keeps the complete approved headline", () => {
    expect(siteContent.hero.headline).toEqual([
      "You keep the client.",
      "I build the site.",
    ]);
  });

  it("does not distribute hero content through an expanding grid row", () => {
    const heroGrid = css.match(/\.hero__grid\s*\{([^}]+)\}/)?.[1] ?? "";
    expect(heroGrid).not.toContain("grid-template-rows: auto 1fr auto");
    expect(heroGrid).toContain("grid-template-rows: auto auto auto");
  });

  it("clips reveal movement vertically without clipping words horizontally", () => {
    const lineMask = css.match(/\.hero__line-mask\s*\{([^}]+)\}/)?.[1] ?? "";
    expect(lineMask).toContain("overflow-x: visible");
    expect(lineMask).toMatch(/overflow-y:\s*(hidden|clip)/);
  });

  it("uses the controlled hero type token", () => {
    expect(css).toContain("--font-hero: clamp(2.25rem, 4.25vw, 4rem)");
    expect(css).toContain("--font-hero: clamp(2.25rem, 5.5vw, 2.875rem)");
    expect(css).toContain("--font-hero: clamp(1.875rem, 9vw, 2.5rem)");
    expect(css).not.toContain("--font-hero: clamp(2.6rem, 5.25vw, 5rem)");
    expect(css).not.toContain("--font-hero: clamp(2.6rem, 6vw, 3.25rem)");
    expect(css).not.toContain("--font-hero: clamp(2.25rem, 10vw, 2.75rem)");
  });

  it("layers the integrated portrait above the headline on desktop", () => {
    const headlineWrap = css.match(/\.hero__headline-wrap\s*\{([^}]+)\}/)?.[1] ?? "";
    const headline = css.match(/\.hero__headline\s*\{([^}]+)\}/)?.[1] ?? "";
    const portrait = css.match(/\.hero__portrait-stage\s*\{([^}]+)\}/)?.[1] ?? "";

    expect(headlineWrap).toContain("z-index: 1");
    expect(headline).toContain("z-index: 2");
    expect(portrait).toContain("z-index: 3");
  });

  it("keeps platform badges shadow-free", () => {
    const badge = css.match(/\.platform-tag\s*\{([^}]+)\}/)?.[1] ?? "";
    expect(badge).toContain("box-shadow: none");
    expect(badge).toContain("background: var(--cream)");
  });

  it("tightens the headline-to-intro gap without changing CTA spacing", () => {
    const heroIntro = css.match(/\.hero__intro\s*\{([^}]+)\}/)?.[1] ?? "";
    const heroActions = css.match(/\.hero__actions\s*\{([^}]+)\}/)?.[1] ?? "";

    expect(heroIntro).toContain("margin-top: clamp(1.75rem, 3vw, 2.75rem)");
    expect(heroIntro).not.toContain("margin-top: clamp(3.25rem, 4.6vw, 4.5rem)");
    expect(heroActions).toContain("margin-top: clamp(1.5rem, 2vw, 2rem)");
  });

  it.each(["shopify", "wordpress", "webflow"])("ships the %s brand mark locally", (brand) => {
    expect(existsSync(join(projectRoot, `public/icons/brands/${brand}.svg`))).toBe(true);
  });
});
