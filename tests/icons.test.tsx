import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { WhatsAppIcon } from "@/components/icons";

afterEach(cleanup);

describe("WhatsAppIcon", () => {
  it("inherits the surrounding button color while preserving its brand path", () => {
    const { container } = render(<WhatsAppIcon />);
    const svg = container.querySelector("svg");
    const path = container.querySelector("path");

    expect(svg).toBeInTheDocument();
    expect(svg).toHaveAttribute("aria-hidden", "true");
    expect(path).toHaveAttribute("fill", "currentColor");
  });
});
