"use client";

import { useEffect, type RefObject } from "react";
import { useMotionContext } from "@/components/motion/motion-provider";
import { loadGsap } from "@/lib/animation/gsap";

type GsapTimeline = ReturnType<
  Awaited<ReturnType<typeof loadGsap>>["gsap"]["timeline"]
>;

export function useAgencyMotion(rootRef: RefObject<HTMLElement | null>) {
  const { ready, reducedMotion, coarsePointer } = useMotionContext();

  useEffect(() => {
    const root = rootRef.current;
    if (!root || !ready || reducedMotion) return;

    let cancelled = false;
    let context: { revert: () => void } | undefined;
    let timeline: GsapTimeline | undefined;
    let trigger: { kill: (revert?: boolean) => void } | undefined;

    void loadGsap()
      .then(({ gsap, ScrollTrigger }) => {
        if (cancelled) return;

        context = gsap.context(() => {
          const eyebrow = root.querySelector(".agencies__eyebrow");
          const headingAndIntro = [
            root.querySelector(".agencies__heading"),
            root.querySelector(".agencies__intro-copy"),
          ].filter((element): element is Element => element !== null);
          const atmosphere = root.querySelector(".agencies__atmosphere");
          const pillars = Array.from(root.querySelectorAll(".agencies__pillar"));
          const offset = coarsePointer ? 14 : 24;

          timeline = gsap.timeline({ paused: true });

          if (eyebrow) {
            timeline.fromTo(
              eyebrow,
              { y: offset * 0.6, autoAlpha: 0 },
              {
                y: 0,
                autoAlpha: 1,
                duration: 0.44,
                ease: "power3.out",
              },
              0,
            );
          }

          timeline.fromTo(
            headingAndIntro,
            { y: offset, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.68,
              stagger: 0.08,
              ease: "power3.out",
            },
            0.08,
          );

          if (atmosphere) {
            timeline.fromTo(
              atmosphere,
              { clipPath: "inset(0 100% 0 0)", autoAlpha: 0 },
              {
                clipPath: "inset(0 0% 0 0)",
                autoAlpha: 1,
                duration: 0.82,
                ease: "power3.inOut",
              },
              0.22,
            );
          }

          pillars.forEach((pillar, index) => {
            const number = pillar.querySelector(".agencies__pillar-number");
            const copy = pillar.querySelector(".agencies__pillar-copy");
            const targets = [number, copy].filter(
              (element): element is Element => element !== null,
            );

            timeline?.fromTo(
              targets,
              { y: offset, autoAlpha: 0 },
              {
                y: 0,
                autoAlpha: 1,
                duration: 0.58,
                stagger: 0.07,
                ease: "power3.out",
              },
              0.38 + index * 0.16,
            );
          });

          trigger = ScrollTrigger.create({
            trigger: root,
            start: "top 82%",
            animation: timeline,
            toggleActions: "play none none none",
            once: true,
          });
        }, root);
      })
      .catch(() => {
        root
          .querySelectorAll<HTMLElement>(
            ".agencies__eyebrow, .agencies__heading, .agencies__intro-copy, .agencies__atmosphere, .agencies__pillar-number, .agencies__pillar-copy",
          )
          .forEach((element) => {
            element.style.removeProperty("clip-path");
            element.style.removeProperty("opacity");
            element.style.removeProperty("transform");
            element.style.removeProperty("visibility");
          });
      });

    return () => {
      cancelled = true;
      trigger?.kill();
      timeline?.kill?.();
      context?.revert();
    };
  }, [coarsePointer, ready, reducedMotion, rootRef]);
}
