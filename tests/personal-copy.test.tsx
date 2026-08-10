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
      "You keep the client. I build the site.",
    );
  });

  it("presents the About section in Asad's first-person voice", () => {
    const { container } = render(<About />);

    expect(screen.getByText("ABOUT", { selector: ".section-kicker" })).toBeInTheDocument();
    expect(screen.getByText(/I build alongside a partner/)).toBeInTheDocument();
    expect(screen.getByText(/month three/)).toBeInTheDocument();
    expect(container).not.toHaveTextContent(/Ahmad works|Ahmad builds|Ahmad helps|His approach/);
  });
});
