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

export function useClosingProjectMotion(
  featureRef: RefObject<HTMLElement | null>,
  closing: boolean,
) {
  const { ready, reducedMotion, enablePointerParallax } = useMotionContext();

  useEffect(() => {
    const feature = featureRef.current;

    if (
      !feature ||
      !closing ||
      !ready ||
      reducedMotion ||
      !enablePointerParallax
    ) {
      return;
    }

    const featureElement = feature;
    let cancelled = false;
    let animationContext: { revert: () => void } | undefined;
    let closingTimeline: KillableTimeline | undefined;

    async function initializeClosingFeature() {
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
              start: "top 82%",
              end: "bottom 32%",
              scrub: 0.65,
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
              { opacity: 0, yPercent: 34 },
              {
                opacity: 1,
                xPercent: 0,
                yPercent: 0,
                duration: 0.28,
                stagger: 0.06,
              },
              0.06,
            );
          }

          if (mediaBrowser) {
            timeline.fromTo(
              mediaBrowser,
              { clipPath: "inset(6% 4% round 10px)", opacity: 0.76 },
              {
                clipPath: "inset(0% 0% round 10px)",
                opacity: 1,
                duration: 0.48,
                ease: motionEase.cinematic,
              },
              0.12,
            );
          }

          if (projectImage) {
            timeline.fromTo(
              projectImage,
              { scale: 1.075 },
              { scale: 1, duration: 0.56, ease: "none" },
              0.12,
            );
          }

          if (summary) {
            timeline.fromTo(
              summary,
              { opacity: 0, y: 14 },
              { opacity: 1, y: 0, duration: 0.2 },
              0.4,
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
              0.52,
            );
          }

          if (projectLink) {
            timeline.fromTo(
              projectLink,
              { opacity: 0, y: 10 },
              { opacity: 1, y: 0, duration: 0.2 },
              0.64,
            );
          }

          closingTimeline = timeline;
        }, featureElement);

        ScrollTrigger.refresh();
      } catch {
        // Static project content remains visible when enhanced motion is unavailable.
      }
    }

    void initializeClosingFeature();

    return () => {
      cancelled = true;
      closingTimeline?.scrollTrigger?.kill(true);
      animationContext?.revert();
    };
  }, [closing, enablePointerParallax, featureRef, ready, reducedMotion]);
}
