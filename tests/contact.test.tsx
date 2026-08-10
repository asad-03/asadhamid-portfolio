import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Contact } from "@/components/contact";

afterEach(cleanup);

describe("Contact", () => {
  it("renders the centralized agency CTA and complete footer identity", () => {
    render(<Contact />);
    expect(screen.getByText("Open to agency partnerships & select projects")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Let's build something your clients will thank you for." })).toBeInTheDocument();
    expect(screen.getByText("Asad Hamid — Shopify · WordPress · Webflow Developer")).toBeInTheDocument();
    expect(screen.getByText("Available worldwide")).toBeInTheDocument();
    expect(screen.getByText("© 2026")).toBeInTheDocument();
  });

  it("promotes WhatsApp and email as equal semantic contact channels", () => {
    const { container } = render(<Contact />);
    const channels = container.querySelector(".contact__channels");

    expect(channels).not.toBeNull();
    const links = within(channels as HTMLElement).getAllByRole("link");
    expect(links).toHaveLength(2);
    expect(links[0]).toHaveClass("contact__channel");
    expect(links[1]).toHaveClass("contact__channel");
    expect(links[0]).toHaveAttribute(
      "aria-label",
      "Contact Asad on WhatsApp at +92 334 4029197",
    );
    expect(links[0]).toHaveAttribute(
      "href",
      "https://wa.me/923344029197?text=Hi%20Asad%2C%20I%E2%80%99d%20like%20to%20discuss%20a%20project%20with%20you.",
    );
    expect(links[1]).toHaveAttribute(
      "aria-label",
      "Email Asad at asadhamid3@gmail.com",
    );
    expect(links[1]).toHaveAttribute("href", "mailto:asadhamid3@gmail.com");
  });

  it("preserves Asad's LinkedIn profile as a supporting external link", () => {
    render(<Contact />);
    const link = screen.getByRole("link", { name: "LinkedIn" });

    expect(link).toHaveAttribute("href", "https://www.linkedin.com/in/asad-hamid/");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("repeats phone and email with equal footer treatment", () => {
    const { container } = render(<Contact />);
    const footer = container.querySelector(".contact__footer");

    expect(footer).not.toBeNull();
    expect(
      within(footer as HTMLElement).getByText(
        "Asad Hamid — Shopify · WordPress · Webflow Developer",
      ),
    ).toBeInTheDocument();
    const footerChannels = within(footer as HTMLElement).getByTestId("footer-contact-channels");
    const links = within(footerChannels).getAllByRole("link");
    expect(links).toHaveLength(2);
    expect(links[0]).toHaveTextContent("+92 334 4029197");
    expect(links[1]).toHaveTextContent("asadhamid3@gmail.com");
    expect(links[0]).toHaveClass("contact__footer-channel");
    expect(links[1]).toHaveClass("contact__footer-channel");
  });

  it("uses parallel contextual cursor modes without hiding link meaning", () => {
    render(<Contact />);

    expect(
      screen.getByRole("link", { name: "Contact Asad on WhatsApp at +92 334 4029197" }),
    ).toHaveAttribute("data-cursor-mode", "message");
    expect(
      screen.getByRole("link", { name: "Email Asad at asadhamid3@gmail.com" }),
    ).toHaveAttribute("data-cursor-mode", "email");
  });
});
