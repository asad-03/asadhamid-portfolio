import { cleanup, render, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Marquee } from "@/components/marquee";

const mocks = vi.hoisted(() => {
  let reducedMotion = false;
  const tween = { kill: vi.fn() };
  const context = { revert: vi.fn() };
  const gsap = {
    fromTo: vi.fn(() => tween),
    context: vi.fn((callback: () => void) => {
      callback();
      return context;
    }),
  };
  return {
    get capabilities() {
      return {
        ready: true,
        reducedMotion,
        coarsePointer: false,
        hoverCapable: true,
        enableRevealText: !reducedMotion,
        enableKineticText: !reducedMotion,
        enableLenis: !reducedMotion,
        enableCustomCursor: !reducedMotion,
        enablePointerParallax: !reducedMotion,
        enablePinnedProjects: !reducedMotion,
      };
    },
    setReducedMotion(value: boolean) {
      reducedMotion = value;
    },
    tween,
    context,
    gsap,
    loadGsap: vi.fn(async () => ({ gsap, ScrollTrigger: {} })),
  };
});

vi.mock("@/components/motion/motion-provider", () => ({
  useMotionContext: () => mocks.capabilities,
}));
vi.mock("@/lib/animation/gsap", () => ({ loadGsap: mocks.loadGsap }));

beforeEach(() => {
  mocks.setReducedMotion(false);
  vi.clearAllMocks();
});
afterEach(cleanup);

describe("GSAP marquee", () => {
  it("creates one linear loop preserving duration and direction", async () => {
    render(<Marquee items={["Shopify", "WordPress"]} speed={24} reverse />);

    await waitFor(() => expect(mocks.gsap.fromTo).toHaveBeenCalledTimes(1));
    expect(mocks.gsap.fromTo).toHaveBeenCalledWith(
      expect.any(HTMLElement),
      { xPercent: -50 },
      expect.objectContaining({
        xPercent: 0,
        duration: 24,
        ease: "none",
        repeat: -1,
      }),
    );
  });

  it("renders one static item set for reduced motion", async () => {
    mocks.setReducedMotion(true);
    const { container } = render(
      <Marquee items={["Shopify", "WordPress"]} speed={24} />,
    );
    await Promise.resolve();

    expect(container.querySelectorAll(".marquee__item")).toHaveLength(2);
    expect(mocks.loadGsap).not.toHaveBeenCalled();
  });

  it("kills and reverts the loop on unmount", async () => {
    const { unmount } = render(<Marquee items={["Shopify"]} />);
    await waitFor(() => expect(mocks.gsap.fromTo).toHaveBeenCalled());

    unmount();

    expect(mocks.tween.kill).toHaveBeenCalled();
    expect(mocks.context.revert).toHaveBeenCalled();
  });
});
