import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { About } from "@/components/about";
import { Hero } from "@/components/hero";

afterEach(cleanup);

describe("personal portfolio voice", () => {
  it("renders the complete hero title as exactly one h1", () => {
    render(<Hero />);

    const headings = screen.getAllByRole("heading", { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveAccessibleName(
      "I build storefronts that move businesses forward.",
    );
  });

  it("presents the About section in Ahmad's first-person voice", () => {
    const { container } = render(<About />);

    expect(screen.getByText("About me")).toBeInTheDocument();
    expect(screen.getByText(/I work directly with founders/)).toBeInTheDocument();
    expect(screen.getByText(/My approach is practical/)).toBeInTheDocument();
    expect(container).not.toHaveTextContent(/Ahmad works|Ahmad builds|Ahmad helps|His approach/);
  });
});
