import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Contact } from "@/components/contact";
import { Hero } from "@/components/hero";
import { SiteHeader } from "@/components/site-header";
import { heroReadyEvent } from "@/lib/animation/constants";
import { cursorRefreshEvent } from "@/hooks/use-cursor-state";
import { siteContent } from "@/lib/content";

vi.mock("@/hooks/use-hero-motion", () => ({ useHeroMotion: vi.fn() }));
vi.mock("@/hooks/use-section-choreography", () => ({
  useSectionChoreography: vi.fn(),
}));
vi.mock("@/lib/animation/gsap", () => ({
  loadGsap: vi.fn(async () => ({ gsap: {}, ScrollTrigger: {} })),
}));

afterEach(cleanup);

describe("Asad live identity", () => {
  it("presents Asad Hamid and the AH mark without live Ahmad CTA wording", () => {
    render(
      <>
        <SiteHeader />
        <Contact />
      </>,
    );

    expect(siteContent.identity.name).toBe("Asad Hamid");
    expect(screen.getByRole("link", { name: "Asad Hamid home" })).toHaveTextContent(
      "AHAsad Hamid",
    );
    expect(screen.getByText("Asad Hamid — Shopify · WordPress · Webflow Developer", { selector: ".contact__footer strong" }))
      .toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Contact Asad on WhatsApp/i }))
      .toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Email Asad at/i }))
      .toBeInTheDocument();
    expect(screen.queryByText(/Message Ahmad/i)).not.toBeInTheDocument();
  });

  it("uses Asad identity in live portrait alternatives", () => {
    render(<Hero />);

    expect(
      screen.getByAltText("Asad Hamid, Shopify, WordPress, and Webflow developer"),
    ).toBeInTheDocument();
  });

  it("publishes only Asad-prefixed live event contracts", () => {
    expect(heroReadyEvent).toBe("asad:hero-ready");
    expect(cursorRefreshEvent).toBe("asad:cursor-refresh");
  });
});
