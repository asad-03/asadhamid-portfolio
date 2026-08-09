"use client";

import { useEffect, type RefObject } from "react";
import { useMotionContext } from "@/components/motion/motion-provider";
import {
  heroReadyDataAttribute,
  heroReadyEvent,
  motionDuration,
  motionEase,
} from "@/lib/animation/constants";
import { loadGsap } from "@/lib/animation/gsap";

type QuickSetter = (value: number) => void;

type ParallaxLayer = {
  elements: HTMLElement[];
  maximum: number;
  direction?: number;
};

type KillableTimeline = {
  scrollTrigger?: {
    kill: () => void;
  };
};

function selectAll(root: HTMLElement, selector: string): HTMLElement[] {
  return Array.from(root.querySelectorAll<HTMLElement>(selector));
}

export function useHeroMotion(rootRef: RefObject<HTMLElement | null>) {
  const { ready, reducedMotion, enablePointerParallax } = useMotionContext();

  useEffect(() => {
    const root = rootRef.current;

    if (!root || !ready || reducedMotion) {
      return;
    }

    const heroElement = root;
    let cancelled = false;
    let heroReady =
      document.documentElement.dataset[heroReadyDataAttribute] === "true";
    let playEntrance: (() => void) | undefined;
    let animationContext: { revert: () => void } | undefined;
    let scrollTimeline: KillableTimeline | undefined;
    let removePointerListeners: (() => void) | undefined;

    const handleHeroReady = () => {
      heroReady = true;
      playEntrance?.();
    };

    window.addEventListener(heroReadyEvent, handleHeroReady);

    async function initializeHeroMotion() {
      try {
        const { gsap } = await loadGsap();

        if (cancelled) {
          return;
        }

        animationContext = gsap.context(() => {
          const eyebrow = heroElement.querySelector<HTMLElement>(".hero__eyebrow");
          const headlineLines = selectAll(heroElement, ".hero__line");
          const intro = heroElement.querySelector<HTMLElement>(".hero__intro");
          const actions = heroElement.querySelector<HTMLElement>(".hero__actions");
          const meta = heroElement.querySelector<HTMLElement>(".hero__meta");
          const portraitStage =
            heroElement.querySelector<HTMLElement>(".hero__portrait-stage");
          const portrait = heroElement.querySelector<HTMLElement>(".hero__portrait");
          const badges = selectAll(heroElement, ".platform-tag");
          const accents = selectAll(
            heroElement,
            ".hero__orbit, .hero__portrait-halo",
          );
          const statusDot = heroElement.querySelector<HTMLElement>(".status-dot");
          const heroGrid = heroElement.querySelector<HTMLElement>(".hero__grid");

          let entrancePlayed = false;

          playEntrance = () => {
            if (entrancePlayed) {
              return;
            }

            entrancePlayed = true;
            const entrance = gsap.timeline({
              defaults: { ease: motionEase.smooth },
            });

            if (eyebrow) {
              entrance.fromTo(
                eyebrow,
                { opacity: 0, y: 14 },
                { opacity: 1, y: 0, duration: motionDuration.medium },
              );
            }

            if (headlineLines.length > 0) {
              entrance.fromTo(
                headlineLines,
                { yPercent: 110, rotate: 1.5 },
                {
                  yPercent: 0,
                  rotate: 0,
                  duration: motionDuration.slow,
                  stagger: 0.09,
                },
                0.08,
              );
            }

            if (intro) {
              entrance.fromTo(
                intro,
                { opacity: 0, y: 20 },
                {
                  opacity: 1,
                  y: 0,
                  duration: motionDuration.medium,
                },
                0.42,
              );
            }

            if (actions) {
              entrance.fromTo(
                Array.from(actions.children),
                { opacity: 0, y: 12 },
                {
                  opacity: 1,
                  y: 0,
                  duration: motionDuration.medium,
                  stagger: 0.08,
                },
                0.5,
              );
            }

            if (portraitStage) {
              entrance.fromTo(
                portraitStage,
                { clipPath: "inset(12% 0 0 0)", scale: 1.035 },
                {
                  clipPath: "inset(0% 0 0 0)",
                  scale: 1,
                  duration: motionDuration.slow,
                  ease: motionEase.cinematic,
                },
                0.18,
              );
            }

            if (badges.length > 0) {
              entrance.fromTo(
                badges,
                { opacity: 0, scale: 0.92, y: 10 },
                {
                  opacity: 1,
                  scale: 1,
                  y: 0,
                  duration: motionDuration.medium,
                  stagger: 0.1,
                },
                0.58,
              );
            }

            if (meta) {
              entrance.fromTo(
                meta,
                { opacity: 0 },
                { opacity: 1, duration: motionDuration.medium },
                0.66,
              );
            }

            if (statusDot) {
              gsap.to(statusDot, {
                scale: 1.28,
                duration: 1.1,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
              });
            }
          };

          if (enablePointerParallax && portrait) {
            const headline =
              heroElement.querySelector<HTMLElement>(".hero__headline-wrap");
            const layers: ParallaxLayer[] = [
              { elements: [portrait], maximum: 12 },
              { elements: badges, maximum: 8, direction: -1 },
              { elements: accents, maximum: 6 },
              {
                elements: headline ? [headline] : [],
                maximum: 3,
                direction: -1,
              },
            ];
            const setters = layers.flatMap((layer) =>
              layer.elements.map((element) => ({
                maximum: layer.maximum,
                direction: layer.direction ?? 1,
                x: gsap.quickTo(element, "x", {
                  duration: 0.45,
                  ease: motionEase.smooth,
                }) as QuickSetter,
                y: gsap.quickTo(element, "y", {
                  duration: 0.45,
                  ease: motionEase.smooth,
                }) as QuickSetter,
              })),
            );

            const handlePointerMove = (event: PointerEvent) => {
              const bounds = heroElement.getBoundingClientRect();
              const normalizedX = Math.max(
                -1,
                Math.min(1, ((event.clientX - bounds.left) / bounds.width) * 2 - 1),
              );
              const normalizedY = Math.max(
                -1,
                Math.min(1, ((event.clientY - bounds.top) / bounds.height) * 2 - 1),
              );

              for (const setter of setters) {
                setter.x(normalizedX * setter.maximum * setter.direction);
                setter.y(normalizedY * setter.maximum * setter.direction);
              }
            };

            const resetPointer = () => {
              for (const setter of setters) {
                setter.x(0);
                setter.y(0);
              }
            };

            heroElement.addEventListener("pointermove", handlePointerMove);
            heroElement.addEventListener("pointerleave", resetPointer);
            removePointerListeners = () => {
              heroElement.removeEventListener("pointermove", handlePointerMove);
              heroElement.removeEventListener("pointerleave", resetPointer);
              resetPointer();
            };
          }

          const selectedWorkIntro =
            document.querySelector<HTMLElement>(".projects__intro");

          if (
            enablePointerParallax &&
            selectedWorkIntro &&
            heroGrid &&
            portraitStage
          ) {
            const firstOrbit = accents[0];
            const secondOrbit = accents[1];
            const transition = gsap.timeline({
              scrollTrigger: {
                trigger: heroElement,
                start: "top top",
                end: () => `+=${Math.round(window.innerHeight * 0.9)}`,
                scrub: 0.6,
                invalidateOnRefresh: true,
              },
            });

            transition
              .to(
                heroGrid,
                {
                  scale: 0.965,
                  transformOrigin: "center top",
                  ease: "none",
                },
                0,
              )
              .to(
                portraitStage,
                { yPercent: 10, scale: 0.98, ease: "none" },
                0,
              )
              .to(
                badges,
                { opacity: 0.18, yPercent: -14, ease: "none" },
                0.12,
              );

            if (firstOrbit) {
              transition.to(
                firstOrbit,
                { xPercent: -24, yPercent: -12, ease: "none" },
                0,
              );
            }

            if (secondOrbit) {
              transition.to(
                secondOrbit,
                { xPercent: 24, yPercent: 16, ease: "none" },
                0,
              );
            }

            transition.fromTo(
              selectedWorkIntro,
              { opacity: 0.42, y: 36 },
              { opacity: 1, y: 0, ease: "none" },
              0.48,
            );

            scrollTimeline = transition;
          }

          if (heroReady) {
            playEntrance();
          }
        }, heroElement);
      } catch {
        // The unanimated hero remains visible as the progressive-enhancement fallback.
      }
    }

    void initializeHeroMotion();

    return () => {
      cancelled = true;
      window.removeEventListener(heroReadyEvent, handleHeroReady);
      removePointerListeners?.();
      scrollTimeline?.scrollTrigger?.kill();
      animationContext?.revert();
    };
  }, [enablePointerParallax, ready, reducedMotion, rootRef]);
}
