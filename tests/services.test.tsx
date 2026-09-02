import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Services } from "@/components/services";

vi.mock("@/hooks/use-section-choreography", () => ({
  useSectionChoreography: vi.fn(),
}));

vi.mock("@/components/motion/reveal-text", () => ({
  RevealText: ({ text }: { text: string }) => <h2>{text}</h2>,
}));

afterEach(cleanup);

describe("Services", () => {
  it("renders five ordered content-driven service rows", () => {
    const { container } = render(<Services />);
    const rows = Array.from(container.querySelectorAll<HTMLElement>(".service"));

    expect(rows).toHaveLength(5);
    expect(rows.map((row) => within(row).getByRole("heading", { level: 3 }).textContent)).toEqual([
      "Agency Development Support (White-Label)",
      "Shopify Development",
      "WordPress & WooCommerce",
      "Webflow Development",
      "Made-to-Order & Configurator Builds",
    ]);
    expect(rows.map((row) => row.querySelector(".service__number")?.textContent)).toEqual([
      "01",
      "02",
      "03",
      "04",
      "05",
    ]);
  });

  it("renders the approved configurator capabilities as semantic list content", () => {
    render(<Services />);
    const row = screen.getByRole("heading", { name: "Made-to-Order & Configurator Builds" }).closest(".service");

    expect(within(row as HTMLElement).getAllByRole("listitem").map((item) => item.textContent)).toEqual(["Configurators", "Pricing logic", "Option sets", "Cart & checkout", "Mobile"]);
  });

  it("renders every Webflow capability as semantic list content", () => {
    render(<Services />);
    const row = screen.getByRole("heading", { name: "Webflow Development" }).closest(".service");

    expect(row).not.toBeNull();
    expect(within(row as HTMLElement).getAllByRole("listitem").map((item) => item.textContent)).toEqual([
      "Webflow",
      "CMS",
      "GSAP",
      "Interactions",
      "Responsive",
    ]);
  });

  it("contains no arrow or other fake row interaction affordance", () => {
    const { container } = render(<Services />);

    for (const row of container.querySelectorAll(".service")) {
      expect(row.querySelector("svg")).toBeNull();
      expect(row.querySelector("a, button")).toBeNull();
    }
    expect(container.querySelector(".service__icon")).toBeNull();
  });
});
