"use client";

import { useRef } from "react";
import { useMotionContext } from "@/components/motion/motion-provider";
import { useMarqueeMotion } from "@/hooks/use-marquee-motion";
import { cn } from "@/lib/utils";

type MarqueeProps = {
  items: readonly string[];
  className?: string;
  speed?: number;
  reverse?: boolean;
};

export function Marquee({ items, className, speed = 28, reverse = false }: MarqueeProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useMotionContext();
  useMarqueeMotion(trackRef, speed, reverse);
  const content = reducedMotion ? items : [...items, ...items];

  return (
    <div className={cn("marquee", className)} aria-label={items.join(", ")}>
      <div
        ref={trackRef}
        className="marquee__track"
      >
        {content.map((item, index) => (
          <span className="marquee__item" key={`${item}-${index}`} aria-hidden={index >= items.length}>
            <span className="marquee__dot" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
