"use client";

import { useRef } from "react";
import {
  cursorLabels,
  useCursorState,
} from "@/hooks/use-cursor-state";
import { cn } from "@/lib/utils";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const { mode, initialized, shouldRender } = useCursorState(cursorRef);

  if (!shouldRender) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      data-testid="custom-cursor"
      className={cn(
        "custom-cursor",
        initialized && "custom-cursor--initialized",
        cursorLabels[mode] && "custom-cursor--active",
        mode === "hidden" && "custom-cursor--hidden",
      )}
    >
      <span>{cursorLabels[mode]}</span>
    </div>
  );
}
