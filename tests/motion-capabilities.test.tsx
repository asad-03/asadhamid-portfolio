import { existsSync } from "node:fs";
import { renderHook, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

const capabilityPath = "hooks/use-motion-capabilities.ts";
const constantsPath = "lib/animation/constants.ts";
const gsapPath = "lib/animation/gsap.ts";
const capabilityModule = "../hooks/use-motion-capabilities";
const constantsModule = "../lib/animation/constants";
const gsapModule = "../lib/animation/gsap";

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("motion capability foundation", () => {
  it("ships centralized motion constants and a client-safe GSAP loader", async () => {
    expect(existsSync(constantsPath)).toBe(true);
    expect(existsSync(gsapPath)).toBe(true);
    vi.stubGlobal(
      "matchMedia",
      vi.fn((query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        addListener: vi.fn(),
        removeListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    );

    const { motionDuration, motionEase, motionDesktopMinWidth } = await import(
      /* @vite-ignore */ constantsModule
    );
    const { loadGsap } = await import(/* @vite-ignore */ gsapModule);

    expect(motionEase).toEqual({
      smooth: "power3.out",
      cinematic: "power4.inOut",
      snap: "expo.out",
    });
    expect(motionDuration).toEqual({ fast: 0.3, medium: 0.65, slow: 1 });
    expect(motionDesktopMinWidth).toBe(1100);
    await expect(loadGsap()).resolves.toEqual(
      expect.objectContaining({ gsap: expect.any(Object), ScrollTrigger: expect.anything() }),
    );
  });

  it("enables enhanced motion only for a capable desktop", async () => {
    expect(existsSync(capabilityPath)).toBe(true);
    const { resolveMotionCapabilities } = await import(/* @vite-ignore */ capabilityModule);

    expect(
      resolveMotionCapabilities({
        reducedMotion: false,
        coarsePointer: false,
        hoverCapable: true,
        viewportWidth: 1440,
        hardwareConcurrency: 8,
      }),
    ).toMatchObject({
      enableRevealText: true,
      enableKineticText: true,
      enableLenis: true,
      enableCustomCursor: true,
      enablePointerParallax: true,
      enablePinnedProjects: true,
    });
  });

  it("keeps lightweight reveals enabled outside enhanced desktop while preserving native fallbacks", async () => {
    expect(existsSync(capabilityPath)).toBe(true);
    const { resolveMotionCapabilities } = await import(/* @vite-ignore */ capabilityModule);
    const base = {
      reducedMotion: false,
      coarsePointer: false,
      hoverCapable: true,
      viewportWidth: 1440,
      hardwareConcurrency: 8,
    };

    expect(resolveMotionCapabilities({ ...base, reducedMotion: true })).toMatchObject({
      enableRevealText: false,
      enableLenis: false,
      enableCustomCursor: false,
      enablePointerParallax: false,
      enablePinnedProjects: false,
    });
    expect(resolveMotionCapabilities({ ...base, coarsePointer: true })).toMatchObject({
      enableRevealText: true,
      enableLenis: false,
      enableCustomCursor: false,
      enablePointerParallax: false,
      enablePinnedProjects: false,
    });
    expect(resolveMotionCapabilities({ ...base, viewportWidth: 1099 })).toMatchObject({
      enableRevealText: true,
      enableLenis: false,
      enablePointerParallax: false,
      enablePinnedProjects: false,
    });
    expect(resolveMotionCapabilities({ ...base, hardwareConcurrency: 2 })).toMatchObject({
      enableRevealText: true,
      enableLenis: false,
      enablePointerParallax: false,
      enablePinnedProjects: false,
    });
  });

  it("cleans up media-query and resize listeners", async () => {
    expect(existsSync(capabilityPath)).toBe(true);
    const listeners = new Set<() => void>();
    const addEventListener = vi.fn((_event: string, listener: () => void) => listeners.add(listener));
    const removeEventListener = vi.fn((_event: string, listener: () => void) => listeners.delete(listener));
    vi.stubGlobal(
      "matchMedia",
      vi.fn((query: string) => ({
        matches: query.includes("hover: hover"),
        media: query,
        onchange: null,
        addEventListener,
        removeEventListener,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    );
    const windowAdd = vi.spyOn(window, "addEventListener");
    const windowRemove = vi.spyOn(window, "removeEventListener");
    const { useMotionCapabilities } = await import(/* @vite-ignore */ capabilityModule);

    const { result, unmount } = renderHook(() => useMotionCapabilities());
    await waitFor(() => expect(result.current.ready).toBe(true));
    unmount();

    expect(addEventListener).toHaveBeenCalledTimes(3);
    expect(removeEventListener).toHaveBeenCalledTimes(3);
    expect(windowAdd).toHaveBeenCalledWith("resize", expect.any(Function), { passive: true });
    expect(windowRemove).toHaveBeenCalledWith("resize", expect.any(Function));
  });
});
