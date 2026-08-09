import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const css = readFileSync("app/globals.css", "utf8");

function rule(selector: string): string {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = css.match(new RegExp(`${escaped}\\s*\\{([^}]*)\\}`));
  expect(match, `Missing CSS rule for ${selector}`).not.toBeNull();
  return match?.[1] ?? "";
}

describe("Selected Work CSS", () => {
  it("uses only the intended structural divider rules", () => {
    expect(rule(".projects__intro")).toContain("border-bottom: 1px solid var(--line)");
    expect(rule(".featured-project")).not.toContain("border-block");
    expect(rule(".featured-project--opening")).toContain(
      "border-bottom: 1px solid var(--line)",
    );
    expect(rule(".featured-project--closing")).toContain(
      "border-top: 1px solid var(--line)",
    );
    expect(rule(".project-meta__topline")).not.toContain("border-bottom");
    expect(rule(".project-meta__result")).not.toContain("border-left");
    expect(rule(".project-meta__link")).toContain("border-bottom: 1px solid currentColor");
  });

  it("uses natural placement and second-row card borders without generated grid items", () => {
    expect(css).not.toMatch(/\.projects__pairs::(?:before|after)/);
    expect(css).not.toMatch(
      /\.projects__pairs\s*>\s*\.project-card[^{]*\{[^}]*grid-row/,
    );
    expect(rule(".projects__pairs")).toContain(
      "grid-template-columns: repeat(2, minmax(0, 1fr))",
    );
    expect(rule(".project-card")).toContain("min-width: 0");
    expect(rule(".project-card")).toContain("width: 100%");

    const secondRow = rule(".projects__pairs > .project-card:nth-child(n + 3)");
    expect(secondRow).toContain("border-top: 1px solid var(--line)");
    expect(secondRow).toContain("padding-top: clamp(2rem, 3vw, 3rem)");
    expect(css).toMatch(
      /@media \(max-width: 820px\)[\s\S]*?\.projects__pairs\s*>\s*\.project-card:nth-child\(n \+ 3\)\s*\{[^}]*border-top:\s*0;[^}]*padding-top:\s*0;/,
    );
  });

  it("uses whitespace as the primary project-group separator", () => {
    expect(rule(".projects__grid")).toContain("gap: clamp(4rem, 7vw, 7rem)");
    expect(rule(".projects__pairs")).toContain("row-gap: clamp(4rem, 6vw, 6rem)");
    expect(rule(".projects__pairs")).toContain(
      "column-gap: clamp(1.25rem, 2.5vw, 2.5rem)",
    );
    expect(rule(".project-card")).toContain("padding-block: 0");
  });

  it("styles scope items as lightweight wrapping editorial tags", () => {
    const scope = rule(".project-meta__scope");
    const item = rule(".project-meta__scope li");

    expect(scope).toContain("flex-wrap: wrap");
    expect(scope).toContain("gap: 0.5rem");
    expect(scope).toContain("margin-top: 1rem");
    expect(item).toContain("display: inline-flex");
    expect(item).toContain("min-height: 30px");
    expect(item).toContain("max-width: 100%");
    expect(item).toContain("border: 1px solid var(--line)");
    expect(item).toContain("border-radius: 999px");
    expect(item).toContain("padding: 0.35rem 0.7rem");
    expect(item).toContain("background: rgba(245, 240, 232, 0.42)");
    expect(item).toContain("font-weight: 600");
    expect(item).toContain("overflow-wrap: anywhere");
    expect(item).toContain("white-space: normal");
  });

  it("enforces one 1920 by 1080 media ratio at every breakpoint", () => {
    expect(rule(".project-media__browser")).toContain("aspect-ratio: 1920 / 1080");
    expect(css).not.toContain("aspect-ratio: 16 / 10");
    expect(css).not.toContain("aspect-ratio: 4 / 3");
    expect(rule(".project-media .media-fallback__image")).toContain("object-fit: cover");
    expect(rule(".project-media .media-fallback__image")).toContain(
      "object-position: top center",
    );
  });
});
