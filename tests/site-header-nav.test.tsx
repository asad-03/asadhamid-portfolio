import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { SiteHeader } from "@/components/site-header";

afterEach(cleanup);

describe("site header navigation", () => {
  it("puts every inner page in the primary navigation", () => {
    render(<SiteHeader />);
    const nav = screen.getByRole("navigation", { name: "Primary navigation" });
    const services = within(nav).getByRole("button", { name: /Services/ });
    expect(services).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(services);
    expect(services).toHaveAttribute("aria-expanded", "true");

    const hrefs = within(nav)
      .getAllByRole("link")
      .map((link) => link.getAttribute("href"));
    expect(hrefs).toEqual([
      "/white-label-development",
      "/shopify-development",
      "/wordpress-woocommerce-development",
      "/shopify-configurator-development",
      "/work",
      "/about",
      "/contact",
    ]);
  });

  it("closes the services menu with Escape", () => {
    render(<SiteHeader />);
    const services = screen.getByRole("button", { name: /Services/ });
    fireEvent.click(services);
    fireEvent.keyDown(document, { key: "Escape" });
    expect(services).toHaveAttribute("aria-expanded", "false");
  });

  it("lists the services as a group in the mobile menu", () => {
    render(<SiteHeader />);
    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
    const mobile = screen.getByRole("navigation", { name: "Mobile navigation" });
    expect(within(mobile).getAllByRole("link")).toHaveLength(7);
    expect(within(mobile).getByText("Services")).toBeInTheDocument();
  });
});
