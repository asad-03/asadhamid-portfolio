import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Agencies } from "@/components/agencies";

vi.mock("@/hooks/use-agency-motion", () => ({ useAgencyMotion: vi.fn() }));

afterEach(cleanup);

describe("For Agencies", () => {
  it("renders a semantic editorial section from the centralized four-pillar model", () => {
    render(<Agencies />);

    expect(screen.getByText("HOW I WORK WITH AGENCIES")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Your build team, under your brand." })).toBeInTheDocument();
    expect(screen.getByText("Agencies bring me in to deliver the development while they own the client relationship. I stay in the background, match your process, and ship work your client assumes came from your own team.")).toBeInTheDocument();

    const list = screen.getByRole("list", { name: "Agency partnership principles" });
    const pillars = within(list).getAllByRole("listitem");
    expect(pillars).toHaveLength(4);
    expect(pillars.map((pillar) => within(pillar).getByRole("heading", { level: 3 }).textContent)).toEqual([
      "Invisible & white-label",
      "Pixel-accurate from Figma",
      "Clear, low-maintenance comms",
      "Retainers & overflow",
    ]);
  });

  it("does not use icon-heavy or interactive card affordances", () => {
    const { container } = render(<Agencies />);
    const list = container.querySelector(".agencies__pillars");
    expect(list?.querySelector("svg, a, button")).toBeNull();
    expect(container.querySelectorAll(".agencies__pillar article")).toHaveLength(4);
  });

  it("provides the premium editorial layers without exposing decoration", () => {
    const { container } = render(<Agencies />);

    expect(container.querySelector(".agencies")).toHaveClass("agencies--brand");
    const backdrop = container.querySelector(".agencies__backdrop-word");
    expect(backdrop).toHaveTextContent("AGENCY PARTNER");
    expect(backdrop).toHaveAttribute("aria-hidden", "true");
    expect(container.querySelector(".agencies__atmosphere")).toHaveAttribute("aria-hidden", "true");
    expect(container.querySelectorAll(".agencies__pillar-number")).toHaveLength(4);
    expect(container.querySelectorAll(".agencies__pillar-copy")).toHaveLength(4);
  });
});
