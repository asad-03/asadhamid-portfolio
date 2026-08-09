import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Magnetic } from "@/components/motion/magnetic";
import { Hero } from "@/components/hero";
import { SiteHeader } from "@/components/site-header";

const mocks = vi.hoisted(() => {
  const setters: Array<ReturnType<typeof vi.fn>> = [];
  const gsap = {
    quickTo: vi.fn(() => {
      const setter = vi.fn();
      setters.push(setter);
      return setter;
    }),
    killTweensOf: vi.fn(),
  };
  return {
    capabilities: {
      ready: true,
      reducedMotion: false,
      coarsePointer: false,
      hoverCapable: true,
      enableCustomCursor: true,
    },
    setters,
    gsap,
    loadGsap: vi.fn(async () => ({ gsap, ScrollTrigger: {} })),
  };
});

vi.mock("@/components/motion/motion-provider", () => ({
  useMotionContext: () => mocks.capabilities,
}));
vi.mock("@/lib/animation/gsap", () => ({ loadGsap: mocks.loadGsap }));
vi.mock("@/hooks/use-hero-motion", () => ({ useHeroMotion: vi.fn() }));

beforeEach(() => {
  mocks.setters.length = 0;
  vi.clearAllMocks();
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("Magnetic", () => {
  it("moves only its inner visual and resets smoothly on pointer leave", async () => {
    render(
      <a href="https://example.com/project">
        <Magnetic>View project</Magnetic>
      </a>,
    );
    const link = screen.getByRole("link");
    vi.spyOn(link, "getBoundingClientRect").mockReturnValue({
      x: 0,
      y: 0,
      top: 0,
      right: 100,
      bottom: 40,
      left: 0,
      width: 100,
      height: 40,
      toJSON: () => ({}),
    });

    await waitFor(() => expect(mocks.setters).toHaveLength(2));
    fireEvent.pointerMove(link, { clientX: 100, clientY: 40 });
    fireEvent.pointerLeave(link);

    expect(mocks.setters[0]).toHaveBeenLastCalledWith(0);
    expect(mocks.setters[1]).toHaveBeenLastCalledWith(0);
    expect(link).toHaveAttribute(
      "href",
      "https://example.com/project",
    );
  });

  it("keeps paired desktop header contact anchors semantic while magnetizing their visuals", () => {
    render(<SiteHeader />);

    const whatsapp = screen.getByRole("link", { name: "WhatsApp" });
    const email = screen.getByRole("link", { name: "Email" });
    expect(whatsapp.tagName).toBe("A");
    expect(whatsapp).toHaveAttribute(
      "href",
      "https://wa.me/923344029197?text=Hi%20Asad%2C%20I%E2%80%99d%20like%20to%20discuss%20a%20project%20with%20you.",
    );
    expect(whatsapp).toHaveAttribute("data-cursor-mode", "message");
    expect(email).toHaveAttribute("href", "mailto:asadhamid3@gmail.com");
    expect(email).toHaveAttribute("data-cursor-mode", "email");
    expect(whatsapp).toHaveClass("site-header__contact");
    expect(email).toHaveClass("site-header__contact");
    expect(whatsapp.querySelector(":scope > .magnetic__visual")).not.toBeNull();
    expect(email.querySelector(":scope > .magnetic__visual")).not.toBeNull();
    expect(document.querySelector(".mobile-menu__cta .magnetic__visual")).toBeNull();
  });

  it("keeps the Hero selected-work anchor semantic while magnetizing its visual", () => {
    render(<Hero />);

    const link = screen.getByRole("link", { name: "View selected work" });
    expect(link.tagName).toBe("A");
    expect(link).toHaveAttribute("href", "#work");
    expect(link).toHaveAttribute("data-cursor-mode", "work");
    expect(link.querySelector(":scope > .magnetic__visual")).not.toBeNull();
  });
});
