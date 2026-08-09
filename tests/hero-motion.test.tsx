import { fireEvent, render, waitFor } from "@testing-library/react";
import { cleanup } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { siteContent } from "@/lib/content";

const mocks = vi.hoisted(() => {
  let capabilities = {
    ready: true,
    reducedMotion: false,
    coarsePointer: false,
    hoverCapable: true,
    enableLenis: true,
    enableCustomCursor: true,
    enablePointerParallax: true,
  };
  const quickSetters: Array<ReturnType<typeof vi.fn>> = [];
  const contexts: Array<{ revert: ReturnType<typeof vi.fn> }> = [];
  const timelines: Array<{
    options: Record<string, unknown>;
    fromTo: ReturnType<typeof vi.fn>;
    to: ReturnType<typeof vi.fn>;
    scrollTrigger?: { kill: ReturnType<typeof vi.fn> };
  }> = [];
  const gsap = {
    context: vi.fn((callback: () => void) => {
      const context = { revert: vi.fn() };
      contexts.push(context);
      callback();
      return context;
    }),
    timeline: vi.fn((options: Record<string, unknown> = {}) => {
      const timeline = {
        options,
        fromTo: vi.fn(),
        to: vi.fn(),
        scrollTrigger:
          "scrollTrigger" in options ? { kill: vi.fn() } : undefined,
      };
      timeline.fromTo.mockReturnValue(timeline);
      timeline.to.mockReturnValue(timeline);
      timelines.push(timeline);
      return timeline;
    }),
    quickTo: vi.fn(() => {
      const setter = vi.fn();
      quickSetters.push(setter);
      return setter;
    }),
    to: vi.fn(),
    killTweensOf: vi.fn(),
  };
  const ScrollTrigger = { refresh: vi.fn() };
  const loadGsap = vi.fn(async () => ({ gsap, ScrollTrigger }));

  return {
    get capabilities() {
      return capabilities;
    },
    setCapabilities(next: typeof capabilities) {
      capabilities = next;
    },
    quickSetters,
    contexts,
    timelines,
    gsap,
    ScrollTrigger,
    loadGsap,
  };
});

vi.mock("@/components/motion/motion-provider", () => ({
  useMotionContext: () => mocks.capabilities,
}));
vi.mock("@/lib/animation/gsap", () => ({ loadGsap: mocks.loadGsap }));
vi.mock("@/components/motion/magnetic", () => ({
  Magnetic: ({ children }: { children: React.ReactNode }) => children,
}));

beforeEach(() => {
  document.documentElement.removeAttribute("data-hero-ready");
  mocks.setCapabilities({
    ready: true,
    reducedMotion: false,
    coarsePointer: false,
    hoverCapable: true,
    enableLenis: true,
    enableCustomCursor: true,
    enablePointerParallax: true,
  });
  mocks.quickSetters.length = 0;
  mocks.contexts.length = 0;
  mocks.timelines.length = 0;
  vi.clearAllMocks();
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

async function renderHero() {
  const { Hero } = await import("@/components/hero");
  return render(
    <>
      <Hero />
      <div className="projects__intro">Selected Work</div>
    </>,
  );
}

describe("GSAP hero motion", () => {
  it("waits for the loader-ready signal before starting the entrance", async () => {
    await renderHero();
    await waitFor(() => expect(mocks.loadGsap).toHaveBeenCalledTimes(1));
    const timelineCountBeforeReady = mocks.timelines.length;

    window.dispatchEvent(new Event("asad:hero-ready"));

    await waitFor(() =>
      expect(mocks.timelines.length).toBeGreaterThan(timelineCountBeforeReady),
    );
  });

  it("gates pointer parallax through centralized capabilities", async () => {
    mocks.setCapabilities({ ...mocks.capabilities, enablePointerParallax: false });
    const firstRender = await renderHero();
    await waitFor(() => expect(mocks.loadGsap).toHaveBeenCalledTimes(1));
    expect(mocks.gsap.quickTo).not.toHaveBeenCalled();
    firstRender.unmount();

    vi.clearAllMocks();
    mocks.setCapabilities({ ...mocks.capabilities, enablePointerParallax: true });
    await renderHero();

    await waitFor(() => expect(mocks.gsap.quickTo).toHaveBeenCalled());
  });

  it("smoothly resets every parallax layer on pointer leave", async () => {
    const { container } = await renderHero();
    await waitFor(() => expect(mocks.quickSetters.length).toBeGreaterThan(0));
    const hero = container.querySelector<HTMLElement>(".hero");
    expect(hero).not.toBeNull();
    vi.spyOn(hero!, "getBoundingClientRect").mockReturnValue({
      x: 0,
      y: 0,
      width: 1000,
      height: 800,
      top: 0,
      right: 1000,
      bottom: 800,
      left: 0,
      toJSON: () => ({}),
    });

    fireEvent.pointerMove(hero!, { clientX: 900, clientY: 650 });
    fireEvent.pointerLeave(hero!);

    for (const setter of mocks.quickSetters) {
      expect(setter).toHaveBeenLastCalledWith(0);
    }
  });

  it("leaves all hero content immediately visible for reduced motion", async () => {
    mocks.setCapabilities({
      ...mocks.capabilities,
      reducedMotion: true,
      enableLenis: false,
      enablePointerParallax: false,
    });
    const { container } = await renderHero();

    expect(mocks.loadGsap).not.toHaveBeenCalled();
    expect(container.querySelector(".hero__line")).not.toHaveAttribute("style");
    expect(container.querySelector(".hero__portrait-stage")).not.toHaveAttribute("style");
    expect(container.querySelector(".hero__intro")).not.toHaveAttribute("style");
  });

  it("cleans its GSAP context, ScrollTrigger, and pointer listeners", async () => {
    const addEventListener = vi.spyOn(HTMLElement.prototype, "addEventListener");
    const removeEventListener = vi.spyOn(HTMLElement.prototype, "removeEventListener");
    const { unmount } = await renderHero();
    await waitFor(() => expect(mocks.contexts).toHaveLength(1));
    const scrollTimeline = mocks.timelines.find(
      (timeline) => "scrollTrigger" in timeline.options,
    );

    unmount();

    expect(mocks.contexts[0].revert).toHaveBeenCalledTimes(1);
    expect(scrollTimeline?.scrollTrigger?.kill).toHaveBeenCalledTimes(1);
    expect(addEventListener).toHaveBeenCalledWith("pointermove", expect.any(Function));
    expect(removeEventListener).toHaveBeenCalledWith("pointermove", expect.any(Function));
    expect(removeEventListener).toHaveBeenCalledWith("pointerleave", expect.any(Function));
  });

  it("preserves every approved hero line and destination", async () => {
    const { getByRole } = await renderHero();

    expect(getByRole("heading", { level: 1 })).toHaveTextContent(
      siteContent.identity.headline.join(""),
    );
    const whatsapp = getByRole("link", { name: "WhatsApp Asad" });
    const email = getByRole("link", { name: "Email Asad" });
    expect(whatsapp).toHaveAttribute(
      "href",
      expect.stringContaining(siteContent.contact.whatsappPhone),
    );
    expect(email).toHaveAttribute("href", `mailto:${siteContent.contact.email}`);
    expect(whatsapp).toHaveClass("hero__contact-action");
    expect(email).toHaveClass("hero__contact-action");
    expect(getByRole("link", { name: /View selected work/i })).toHaveAttribute(
      "href",
      "#work",
    );
  });

  it("renders Shopify, WordPress, and Webflow as one balanced platform set", async () => {
    const { container } = await renderHero();
    const badges = Array.from(
      container.querySelectorAll<HTMLElement>(".platform-tag"),
      (badge) => badge.textContent,
    );

    expect(badges).toEqual(["Shopify", "WordPress", "Webflow"]);
    expect(container.querySelector(".platform-tag--webflow img")).toHaveAttribute(
      "src",
      expect.stringContaining("webflow.svg"),
    );
  });
});
