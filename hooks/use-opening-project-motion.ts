"use client";

import { useEffect, type RefObject } from "react";
import { useMotionContext } from "@/components/motion/motion-provider";
import { motionEase } from "@/lib/animation/constants";
import { loadGsap } from "@/lib/animation/gsap";

type KillableTimeline = {
  scrollTrigger?: {
    kill: (revert?: boolean) => void;
  };
};

function getPinStart(): string {
  const header = document.querySelector<HTMLElement>(".site-header__inner");
  const headerOffset = Math.ceil((header?.getBoundingClientRect().height ?? 0) + 16);
  return `top top+=${headerOffset}`;
}

function getPinDistance(feature: HTMLElement): number {
  const viewportDistance = window.innerHeight * 0.72;
  const contentDistance = feature.scrollHeight * 0.65;

  return Math.round(
    Math.min(
      window.innerHeight * 1.05,
      Math.max(viewportDistance, contentDistance),
    ),
  );
}

export function useOpeningProjectMotion(
  featureRef: RefObject<HTMLElement | null>,
  opening: boolean,
) {
  const { ready, reducedMotion, enablePointerParallax } = useMotionContext();

  useEffect(() => {
    const feature = featureRef.current;

    if (
      !feature ||
      !opening ||
      !ready ||
      reducedMotion ||
      !enablePointerParallax
    ) {
      return;
    }

    const featureElement = feature;
    let cancelled = false;
    let animationContext: { revert: () => void } | undefined;
    let featureTimeline: KillableTimeline | undefined;

    async function initializeFeature() {
      try {
        const { gsap, ScrollTrigger } = await loadGsap();

        if (cancelled) {
          return;
        }

        animationContext = gsap.context(() => {
          const topline = featureElement.querySelector<HTMLElement>(
            ".project-meta__topline",
          );
          const titleLines = Array.from(
            featureElement.querySelectorAll<HTMLElement>(
              ".project-meta__copy .kinetic-text__line",
            ),
          );
          const summary = featureElement.querySelector<HTMLElement>(
            ".project-meta__copy p",
          );
          const mediaBrowser = featureElement.querySelector<HTMLElement>(
            ".project-media__browser--cinematic",
          );
          const projectImage = featureElement.querySelector<HTMLElement>(
            ".media-fallback__image",
          );
          const scopeItems = Array.from(
            featureElement.querySelectorAll<HTMLElement>(
              ".project-meta__scope li",
            ),
          );
          const projectLink = featureElement.querySelector<HTMLElement>(
            ".project-meta__link",
          );

          const timeline = gsap.timeline({
            defaults: { ease: motionEase.smooth },
            scrollTrigger: {
              trigger: featureElement,
              start: getPinStart,
              end: () => `+=${getPinDistance(featureElement)}`,
              pin: true,
              pinSpacing: true,
              scrub: 0.7,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          if (topline) {
            timeline.fromTo(
              topline,
              { opacity: 0, y: 14 },
              { opacity: 1, y: 0, duration: 0.18 },
              0,
            );
          }

          if (titleLines.length > 0) {
            timeline.fromTo(
              titleLines,
              { opacity: 0, yPercent: 38 },
              {
                opacity: 1,
                xPercent: 0,
                yPercent: 0,
                duration: 0.26,
                stagger: 0.06,
              },
              0.08,
            );
          }

          if (mediaBrowser) {
            timeline.fromTo(
              mediaBrowser,
              { clipPath: "inset(7% 5% round 10px)", opacity: 0.72 },
              {
                clipPath: "inset(0% 0% round 10px)",
                opacity: 1,
                duration: 0.48,
                ease: motionEase.cinematic,
              },
              0.14,
            );
          }

          if (projectImage) {
            timeline.fromTo(
              projectImage,
              { scale: 1.08 },
              { scale: 1, duration: 0.58, ease: "none" },
              0.14,
            );
          }

          if (summary) {
            timeline.fromTo(
              summary,
              { opacity: 0, y: 14 },
              { opacity: 1, y: 0, duration: 0.2 },
              0.42,
            );
          }

          if (scopeItems.length > 0) {
            timeline.fromTo(
              scopeItems,
              { opacity: 0, y: 12 },
              {
                opacity: 1,
                y: 0,
                duration: 0.18,
                stagger: 0.05,
              },
              0.55,
            );
          }

          if (projectLink) {
            timeline.fromTo(
              projectLink,
              { opacity: 0, y: 10 },
              { opacity: 1, y: 0, duration: 0.2 },
              0.68,
            );
          }

          featureTimeline = timeline;
        }, featureElement);

        ScrollTrigger.refresh();
      } catch {
        // Static project content remains visible when enhanced motion is unavailable.
      }
    }

    void initializeFeature();

    return () => {
      cancelled = true;
      featureTimeline?.scrollTrigger?.kill(true);
      animationContext?.revert();
    };
  }, [enablePointerParallax, featureRef, opening, ready, reducedMotion]);
}
