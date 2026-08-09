import { existsSync, readFileSync } from "node:fs";
import { act, cleanup, render, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const smoothScrollPath = "components/motion/smooth-scroll-provider.tsx";
const motionProviderPath = "components/motion/motion-provider.tsx";
const smoothScrollModule = "../components/motion/smooth-scroll-provider";

const mocks = vi.hoisted(() => {
  const lenisInstance = {
    on: vi.fn(),
    off: vi.fn(),
    raf: vi.fn(),
    destroy: vi.fn(),
  };
  const Lenis = vi.fn(function LenisMock() {
    return lenisInstance;
  });
  const ticker = {
    add: vi.fn(),
    remove: vi.fn(),
    lagSmoothing: vi.fn(),
  };
  const ScrollTrigger = {
    update: vi.fn(),
    refresh: vi.fn(),
  };
  const gsap = { ticker };
  const loadGsap = vi.fn(async () => ({ gsap, ScrollTrigger }));

  return { lenisInstance, Lenis, ticker, ScrollTrigger, gsap, loadGsap };
});

vi.mock("lenis", () => ({ default: mocks.Lenis }));
vi.mock("@/lib/animation/gsap", () => ({ loadGsap: mocks.loadGsap }));

beforeEach(() => {
  vi.clearAllMocks();
});

afterEach(cleanup);

describe("global motion provider", () => {
  it("wraps the homepage without changing its section content", () => {
    expect(existsSync(motionProviderPath)).toBe(true);
    const page = readFileSync("app/page.tsx", "utf8");
    expect(page).toContain('import { MotionProvider } from "@/components/motion/motion-provider"');
    expect(page).toContain("<MotionProvider>");
    expect(page).toContain("<Hero />");
    expect(page).toContain("<Projects />");
    expect(page).toContain("<Testimonials />");
  });

  it("does not initialize Lenis when enhanced scrolling is disabled", async () => {
    expect(existsSync(smoothScrollPath)).toBe(true);
    const { SmoothScrollProvider } = await import(/* @vite-ignore */ smoothScrollModule);

    render(<SmoothScrollProvider enabled={false}>Native content</SmoothScrollProvider>);

    expect(mocks.loadGsap).not.toHaveBeenCalled();
    expect(mocks.Lenis).not.toHaveBeenCalled();
  });

  it("uses the GSAP ticker and cleans every Lenis resource on unmount", async () => {
    expect(existsSync(smoothScrollPath)).toBe(true);
    const { SmoothScrollProvider } = await import(/* @vite-ignore */ smoothScrollModule);
    const { unmount } = render(
      <SmoothScrollProvider enabled>Enhanced content</SmoothScrollProvider>,
    );

    await waitFor(() => expect(mocks.ticker.add).toHaveBeenCalledTimes(1));
    const tickerCallback = mocks.ticker.add.mock.calls[0][0] as (time: number) => void;
    act(() => tickerCallback(1.25));
    expect(mocks.lenisInstance.raf).toHaveBeenCalledWith(1250);
    expect(mocks.lenisInstance.on).toHaveBeenCalledWith(
      "scroll",
      mocks.ScrollTrigger.update,
    );
    expect(mocks.ticker.lagSmoothing).toHaveBeenCalledWith(0);

    unmount();

    expect(mocks.ticker.remove).toHaveBeenCalledWith(tickerCallback);
    expect(mocks.lenisInstance.off).toHaveBeenCalledWith(
      "scroll",
      mocks.ScrollTrigger.update,
    );
    expect(mocks.lenisInstance.destroy).toHaveBeenCalledTimes(1);
    expect(mocks.ScrollTrigger.refresh).not.toHaveBeenCalled();
  });
});
