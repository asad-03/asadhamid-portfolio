import { cleanup, render, waitFor } from "@testing-library/react";
import { afterAll, afterEach, beforeEach, expect, it, vi } from "vitest";
import { RevealText } from "@/components/motion/reveal-text";

const mocks = vi.hoisted(() => {
  let capabilities = {
    ready: true,
    reducedMotion: false,
    enableRevealText: true,
  };

  return {
    get capabilities() {
      return capabilities;
    },
    setCapabilities(next: typeof capabilities) {
      capabilities = next;
    },
  };
});

vi.mock("@/components/motion/motion-provider", () => ({
  useMotionContext: () => mocks.capabilities,
}));

beforeEach(() => {
  mocks.setCapabilities({
    ready: true,
    reducedMotion: false,
    enableRevealText: true,
  });
  Object.defineProperty(window, "innerHeight", {
    configurable: true,
    value: 800,
  });
  Object.defineProperty(window, "scrollTo", {
    configurable: true,
    value: vi.fn(),
  });
  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    value: vi.fn(() => ({
      matches: false,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })),
  });
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue({
    x: 0,
    y: 1000,
    top: 1000,
    right: 800,
    bottom: 1100,
    left: 0,
    width: 800,
    height: 100,
    toJSON: () => ({}),
  });
});

afterEach(async () => {
  cleanup();
  const { ScrollTrigger } = await import("gsap/ScrollTrigger");
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill(true));
  vi.restoreAllMocks();
});

afterAll(async () => {
  const { ScrollTrigger } = await import("gsap/ScrollTrigger");
  ScrollTrigger.disable(true, true);
});

it("applies the real GSAP entrance state, creates a below-line trigger, and cleans up", async () => {
  const { container, unmount } = render(
    <RevealText as="h2" text="Platform expertise without platform-shaped thinking." />,
  );
  const words = Array.from(
    container.querySelectorAll<HTMLElement>(".reveal-text__word"),
  );

  await waitFor(() => expect(words[0]?.style.opacity).toBe("0"));
  expect(words[0]?.style.visibility).toBe("hidden");
  expect(words[0]?.style.transform).not.toBe("");

  const { ScrollTrigger } = await import("gsap/ScrollTrigger");
  const trigger = ScrollTrigger.getAll()[0];
  expect(trigger).toBeDefined();

  trigger.vars.onEnter?.(trigger);
  await new Promise((resolve) => window.setTimeout(resolve, 100));
  expect(Number.parseFloat(words[0]?.style.opacity ?? "0")).toBeGreaterThan(0);

  unmount();
  expect(words[0]?.style.opacity).toBe("");
  expect(words[0]?.style.visibility).toBe("");
  expect(words[0]?.style.transform).toBe("");
});

it("keeps reduced-motion text static with no real GSAP trigger", async () => {
  mocks.setCapabilities({
    ready: true,
    reducedMotion: true,
    enableRevealText: false,
  });
  const { container } = render(
    <RevealText as="h2" text="Static reduced motion heading" />,
  );
  const words = Array.from(
    container.querySelectorAll<HTMLElement>(".reveal-text__word"),
  );
  const { ScrollTrigger } = await import("gsap/ScrollTrigger");

  expect(words.every((word) => word.style.opacity === "")).toBe(true);
  expect(words.every((word) => word.style.transform === "")).toBe(true);
  expect(ScrollTrigger.getAll()).toHaveLength(0);
});
