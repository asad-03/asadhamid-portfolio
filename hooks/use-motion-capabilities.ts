"use client";

import { useLayoutEffect, useState } from "react";
import {
  motionDesktopMinWidth,
  motionMinimumHardwareConcurrency,
} from "@/lib/animation/constants";

export type MotionCapabilities = {
  ready: boolean;
  reducedMotion: boolean;
  coarsePointer: boolean;
  hoverCapable: boolean;
  enableRevealText: boolean;
  enableKineticText: boolean;
  enableLenis: boolean;
  enableCustomCursor: boolean;
  enablePointerParallax: boolean;
  enablePinnedProjects: boolean;
};

export type MotionCapabilityInput = {
  reducedMotion: boolean;
  coarsePointer: boolean;
  hoverCapable: boolean;
  viewportWidth: number;
  hardwareConcurrency?: number;
};

export const defaultMotionCapabilities: MotionCapabilities = {
  ready: false,
  reducedMotion: true,
  coarsePointer: true,
  hoverCapable: false,
  enableRevealText: false,
  enableKineticText: false,
  enableLenis: false,
  enableCustomCursor: false,
  enablePointerParallax: false,
  enablePinnedProjects: false,
};

export function resolveMotionCapabilities({
  reducedMotion,
  coarsePointer,
  hoverCapable,
  viewportWidth,
  hardwareConcurrency = 8,
}: MotionCapabilityInput): MotionCapabilities {
  const desktopViewport = viewportWidth >= motionDesktopMinWidth;
  const sufficientHardware = hardwareConcurrency >= motionMinimumHardwareConcurrency;
  const pointerMotionAllowed = !reducedMotion && !coarsePointer && hoverCapable;
  const enhancedDesktop = pointerMotionAllowed && desktopViewport && sufficientHardware;

  return {
    ready: true,
    reducedMotion,
    coarsePointer,
    hoverCapable,
    enableRevealText: !reducedMotion,
    enableKineticText: !reducedMotion,
    enableLenis: enhancedDesktop,
    enableCustomCursor: pointerMotionAllowed,
    enablePointerParallax: enhancedDesktop,
    enablePinnedProjects: enhancedDesktop,
  };
}

export function useMotionCapabilities(): MotionCapabilities {
  const [capabilities, setCapabilities] = useState(defaultMotionCapabilities);

  useLayoutEffect(() => {
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarsePointerQuery = window.matchMedia("(pointer: coarse)");
    const hoverQuery = window.matchMedia("(hover: hover)");

    const updateCapabilities = () => {
      setCapabilities(
        resolveMotionCapabilities({
          reducedMotion: reducedMotionQuery.matches,
          coarsePointer: coarsePointerQuery.matches,
          hoverCapable: hoverQuery.matches,
          viewportWidth: window.innerWidth,
          hardwareConcurrency: navigator.hardwareConcurrency,
        }),
      );
    };

    updateCapabilities();
    reducedMotionQuery.addEventListener("change", updateCapabilities);
    coarsePointerQuery.addEventListener("change", updateCapabilities);
    hoverQuery.addEventListener("change", updateCapabilities);
    window.addEventListener("resize", updateCapabilities, { passive: true });

    return () => {
      reducedMotionQuery.removeEventListener("change", updateCapabilities);
      coarsePointerQuery.removeEventListener("change", updateCapabilities);
      hoverQuery.removeEventListener("change", updateCapabilities);
      window.removeEventListener("resize", updateCapabilities);
    };
  }, []);

  return capabilities;
}
