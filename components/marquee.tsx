"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type MarqueeProps = {
  items: readonly string[];
  className?: string;
  speed?: number;
  reverse?: boolean;
};

export function Marquee({ items, className, speed = 28, reverse = false }: MarqueeProps) {
  const reduceMotion = useReducedMotion();
  const content = [...items, ...items];

  return (
    <div className={cn("marquee", className)} aria-label={items.join(", ")}>
      <motion.div
        className="marquee__track"
        animate={reduceMotion ? undefined : { x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
        transition={reduceMotion ? undefined : { duration: speed, ease: "linear", repeat: Infinity }}
      >
        {content.map((item, index) => (
          <span className="marquee__item" key={`${item}-${index}`} aria-hidden={index >= items.length}>
            <span className="marquee__dot" />
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
