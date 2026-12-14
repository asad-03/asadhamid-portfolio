import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render } from "@testing-library/react";
import { KineticText } from "@/components/motion/kinetic-text";

afterEach(cleanup);

describe("kinetic text", () => {
  it("separates lines with a space so the heading text reads as words", () => {
    const { getByRole } = render(
      <KineticText as="h2" text="Let's build something your clients will thank you for." lines={["Let's build something", "your clients will thank you for."]} managed={false} />,
    );
    expect(getByRole("heading").textContent).toBe("Let's build something your clients will thank you for.");
  });

  it("adds no extra space to a single-line heading", () => {
    const { getByRole } = render(<KineticText as="h3" text="One line" managed={false} />);
    expect(getByRole("heading").textContent).toBe("One line");
  });
});
