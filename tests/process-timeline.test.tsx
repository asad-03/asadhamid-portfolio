import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Process } from "@/components/process";

vi.mock("@/hooks/use-section-choreography", () => ({
  useSectionChoreography: vi.fn(),
}));

afterEach(cleanup);

describe("Working Rhythm number-led stages", () => {
  it("renders the approved heading with blue accent words and no secondary reveal owner", () => {
    const { container } = render(<Process />);
    const heading = screen.getByRole("heading", {
      level: 2,
      name: "Plain enough to brief a team. Precise enough to build from.",
    });

    expect(heading).toHaveTextContent(
      "Plain enough to brief a team. Precise enough to build from.",
    );
    expect(
      within(heading).getByText("team.", { selector: ".process__accent" }),
    ).toBeInTheDocument();
    expect(
      within(heading).getByText("build", { selector: ".process__accent" }),
    ).toBeInTheDocument();
    expect(container.querySelector(".reveal-text")).toBeNull();
    expect(container.querySelector(".reveal")).toBeNull();
  });

  it("renders one semantic stage list with the four unchanged stages", () => {
    const { container } = render(<Process />);
    const list = screen.getByRole("list", { name: "Development process" });
    const stages = within(list).getAllByRole("listitem");

    expect(list).toHaveClass("process-stages__list");
    expect(container.querySelector(".process-stages")).toContainElement(
      list,
    );
    expect(stages).toHaveLength(4);
    expect(stages.map((stage) => stage.textContent)).toEqual([
      "01UnderstandThe goals, the audience, the constraints, and the business problem hiding behind the ticket.",
      "02BuildA maintainable implementation that works with the platform instead of forcing it.",
      "03RefineResponsive QA, performance passes, and the interaction details that make it feel finished.",
      "04SupportA clean handoff, real documentation, and help after launch as the business shifts.",
    ]);
    stages.forEach((stage) => {
      expect(stage.children[0]).toHaveClass("process-stage__number");
      expect(stage.children[1]).toHaveClass("process-stage__copy");
    });
  });

  it("keeps only the large decorative number as the progression device", () => {
    const { container } = render(<Process />);
    const numbers = Array.from(
      container.querySelectorAll(".process-stage__number"),
    );

    expect(container.querySelector(".process-timeline")).toBeNull();
    expect(container.querySelector(".process-timeline__track")).toBeNull();
    expect(container.querySelector(".process-stage__marker")).toBeNull();
    expect(container.querySelector(".process-stage__point")).toBeNull();
    expect(container.querySelector(".process-stage__index")).toBeNull();
    expect(numbers).toHaveLength(4);
    numbers.forEach((number) => {
      expect(number).toHaveAttribute("aria-hidden", "true");
    });
  });
});
