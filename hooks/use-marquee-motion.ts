"use client";

import { useEffect, type RefObject } from "react";
import { useMotionContext } from "@/components/motion/motion-provider";
import { loadGsap } from "@/lib/animation/gsap";

export function useMarqueeMotion(
  trackRef: RefObject<HTMLDivElement | null>,
  duration: number,
  reverse: boolean,
) {
  const { ready, reducedMotion } = useMotionContext();

  useEffect(() => {
    const track = trackRef.current;
    if (!track || !ready || reducedMotion) return;

    let cancelled = false;
    let context: { revert: () => void } | undefined;
    let tween: { kill: () => void } | undefined;

    void loadGsap()
      .then(({ gsap }) => {
        if (cancelled) return;
        context = gsap.context(() => {
          tween = gsap.fromTo(
            track,
            { xPercent: reverse ? -50 : 0 },
            {
              xPercent: reverse ? 0 : -50,
              duration,
              ease: "none",
              repeat: -1,
            },
          );
        }, track);
      })
      .catch(() => {
        track.style.removeProperty("transform");
      });

    return () => {
      cancelled = true;
      tween?.kill();
      context?.revert();
      track.style.removeProperty("transform");
    };
  }, [duration, ready, reducedMotion, reverse, trackRef]);
}
