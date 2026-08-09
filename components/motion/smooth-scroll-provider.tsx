"use client";

import { useEffect, type PropsWithChildren } from "react";
import { loadGsap } from "@/lib/animation/gsap";

type SmoothScrollProviderProps = PropsWithChildren<{
  enabled: boolean;
}>;

export function SmoothScrollProvider({ children, enabled }: SmoothScrollProviderProps) {
  useEffect(() => {
    if (!enabled) return;

    let cancelled = false;
    let dispose: (() => void) | undefined;

    const initialize = async () => {
      const [{ default: Lenis }, { gsap, ScrollTrigger }] = await Promise.all([
        import("lenis"),
        loadGsap(),
      ]);

      if (cancelled) return;

      const lenis = new Lenis({
        anchors: true,
        autoRaf: false,
        smoothWheel: true,
      });
      const updateScrollTrigger = ScrollTrigger.update;
      const updateLenis = (time: number) => lenis.raf(time * 1000);

      lenis.on("scroll", updateScrollTrigger);
      gsap.ticker.add(updateLenis);
      gsap.ticker.lagSmoothing(0);

      dispose = () => {
        gsap.ticker.remove(updateLenis);
        gsap.ticker.lagSmoothing(500, 33);
        lenis.off("scroll", updateScrollTrigger);
        lenis.destroy();
      };

      if (cancelled) dispose();
    };

    void initialize();

    return () => {
      cancelled = true;
      dispose?.();
    };
  }, [enabled]);

  return children;
}
