"use client";

import { useEffect, type RefObject } from "react";
import { useMotionContext } from "@/components/motion/motion-provider";
import { loadGsap } from "@/lib/animation/gsap";

type TestimonialMotionOptions = {
  rootRef: RefObject<HTMLElement | null>;
  cardRefs: RefObject<Array<HTMLElement | null>>;
};

type LoadedGsap = Awaited<ReturnType<typeof loadGsap>>["gsap"];
type GsapTween = ReturnType<LoadedGsap["to"]>;

export function useTestimonialMotion({
  rootRef,
  cardRefs,
}: TestimonialMotionOptions) {
  const { ready, reducedMotion, coarsePointer, hoverCapable } =
    useMotionContext();

  useEffect(() => {
    if (!ready || reducedMotion || coarsePointer || !hoverCapable) return;

    const root = rootRef.current;
    const cards = cardRefs.current.filter(
      (card): card is HTMLElement => Boolean(card),
    );
    if (!root || cards.length === 0) return;

    let cancelled = false;
    let gsapInstance: LoadedGsap | undefined;
    let context: { revert: () => void } | undefined;
    let entranceTween: GsapTween | undefined;
    let trigger: { kill: (revert?: boolean) => void } | undefined;

    void loadGsap()
      .then(({ gsap, ScrollTrigger }) => {
        if (cancelled) return;
        gsapInstance = gsap;

        context = gsap.context(() => {
          gsap.set(cards, { y: 30, autoAlpha: 0 });
          entranceTween = gsap.to(cards, {
            y: 0,
            autoAlpha: 1,
            duration: 0.68,
            stagger: 0.08,
            ease: "power3.out",
            paused: true,
          });
          trigger = ScrollTrigger.create({
            trigger: root,
            start: "top 82%",
            animation: entranceTween,
            toggleActions: "play none none none",
            once: true,
          });
        }, root);
      })
      .catch(() => {
        cards.forEach((card) => {
          card.style.removeProperty("opacity");
          card.style.removeProperty("transform");
          card.style.removeProperty("visibility");
        });
      });

    return () => {
      cancelled = true;
      trigger?.kill();
      entranceTween?.kill();
      context?.revert();
      gsapInstance?.killTweensOf?.(cards);
    };
  }, [
    cardRefs,
    coarsePointer,
    hoverCapable,
    ready,
    reducedMotion,
    rootRef,
  ]);
}
