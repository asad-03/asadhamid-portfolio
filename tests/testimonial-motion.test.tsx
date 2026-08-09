import { useRef } from "react";
import { cleanup, render, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useTestimonialMotion } from "@/hooks/use-testimonial-motion";

const mocks = vi.hoisted(() => {
  let capabilities = {
    ready: true,
    reducedMotion: false,
    coarsePointer: false,
    hoverCapable: true,
  };
  const tween = { kill: vi.fn() };
  const trigger = { kill: vi.fn() };
  const context = { revert: vi.fn() };
  const gsap = {
    context: vi.fn((callback: () => void) => {
      callback();
      return context;
    }),
    set: vi.fn(),
    to: vi.fn(() => tween),
    quickTo: vi.fn(() => vi.fn()),
    killTweensOf: vi.fn(),
  };
  const ScrollTrigger = {
    create: vi.fn(() => trigger),
  };
  const loadGsap = vi.fn(async () => ({ gsap, ScrollTrigger }));

  return {
    get capabilities() {
      return capabilities;
    },
    setCapabilities(next: typeof capabilities) {
      capabilities = next;
    },
    tween,
    trigger,
    context,
    gsap,
    ScrollTrigger,
    loadGsap,
  };
});

vi.mock("@/components/motion/motion-provider", () => ({
  useMotionContext: () => mocks.capabilities,
}));

vi.mock("@/lib/animation/gsap", () => ({
  loadGsap: mocks.loadGsap,
}));

function TestimonialMotionFixture() {
  const rootRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const legacyCompatibleOptions = {
    rootRef,
    viewportRef,
    cardRefs,
    activeIndex: 0,
    onActiveIndexChange: vi.fn(),
  };

  useTestimonialMotion(legacyCompatibleOptions);

  return (
    <section ref={rootRef} data-testid="testimonial-root">
      <div ref={viewportRef} className="swiper-wrapper" data-testid="swiper-wrapper" />
      {[0, 1].map((index) => (
        <article
          key={index}
          ref={(node) => {
            cardRefs.current[index] = node;
          }}
          className="testimonial-review-card"
        >
          Review
          <div className="testimonial-video-card__media" />
        </article>
      ))}
    </section>
  );
}

beforeEach(() => {
  mocks.setCapabilities({
    ready: true,
    reducedMotion: false,
    coarsePointer: false,
    hoverCapable: true,
  });
  vi.clearAllMocks();
  mocks.loadGsap.mockImplementation(async () => ({
    gsap: mocks.gsap,
    ScrollTrigger: mocks.ScrollTrigger,
  }));
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("testimonial entrance motion", () => {
  it("reveals cards once without active-slide or Swiper translation animation", async () => {
    const { container } = render(<TestimonialMotionFixture />);
    const cards = Array.from(
      container.querySelectorAll<HTMLElement>(".testimonial-review-card"),
    );
    const wrapper = container.querySelector(".swiper-wrapper");

    await waitFor(() => expect(mocks.ScrollTrigger.create).toHaveBeenCalledTimes(1));

    expect(mocks.gsap.set).toHaveBeenCalledWith(cards, { y: 30, autoAlpha: 0 });
    expect(mocks.gsap.to).toHaveBeenCalledWith(cards, {
      y: 0,
      autoAlpha: 1,
      duration: 0.68,
      stagger: 0.08,
      ease: "power3.out",
      paused: true,
    });
    expect(mocks.ScrollTrigger.create).toHaveBeenCalledWith(
      expect.objectContaining({
        trigger: container.querySelector("section"),
        animation: mocks.tween,
        once: true,
      }),
    );
    expect(mocks.gsap.set).not.toHaveBeenCalledWith(
      expect.arrayContaining([wrapper]),
      expect.anything(),
    );
    expect(mocks.gsap.quickTo).not.toHaveBeenCalled();
  });

  it("does not install scroll tracking or testimonial media depth listeners", async () => {
    const addEventListener = vi.spyOn(HTMLElement.prototype, "addEventListener");
    render(<TestimonialMotionFixture />);

    await waitFor(() => expect(mocks.loadGsap).toHaveBeenCalledTimes(1));

    expect(
      addEventListener.mock.calls.some(
        ([eventName, listener]) =>
          eventName === "scroll" &&
          typeof listener === "function" &&
          listener.name === "updateFromScroll",
      ),
    ).toBe(false);
    expect(
      addEventListener.mock.calls.some(
        ([eventName, listener]) =>
          eventName === "pointermove" &&
          typeof listener === "function" &&
          listener.name === "handlePointerMove",
      ),
    ).toBe(false);
  });

  it.each([
    { reducedMotion: true, coarsePointer: false, label: "reduced motion" },
    { reducedMotion: false, coarsePointer: true, label: "coarse pointer" },
  ])("keeps cards static for $label", async ({ reducedMotion, coarsePointer }) => {
    mocks.setCapabilities({
      ...mocks.capabilities,
      reducedMotion,
      coarsePointer,
    });

    render(<TestimonialMotionFixture />);
    await Promise.resolve();

    expect(mocks.loadGsap).not.toHaveBeenCalled();
    expect(mocks.gsap.set).not.toHaveBeenCalled();
    expect(mocks.ScrollTrigger.create).not.toHaveBeenCalled();
  });

  it("cleans the trigger, tween, context, and card tweens on unmount", async () => {
    const { container, unmount } = render(<TestimonialMotionFixture />);
    const cards = Array.from(
      container.querySelectorAll<HTMLElement>(".testimonial-review-card"),
    );
    await waitFor(() => expect(mocks.ScrollTrigger.create).toHaveBeenCalledTimes(1));

    unmount();

    expect(mocks.trigger.kill).toHaveBeenCalledTimes(1);
    expect(mocks.tween.kill).toHaveBeenCalledTimes(1);
    expect(mocks.context.revert).toHaveBeenCalledTimes(1);
    expect(mocks.gsap.killTweensOf).toHaveBeenCalledWith(cards);
  });

  it("restores static card visibility when GSAP loading fails", async () => {
    mocks.loadGsap.mockRejectedValueOnce(new Error("GSAP unavailable"));
    const { container } = render(<TestimonialMotionFixture />);
    const cards = Array.from(
      container.querySelectorAll<HTMLElement>(".testimonial-review-card"),
    );
    cards.forEach((card) => {
      card.style.opacity = "0";
      card.style.visibility = "hidden";
      card.style.transform = "translateY(30px)";
    });

    await waitFor(() => {
      cards.forEach((card) => {
        expect(card.style.opacity).toBe("");
        expect(card.style.visibility).toBe("");
        expect(card.style.transform).toBe("");
      });
    });
  });
});
