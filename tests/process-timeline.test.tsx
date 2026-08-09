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
      name: "Clear enough for the team. Detailed enough for the build.",
    });

    expect(heading).toHaveTextContent(
      "Clear enough for the team. Detailed enough for the build.",
    );
    expect(
      within(heading).getByText("team.", { selector: ".process__accent" }),
    ).toBeInTheDocument();
    expect(
      within(heading).getByText("build.", { selector: ".process__accent" }),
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
      "01UnderstandGoals, audience, constraints, content, and the real business problem behind the request.",
      "02BuildA maintainable implementation using the platform properly instead of fighting it.",
      "03RefineResponsive QA, performance checks, interaction polish, and content-level details.",
      "04SupportA clean handoff, practical documentation, and help after launch when the business changes.",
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
