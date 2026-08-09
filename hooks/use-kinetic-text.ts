"use client";

import { useEffect, useLayoutEffect, type RefObject } from "react";
import { useMotionContext } from "@/components/motion/motion-provider";
import { motionEase } from "@/lib/animation/constants";
import { loadGsap } from "@/lib/animation/gsap";

type TypographyTween = {
  scrollTrigger?: { kill: (revert?: boolean) => void };
};

const useIsomorphicLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

export function useKineticText(
  rootRef: RefObject<HTMLElement | null>,
  managed: boolean,
  desktopOnly: boolean,
) {
  const { ready, reducedMotion, enablePointerParallax } = useMotionContext();

  useIsomorphicLayoutEffect(() => {
    const root = rootRef.current;
    if (
      !root ||
      !managed ||
      !ready ||
      reducedMotion ||
      (desktopOnly && !enablePointerParallax)
    ) {
      return;
    }

    const rootElement = root;
    const lines = Array.from(
      rootElement.querySelectorAll<HTMLElement>(".kinetic-text__line"),
    );
    if (
      lines.length === 0 ||
      rootElement.getBoundingClientRect().bottom < 0
    ) {
      return;
    }

    const previousStyles = lines.map((line) => ({
      opacity: line.style.opacity,
      visibility: line.style.visibility,
      transform: line.style.transform,
      willChange: line.style.willChange,
    }));
    const restoreStaticText = () => {
      lines.forEach((line, index) => {
        const previous = previousStyles[index];
        line.style.opacity = previous.opacity;
        line.style.visibility = previous.visibility;
        line.style.transform = previous.transform;
        line.style.willChange = previous.willChange;
      });
    };

    lines.forEach((line) => {
      line.style.opacity = "0";
      line.style.visibility = "hidden";
      line.style.transform =
        "translate3d(-3%, 22%, 0) scale(0.985)";
      line.style.willChange = "transform, opacity";
    });
    let cancelled = false;
    let context: { revert: () => void } | undefined;
    let tween: TypographyTween | undefined;

    async function initialize() {
      try {
        const { gsap } = await loadGsap();
        if (cancelled) return;

        context = gsap.context(() => {
          tween = gsap.to(lines, {
            autoAlpha: 1,
            xPercent: 0,
            yPercent: 0,
            scale: 1,
            stagger: 0.08,
            ease: motionEase.smooth,
            scrollTrigger: {
              trigger: rootElement,
              start: "top 88%",
              end: "bottom 52%",
              scrub: 0.45,
              invalidateOnRefresh: true,
            },
            onComplete: restoreStaticText,
          });
        }, rootElement);

      } catch {
        restoreStaticText();
      }
    }

    void initialize();

    return () => {
      cancelled = true;
      tween?.scrollTrigger?.kill(true);
      context?.revert();
      restoreStaticText();
    };
  }, [
    desktopOnly,
    enablePointerParallax,
    managed,
    ready,
    reducedMotion,
    rootRef,
  ]);
}
