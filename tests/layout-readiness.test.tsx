import { cleanup, render, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { LayoutReadiness } from "@/components/motion/layout-readiness";

const mocks = vi.hoisted(() => {
  const ScrollTrigger = { refresh: vi.fn() };
  return {
    ScrollTrigger,
    loadGsap: vi.fn(async () => ({ gsap: {}, ScrollTrigger })),
  };
});

vi.mock("@/lib/animation/gsap", () => ({ loadGsap: mocks.loadGsap }));

beforeEach(() => {
  vi.clearAllMocks();
  Object.defineProperty(document, "fonts", {
    configurable: true,
    value: { ready: Promise.resolve() },
  });
});
afterEach(cleanup);

describe("layout readiness", () => {
  it("performs one final refresh after layout resources settle", async () => {
    render(<LayoutReadiness />);

    await waitFor(() =>
      expect(mocks.ScrollTrigger.refresh).toHaveBeenCalledTimes(1),
    );
  });

  it("does not refresh after unmount", async () => {
    let resolveFonts: (() => void) | undefined;
    Object.defineProperty(document, "fonts", {
      configurable: true,
      value: {
        ready: new Promise<void>((resolve) => {
          resolveFonts = resolve;
        }),
      },
    });
    const { unmount } = render(<LayoutReadiness />);
    unmount();
    resolveFonts?.();
    await Promise.resolve();

    expect(mocks.ScrollTrigger.refresh).not.toHaveBeenCalled();
  });
});
