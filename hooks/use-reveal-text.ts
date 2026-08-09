"use client";

import { useEffect, useLayoutEffect, type RefObject } from "react";
import { useMotionContext } from "@/components/motion/motion-provider";
import { loadGsap } from "@/lib/animation/gsap";

type TypographyTween = {
  kill: () => void;
  play: () => void;
};

type TypographyTrigger = {
  kill: (revert?: boolean) => void;
};

const useIsomorphicLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

export function useRevealText(rootRef: RefObject<HTMLElement | null>) {
  const { ready, reducedMotion, enableRevealText } = useMotionContext();

  useIsomorphicLayoutEffect(() => {
    const root = rootRef.current;
    const targets = root
      ? Array.from(
          root.querySelectorAll<HTMLElement>(".reveal-text__word"),
        )
      : [];
    if (!root) {
      return;
    }
    if (!ready) {
      return;
    }
    if (!enableRevealText) {
      return;
    }

    const rootElement = root;
    const words = targets;
    if (words.length === 0) {
      return;
    }

    const previousStyles = words.map((word) => ({
      opacity: word.style.opacity,
      visibility: word.style.visibility,
      transform: word.style.transform,
      willChange: word.style.willChange,
    }));
    const restoreStaticText = () => {
      words.forEach((word, index) => {
        const previous = previousStyles[index];
        word.style.opacity = previous.opacity;
        word.style.visibility = previous.visibility;
        word.style.transform = previous.transform;
        word.style.willChange = previous.willChange;
      });
    };

    let cancelled = false;
    let context: { revert: () => void } | undefined;
    let tween: TypographyTween | undefined;
    let trigger: TypographyTrigger | undefined;

    async function initialize() {
      try {
        const { gsap, ScrollTrigger } = await loadGsap();
        if (cancelled) {
          return;
        }

        const rect = rootElement.getBoundingClientRect();
        if (rect.bottom < 0) {
          restoreStaticText();
          return;
        }

        context = gsap.context(() => {
          gsap.set(words, {
            yPercent: 125,
            autoAlpha: 0,
            rotateX: -8,
            transformOrigin: "50% 100%",
          });

          tween = gsap.to(words, {
            autoAlpha: 1,
            yPercent: 0,
            rotateX: 0,
            duration: 0.65,
            stagger: 0.045,
            ease: "power4.out",
            paused: true,
            onComplete: () => {
              restoreStaticText();
            },
          });

          const triggerLine = window.innerHeight * 0.85;
          if (rect.top <= triggerLine) {
            tween.play();
            return;
          }

          trigger = ScrollTrigger.create({
            trigger: rootElement,
            start: "top 85%",
            once: true,
            onEnter: () => {
              tween?.play();
            },
          });
        }, rootElement);

      } catch (error) {
        console.error("[RevealText initialization error]", error);
        restoreStaticText();
      }
    }

    void initialize();

    return () => {
      cancelled = true;
      trigger?.kill(true);
      tween?.kill();
      context?.revert();
      restoreStaticText();
    };
  }, [enableRevealText, ready, reducedMotion, rootRef]);
}
