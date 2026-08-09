"use client";

import { useEffect, useRef, useState } from "react";
import { useMotionContext } from "@/components/motion/motion-provider";
import { loadGsap } from "@/lib/animation/gsap";
import {
  heroReadyDataAttribute,
  heroReadyEvent,
} from "@/lib/animation/constants";

const LOADER_FALLBACK_DURATION = 1100;

function removeScrollLock() {
  document.documentElement.classList.remove("page-loader-active");
  document.body.classList.remove("page-loader-active");
}

function announceHeroReady() {
  if (document.documentElement.dataset[heroReadyDataAttribute] === "true") {
    return;
  }

  document.documentElement.dataset[heroReadyDataAttribute] = "true";
  window.dispatchEvent(new Event(heroReadyEvent));
}

export function PageLoader() {
  const { ready, reducedMotion } = useMotionContext();
  const [hydrationReady, setHydrationReady] = useState(false);
  const [visible, setVisible] = useState(false);
  const loaderRef = useRef<HTMLDivElement>(null);
  const markRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;

    queueMicrotask(() => {
      if (!cancelled) {
        setHydrationReady(true);
      }
    });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!hydrationReady || !ready) {
      return;
    }

    if (reducedMotion) {
      announceHeroReady();
      return;
    }

    let cancelled = false;

    queueMicrotask(() => {
      if (!cancelled) {
        setVisible(true);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [hydrationReady, ready, reducedMotion]);

  useEffect(() => {
    if (!visible) {
      return;
    }

    const loader = loaderRef.current;
    const mark = markRef.current;

    if (!loader || !mark) {
      return;
    }

    const loaderElement = loader;
    const markElement = mark;
    let cancelled = false;
    let fallbackTimer: number | undefined;
    let animationContext: { revert: () => void } | undefined;

    document.documentElement.classList.add("page-loader-active");
    document.body.classList.add("page-loader-active");

    const complete = () => {
      if (cancelled) {
        return;
      }

      if (fallbackTimer !== undefined) {
        window.clearTimeout(fallbackTimer);
        fallbackTimer = undefined;
      }

      removeScrollLock();
      announceHeroReady();
      setVisible(false);
    };

    fallbackTimer = window.setTimeout(() => complete(), LOADER_FALLBACK_DURATION);

    async function animateLoader() {
      try {
        const { gsap } = await loadGsap();

        if (cancelled) {
          return;
        }

        animationContext = gsap.context(() => {
          gsap
            .timeline({ onComplete: complete })
            .fromTo(
              markElement,
              { opacity: 0, scale: 0.82 },
              { opacity: 1, scale: 1, duration: 0.42, ease: "power3.out" },
            )
            .to(markElement, {
              opacity: 0.92,
              scale: 0.94,
              duration: 0.2,
              delay: 0.15,
              ease: "power2.inOut",
            })
            .to(loaderElement, { opacity: 0, duration: 0.18, ease: "power2.out" });
        }, loaderElement);
      } catch {
        complete();
      }
    }

    void animateLoader();

    return () => {
      cancelled = true;

      if (fallbackTimer !== undefined) {
        window.clearTimeout(fallbackTimer);
      }

      animationContext?.revert();
      removeScrollLock();
    };
  }, [visible]);

  if (!visible) {
    return null;
  }

  return (
    <div ref={loaderRef} className="page-loader" aria-hidden="true">
      <div ref={markRef} className="page-loader__mark">
        AH
      </div>
    </div>
  );
}
