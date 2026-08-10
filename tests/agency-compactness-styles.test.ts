import { readFileSync } from "node:fs";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

const css = readFileSync("app/globals.css", "utf8");
let styleElement: HTMLStyleElement;

function findRule(selector: string, media?: string) {
  const sheet = styleElement.sheet;
  if (!sheet) throw new Error("Agency stylesheet was not parsed");

  const rules = media
    ? Array.from(sheet.cssRules).find(
        (rule): rule is CSSMediaRule =>
          rule instanceof CSSMediaRule && rule.conditionText === media,
      )?.cssRules
    : sheet.cssRules;

  const rule = Array.from(rules ?? []).find(
    (candidate): candidate is CSSStyleRule =>
      candidate instanceof CSSStyleRule && candidate.selectorText === selector,
  );

  if (!rule) throw new Error(`Missing CSS rule: ${selector}`);
  return rule.style;
}

function property(style: CSSStyleDeclaration, name: string) {
  return style.getPropertyValue(name);
}

beforeAll(() => {
  styleElement = document.createElement("style");
  styleElement.textContent = css;
  document.head.append(styleElement);
});

afterAll(() => styleElement.remove());

describe("Agency compact editorial layout", () => {
  it("keeps the section and intro composition within the approved compact scale", () => {
    expect(property(findRule(".agencies"), "padding-block")).toBe(
      "clamp(4.75rem, 7vw, 7rem)",
    );
    const intro = findRule(".agencies__intro");
    expect(property(intro, "border-bottom")).toBe("");
    expect(property(intro, "padding-bottom")).toBe(
      "clamp(2.25rem, 3vw, 3.25rem)",
    );
    expect(property(findRule(".agencies__intro-grid"), "margin-top")).toBe(
      "clamp(1.25rem, 2vw, 1.75rem)",
    );
    expect(property(findRule(".agencies__intro-grid"), "gap")).toBe(
      "clamp(2rem, 5vw, 5rem)",
    );
    expect(property(findRule(".agencies__intro h2"), "font-size")).toBe(
      "clamp(2.5rem, 3.6vw, 4.25rem)",
    );
    expect(property(findRule(".agencies__intro h2"), "line-height")).toBe(
      "0.96",
    );
  });

  it("confines decoration to the upper section and removes the crosshair treatment", () => {
    const backdrop = findRule(".agencies__backdrop-word");
    const atmosphere = findRule(".agencies__atmosphere");

    expect(property(backdrop, "font-size")).toBe("clamp(5.5rem, 13vw, 13rem)");
    expect(property(backdrop, "top")).toBe("clamp(1.5rem, 3vw, 2.5rem)");
    expect(property(atmosphere, "inset")).not.toBe("0");
    expect(property(atmosphere, "height")).toBe("clamp(15rem, 30vw, 24rem)");
    expect(property(atmosphere, "border-block")).toBe("");
    expect(property(atmosphere, "background")).not.toContain("linear-gradient");
  });

  it("uses compact pillars with rules bounded to their content grid", () => {
    const list = findRule(".agencies__pillars");
    const pillar = findRule(".agencies__pillar");
    const article = findRule(".agencies__pillar article");
    const evenArticle = findRule(
      ".agencies__pillar:nth-child(even) article",
    );

    expect(property(list, "margin-top")).toBe("clamp(2.25rem, 3.5vw, 3.5rem)");
    expect(property(list, "border-top")).toBe("");
    expect(property(list, "border-bottom")).toBe(
      "1px solid rgba(245, 240, 232, 0.18)",
    );
    expect(property(pillar, "border-top")).toBe("1px solid rgba(245, 240, 232, 0.18)");
    expect(property(pillar, "border-bottom")).toBe("");
    expect(property(article, "min-height")).toBe("");
    expect(property(article, "padding")).toBe(
      "clamp(2.25rem, 3vw, 3rem) clamp(1.5rem, 2.75vw, 3rem)",
    );
    expect(property(evenArticle, "padding-top")).toBe(
      "clamp(2.75rem, 3.5vw, 3.5rem)",
    );
  });

  it("tightens pillar typography and keeps mobile spacing contained", () => {
    expect(property(findRule(".agencies__pillar h3"), "font-size")).toBe(
      "clamp(1.7rem, 2.1vw, 2.4rem)",
    );
    expect(property(findRule(".agencies__pillar p"), "max-width")).toBe("38ch");
    expect(property(findRule(".agencies__pillar p"), "margin-top")).toBe("0.75rem");
    expect(property(findRule(".agencies__pillar p"), "line-height")).toBe("1.5");

    const mobile = "(max-width: 560px)";
    expect(property(findRule(".agencies", mobile), "padding-block")).toBe("4rem");
    expect(property(findRule(".agencies__backdrop-word", mobile), "font-size")).toBe(
      "clamp(4.5rem, 25vw, 7rem)",
    );
    expect(property(findRule(".agencies__pillar article", mobile), "padding")).toBe(
      "2.15rem 0.25rem",
    );
  });
});
