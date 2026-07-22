import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Contact } from "@/components/contact";

afterEach(cleanup);

describe("Contact", () => {
  it("uses Ahmad's verified email address", () => {
    render(<Contact />);

    expect(screen.getByRole("link", { name: "ahmadanwer68@gmail.com" })).toHaveAttribute(
      "href",
      "mailto:ahmadanwer68@gmail.com",
    );
  });

  it("opens Ahmad's verified LinkedIn profile safely", () => {
    render(<Contact />);
    const link = screen.getByRole("link", { name: "LinkedIn" });

    expect(link).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/ahmad-anwer-099a431b3/",
    );
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("uses the verified WhatsApp number in the final CTA", () => {
    const { container } = render(<Contact />);

    expect(screen.getByRole("link", { name: /message ahmad on whatsapp/i })).toHaveAttribute(
      "href",
      expect.stringContaining("wa.me/923438449566"),
    );
    expect(container.querySelector(".contact__whatsapp-icon")).toBeInTheDocument();
    expect(container.querySelector(".contact__whatsapp-text")).toHaveTextContent(
      "Message Ahmad on WhatsApp",
    );
    expect(container.querySelector(".contact__whatsapp-arrow")).toBeInTheDocument();
  });
});
