import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Specialism } from "@/components/specialism";
import { siteContent } from "@/lib/content";

vi.mock("@/hooks/use-section-choreography", () => ({ useSectionChoreography: vi.fn() }));
vi.mock("@/components/motion/reveal-text", () => ({ RevealText: ({ text }: { text: string }) => <h2>{text}</h2> }));

afterEach(cleanup);

describe("Specialism", () => {
  it("renders the approved editorial heading and eight ordered semantic rows", () => {
    const { container } = render(<Specialism />);
    const rows = Array.from(container.querySelectorAll(".specialism__row"));

    expect(screen.getByText("SPECIALISM")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "When the price depends on the choices." })).toBeInTheDocument();
    expect(container.querySelector(".specialism__intro")).toHaveClass("section-heading");
    expect(container.querySelector(".specialism__intro")).not.toHaveClass("section-heading--split");
    expect(rows).toHaveLength(8);
    expect(rows.map((row) => within(row as HTMLElement).getByRole("term").textContent)).toEqual(["Sticker Shuttle", "Sticker Bull", "Spectra Prints", "LogoJet", "Specialty Engraving", "American Awards & Promotions", "Pearl Nano", "Otto Tiles & Design"]);
    expect(container.querySelector("dl")).toBeInTheDocument();
    const links = container.querySelectorAll("a, button");
    expect(links).toHaveLength(1);
    expect(links[0]).toHaveAttribute("href", "/shopify-configurator-development");
  });

  it("supports optional future imagery without rendering empty image wrappers", () => {
    expect(siteContent.specialism.items.every((item) => item.image == null)).toBe(true);
    const { container } = render(<Specialism />);

    expect(container.querySelector(".specialism__image")).toBeNull();
    expect(container.querySelector("img")).toBeNull();
  });
});
