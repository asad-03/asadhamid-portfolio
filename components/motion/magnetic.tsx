"use client";

import { useEffect, useRef, type PropsWithChildren } from "react";
import { useMotionContext } from "@/components/motion/motion-provider";
import { loadGsap } from "@/lib/animation/gsap";
import { cn } from "@/lib/utils";

type MagneticProps = PropsWithChildren<{
  className?: string;
  strength?: number;
}>;

export function Magnetic({
  children,
  className,
  strength = 8,
}: MagneticProps) {
  const visualRef = useRef<HTMLSpanElement>(null);
  const { ready, enableCustomCursor } = useMotionContext();

  useEffect(() => {
    const visual = visualRef.current;
    if (!ready || !enableCustomCursor || !visual) return;

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    void loadGsap()
      .then(({ gsap }) => {
        if (cancelled) return;
        const hitArea = visual.parentElement ?? visual;

        const setX = gsap.quickTo(visual, "x", {
          duration: 0.3,
          ease: "power3.out",
        });
        const setY = gsap.quickTo(visual, "y", {
          duration: 0.3,
          ease: "power3.out",
        });
        const reset = () => {
          setX(0);
          setY(0);
        };
        const handlePointerMove = (event: PointerEvent) => {
          const rect = hitArea.getBoundingClientRect();
          const normalizedX = (event.clientX - (rect.left + rect.width / 2)) /
            Math.max(rect.width / 2, 1);
          const normalizedY = (event.clientY - (rect.top + rect.height / 2)) /
            Math.max(rect.height / 2, 1);
          setX(Math.max(-strength, Math.min(strength, normalizedX * strength)));
          setY(Math.max(-strength, Math.min(strength, normalizedY * strength)));
        };

        hitArea.addEventListener("pointermove", handlePointerMove);
        hitArea.addEventListener("pointerleave", reset);
        window.addEventListener("blur", reset);

        cleanup = () => {
          hitArea.removeEventListener("pointermove", handlePointerMove);
          hitArea.removeEventListener("pointerleave", reset);
          window.removeEventListener("blur", reset);
          reset();
          gsap.killTweensOf(visual);
        };
      })
      .catch(() => undefined);

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [enableCustomCursor, ready, strength]);

  return (
    <span ref={visualRef} className={cn("magnetic__visual", className)}>
      {children}
    </span>
  );
}
