import { cleanup, render, screen } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { afterEach, describe, expect, it } from "vitest";
import { About } from "@/components/about";
import { siteContent } from "@/lib/content";

afterEach(cleanup);

describe("Phase 9 typography and About composition", () => {
  it("loads Bricolage Grotesque and Manrope through the root layout", () => {
    const layout = readFileSync("app/layout.tsx", "utf8");
    const css = readFileSync("app/globals.css", "utf8");

    expect(layout).toContain("Bricolage_Grotesque");
    expect(layout).toContain("Manrope");
    expect(layout).toContain('weight: ["600", "700", "800"]');
    expect(layout).toContain('weight: ["400", "500", "600", "700"]');
    expect(layout).toContain('variable: "--font-display"');
    expect(layout).toContain('variable: "--font-body"');
    expect(layout).toContain(
      '<html lang="en" className={`${bricolage.variable} ${manrope.variable}`}>',
    );
    expect(css).toContain("--font-heading: var(--font-display)");
    expect(css).toContain("--font-ui: var(--font-body)");
    expect(css).toContain("font-family: var(--font-ui), sans-serif");
    expect(css).toContain("font-family: var(--font-heading), sans-serif");
    expect(css).not.toContain("--font-bricolage");
    expect(css).not.toContain("--font-manrope");
  });

  it("renders the compact headline and supporting hierarchy with all approved content", () => {
    const { container } = render(<About />);

    expect(screen.getAllByRole("heading", { level: 2 })).toHaveLength(1);
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "Good development gets out of the way — the site is quick, the team can run it, and the customer never has to guess what's next.",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        "I build alongside a partner as a small, hands-on studio. We work directly with founders, in-house teams, and agencies, turning designs and requirements into Shopify, WordPress, and Webflow sites that hold up after launch. The work is practical and detail-led, and we care as much about month three as we do about launch day.",
      ),
    ).toHaveClass("about__body");
    expect(screen.getByText(siteContent.about.body)).toBeInTheDocument();
    siteContent.stats.forEach((stat) => {
      expect(screen.getByText(stat.value)).toBeInTheDocument();
      expect(screen.getByText(stat.label)).toBeInTheDocument();
    });
    expect(container.querySelector(".about__headline.reveal")).toBeNull();
    expect(container.querySelector(".about__stats")?.parentElement).toHaveClass(
      "container",
    );
  });

  it("separates the masked frame from the breakout portrait", () => {
    const { container } = render(<About />);

    expect(container.querySelector(".about__portrait-frame")).toBeInTheDocument();
    expect(container.querySelector(".about__portrait")).toBeInTheDocument();
    expect(
      container.querySelector(".about__portrait-frame .about__portrait"),
    ).toBeNull();
  });

  it("keeps the oversized decorative word out of the accessibility tree", () => {
    const { container } = render(<About />);
    const decorativeWord = container.querySelector(".about__backdrop-word");

    expect(decorativeWord).toHaveTextContent("ABOUT");
    expect(decorativeWord).toHaveAttribute("aria-hidden", "true");
  });
});
