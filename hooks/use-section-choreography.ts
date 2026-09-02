"use client";

import { useEffect, type RefObject } from "react";
import { useMotionContext } from "@/components/motion/motion-provider";
import { loadGsap } from "@/lib/animation/gsap";

export type SectionChoreography = "services" | "specialism" | "process" | "about" | "contact";

type GsapTimeline = ReturnType<
  Awaited<ReturnType<typeof loadGsap>>["gsap"]["timeline"]
>;

export function useSectionChoreography(
  rootRef: RefObject<HTMLElement | null>,
  variant: SectionChoreography,
) {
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
          timeline = gsap.timeline({ paused: true });

          if (variant === "services") {
            const targets = Array.from(root.querySelectorAll(".service"));
            timeline.fromTo(
              targets,
              { y: 30, autoAlpha: 0 },
              {
                y: 0,
                autoAlpha: 1,
                duration: 0.68,
                stagger: 0.085,
                ease: "power3.out",
              },
              0,
            );
          } else if (variant === "specialism") {
            const eyebrow = root.querySelector(".specialism__eyebrow");
            const heading = root.querySelector(".reveal-text");
            const intro = Array.from(root.querySelectorAll(".specialism__copy p"));
            const rows = Array.from(root.querySelectorAll(".specialism__row"));
            const footnote = root.querySelector(".specialism__footnote");
            const textOffset = coarsePointer ? 10 : 18;

            timeline.fromTo(
              [eyebrow, heading, ...intro].filter((element): element is Element => element !== null),
              { y: textOffset, autoAlpha: 0 },
              { y: 0, autoAlpha: 1, duration: 0.56, stagger: 0.08, ease: "power3.out" },
              0,
            );
            timeline.fromTo(
              rows,
              { y: coarsePointer ? 10 : 18, autoAlpha: 0 },
              { y: 0, autoAlpha: 1, duration: 0.52, stagger: 0.065, ease: "power3.out" },
              0.22,
            );
            if (footnote) {
              timeline.fromTo(
                footnote,
                { y: textOffset, autoAlpha: 0 },
                { y: 0, autoAlpha: 1, duration: 0.5, ease: "power3.out" },
                0.72,
              );
            }
          } else if (variant === "process") {
            const eyebrow = root.querySelector(".process__eyebrow");
            const headlineLines = Array.from(
              root.querySelectorAll(".process__headline-line"),
            );
            const intro = [eyebrow, ...headlineLines].filter(
              (element): element is Element => element !== null,
            );
            const stages = Array.from(root.querySelectorAll(".process-stage"));
            const introOffset = coarsePointer ? 12 : 18;

            timeline.fromTo(
              intro,
              { y: introOffset, autoAlpha: 0 },
              {
                y: 0,
                autoAlpha: 1,
                duration: 0.62,
                stagger: 0.07,
                ease: "power3.out",
              },
              0,
            );

            for (const [index, stage] of stages.entries()) {
              const number = stage.querySelector(".process-stage__number");
              const title = stage.querySelector(".process-stage__title");
              const description = stage.querySelector(
                ".process-stage__description",
              );
              const stageStart = 0.2 + index * (coarsePointer ? 0.4 : 0.48);

              if (number) {
                timeline.fromTo(
                  number,
                  { y: coarsePointer ? 8 : 14, autoAlpha: 0 },
                  {
                    y: 0,
                    autoAlpha: 1,
                    duration: 0.5,
                    ease: "power3.out",
                  },
                  stageStart,
                );
              }

              if (title) {
                timeline.fromTo(
                  title,
                  { y: coarsePointer ? 8 : 12, autoAlpha: 0 },
                  {
                    y: 0,
                    autoAlpha: 1,
                    duration: 0.48,
                    ease: "power3.out",
                  },
                  stageStart + 0.09,
                );
              }

              if (description) {
                timeline.fromTo(
                  description,
                  { y: coarsePointer ? 6 : 10, autoAlpha: 0 },
                  {
                    y: 0,
                    autoAlpha: 1,
                    duration: 0.44,
                    ease: "power3.out",
                  },
                  stageStart + 0.17,
                );
              }
            }
          } else if (variant === "about") {
            const eyebrow = root.querySelector(".section-kicker");
            const headline = root.querySelector(".about__headline");
            const frame = root.querySelector(".about__portrait-frame");
            const portrait = root.querySelector(".about__portrait");
            const body = root.querySelector(".about__body");
            const stats = Array.from(root.querySelectorAll(".about__stat"));
            const textOffset = coarsePointer ? 10 : 16;

            if (eyebrow) {
              timeline.fromTo(
                eyebrow,
                { y: textOffset, autoAlpha: 0 },
                {
                  y: 0,
                  autoAlpha: 1,
                  duration: 0.45,
                  ease: "power3.out",
                },
                0,
              );
            }

            if (headline) {
              timeline.fromTo(
                headline,
                { y: textOffset, autoAlpha: 0 },
                {
                  y: 0,
                  autoAlpha: 1,
                  duration: 0.62,
                  ease: "power3.out",
                },
                0.08,
              );
            }

            if (frame) {
              timeline.fromTo(
                frame,
                { clipPath: "inset(12% 0 88% 0 round 1.5rem)" },
                {
                  clipPath: "inset(0% 0 0% 0 round 1.5rem)",
                  duration: 0.88,
                  ease: "power3.inOut",
                },
                0.18,
              );
            }

            if (portrait) {
              timeline.fromTo(
                portrait,
                { y: coarsePointer ? 18 : 42, autoAlpha: 0 },
                {
                  y: 0,
                  autoAlpha: 1,
                  duration: 0.82,
                  ease: "power3.out",
                },
                0.24,
              );
            }

            if (body) {
              timeline.fromTo(
                body,
                { y: textOffset, autoAlpha: 0 },
                {
                  y: 0,
                  autoAlpha: 1,
                  duration: 0.56,
                  ease: "power3.out",
                },
                0.4,
              );
            }
            timeline.fromTo(
              stats,
              { y: coarsePointer ? 10 : 18, autoAlpha: 0 },
              {
                y: 0,
                autoAlpha: 1,
                duration: 0.55,
                stagger: 0.07,
                ease: "power3.out",
              },
              0.5,
            );
          } else {
            const supporting = Array.from(
              root.querySelectorAll(
                ".contact__topline, .contact__actions, .contact__footer",
              ),
            );
            timeline.fromTo(
              supporting,
              { y: 22, autoAlpha: 0 },
              {
                y: 0,
                autoAlpha: 1,
                duration: 0.65,
                stagger: 0.09,
                ease: "power3.out",
              },
              0,
            );
          }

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
            ".reveal, .section-kicker, .specialism__copy p, .specialism__row, .specialism__footnote, .about__headline, .about__supporting, .about__portrait-frame, .about__portrait, .about__body, .about__stat, .contact__footer, .process__eyebrow, .process__headline-line, .process-stage__number, .process-stage__title, .process-stage__description",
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
  }, [coarsePointer, ready, reducedMotion, rootRef, variant]);
}
