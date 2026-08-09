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

function getHeaderAwareStart(): string {
  const header = document.querySelector<HTMLElement>(".site-header__inner");
  const offset = Math.ceil((header?.getBoundingClientRect().height ?? 0) + 16);
  return `top top+=${offset}`;
}

export function getHorizontalTravel(
  rail: Pick<HTMLElement, "scrollWidth">,
  viewport: Pick<HTMLElement, "clientWidth">,
): number {
  return Math.max(0, rail.scrollWidth - viewport.clientWidth);
}

export function useProjectHorizontalRail(
  stageRef: RefObject<HTMLDivElement | null>,
  viewportRef: RefObject<HTMLDivElement | null>,
  railRef: RefObject<HTMLDivElement | null>,
) {
  const { ready, reducedMotion, enablePointerParallax } = useMotionContext();

  useEffect(() => {
    const stage = stageRef.current;
    const viewport = viewportRef.current;
    const rail = railRef.current;

    if (
      !stage ||
      !viewport ||
      !rail ||
      !ready ||
      reducedMotion ||
      !enablePointerParallax
    ) {
      return;
    }

    const stageElement = stage;
    const viewportElement = viewport;
    const railElement = rail;
    let cancelled = false;
    let animationContext: { revert: () => void } | undefined;
    let railTimeline: KillableTimeline | undefined;
    let resizeObserver: ResizeObserver | undefined;

    stageElement.classList.add("is-horizontal");

    const getDistance = () =>
      getHorizontalTravel(railElement, viewportElement);

    if (getDistance() <= 0) {
      stageElement.classList.remove("is-horizontal");
      return;
    }

    async function initializeRail() {
      try {
        const { gsap, ScrollTrigger } = await loadGsap();

        if (cancelled) {
          return;
        }

        animationContext = gsap.context(() => {
          const cards = Array.from(
            railElement.querySelectorAll<HTMLElement>(".project-card"),
          );
          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: stageElement,
              start: getHeaderAwareStart,
              end: () => `+=${getDistance()}`,
              pin: true,
              pinSpacing: true,
              scrub: 0.8,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          timeline.to(
            railElement,
            {
              x: () => -getDistance(),
              duration: 1,
              ease: "none",
            },
            0,
          );

          for (const card of cards) {
            const metadata =
              card.querySelector<HTMLElement>(".project-meta");
            const image =
              card.querySelector<HTMLElement>(".media-fallback__image");
            const distance = getDistance();
            const centerPosition =
              card.offsetLeft + card.offsetWidth / 2 - viewportElement.clientWidth / 2;
            const centerProgress =
              distance > 0
                ? Math.max(0, Math.min(0.82, centerPosition / distance))
                : 0;

            if (metadata) {
              timeline.fromTo(
                metadata,
                { opacity: 0.35, y: 24 },
                {
                  opacity: 1,
                  y: 0,
                  duration: 0.16,
                  ease: motionEase.smooth,
                },
                centerProgress,
              );
            }

            if (image) {
              timeline.fromTo(
                image,
                { xPercent: -2.5, scale: 1.035 },
                {
                  xPercent: 2.5,
                  scale: 1,
                  duration: 0.24,
                  ease: "none",
                },
                Math.max(0, centerProgress - 0.08),
              );
            }
          }

          railTimeline = timeline;
        }, stageElement);

        let lastRailWidth = railElement.scrollWidth;
        let lastViewportWidth = viewportElement.clientWidth;

        if (typeof ResizeObserver !== "undefined") {
          resizeObserver = new ResizeObserver(() => {
            const nextRailWidth = railElement.scrollWidth;
            const nextViewportWidth = viewportElement.clientWidth;

            if (
              nextRailWidth === lastRailWidth &&
              nextViewportWidth === lastViewportWidth
            ) {
              return;
            }

            lastRailWidth = nextRailWidth;
            lastViewportWidth = nextViewportWidth;
            ScrollTrigger.refresh();
          });
          resizeObserver.observe(viewportElement);
          resizeObserver.observe(railElement);
        }

        void document.fonts?.ready.then(() => {
          if (!cancelled) {
            ScrollTrigger.refresh();
          }
        });
        ScrollTrigger.refresh();
      } catch {
        stageElement.classList.remove("is-horizontal");
      }
    }

    void initializeRail();

    return () => {
      cancelled = true;
      resizeObserver?.disconnect();
      railTimeline?.scrollTrigger?.kill(true);
      animationContext?.revert();
      stageElement.classList.remove("is-horizontal");
      railElement.style.removeProperty("transform");
    };
  }, [
    enablePointerParallax,
    railRef,
    ready,
    reducedMotion,
    stageRef,
    viewportRef,
  ]);
}
