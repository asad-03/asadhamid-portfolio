"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useState } from "react";

export function CustomCursor() {
  const pointerX = useMotionValue(-100);
  const pointerY = useMotionValue(-100);
  const x = useSpring(pointerX, { stiffness: 520, damping: 36, mass: 0.3 });
  const y = useSpring(pointerY, { stiffness: 520, damping: 36, mass: 0.3 });
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState("");

  useEffect(() => {
    const media = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateEnabled = () => setEnabled(media.matches && !reduce.matches);
    updateEnabled();
    media.addEventListener("change", updateEnabled);
    reduce.addEventListener("change", updateEnabled);

    const move = (event: PointerEvent) => {
      pointerX.set(event.clientX);
      pointerY.set(event.clientY);
      const target = (event.target as HTMLElement | null)?.closest<HTMLElement>("[data-cursor-label]");
      setLabel(target?.dataset.cursorLabel ?? "");
    };

    window.addEventListener("pointermove", move);
    return () => {
      media.removeEventListener("change", updateEnabled);
      reduce.removeEventListener("change", updateEnabled);
      window.removeEventListener("pointermove", move);
    };
  }, [pointerX, pointerY]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className={label ? "custom-cursor custom-cursor--active" : "custom-cursor"}
      style={{ x, y }}
    >
      <span>{label}</span>
    </motion.div>
  );
}
