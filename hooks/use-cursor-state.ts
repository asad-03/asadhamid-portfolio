"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { useMotionContext } from "@/components/motion/motion-provider";
import { loadGsap } from "@/lib/animation/gsap";

export type CursorMode =
  | "default"
  | "view"
  | "work"
  | "drag"
  | "play"
  | "pause"
  | "message"
  | "email"
  | "hidden";

export const cursorLabels: Record<CursorMode, string> = {
  default: "",
  view: "View Project",
  work: "View Work",
  drag: "Drag",
  play: "Play",
  pause: "Pause",
  message: "Message",
  email: "Email",
  hidden: "",
};

export const cursorRefreshEvent = "asad:cursor-refresh";

const cursorModes = new Set<CursorMode>([
  "default",
  "view",
  "work",
  "drag",
  "play",
  "pause",
  "message",
  "email",
  "hidden",
]);
const preciseControlSelector =
  "input, textarea, select, [contenteditable]:not([contenteditable='false'])";
const interactiveSelector = "a, button, [role='button']";

function resolveCursorMode(target: EventTarget | null): CursorMode {
  if (!(target instanceof Element)) return "default";
  if (target.closest(preciseControlSelector)) return "hidden";

  const modeElement = target.closest<HTMLElement>("[data-cursor-mode]");
  const interactiveElement = target.closest<HTMLElement>(interactiveSelector);
  if (
    interactiveElement &&
    modeElement !== interactiveElement &&
    !interactiveElement.hasAttribute("data-cursor-mode")
  ) {
    return "default";
  }

  const mode = modeElement?.dataset.cursorMode as CursorMode | undefined;
  return mode && cursorModes.has(mode) ? mode : "default";
}

export function useCursorState(
  cursorRef: RefObject<HTMLDivElement | null>,
): {
  mode: CursorMode;
  initialized: boolean;
  shouldRender: boolean;
} {
  const { ready, enableCustomCursor } = useMotionContext();
  const [mode, setMode] = useState<CursorMode>("default");
  const [initialized, setInitialized] = useState(false);
  const modeRef = useRef<CursorMode>("default");
  const shouldRender = ready && enableCustomCursor;

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!shouldRender || !cursor) return;

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    void loadGsap()
      .then(({ gsap }) => {
        if (cancelled) return;

        gsap.set(cursor, {
          x: -100,
          y: -100,
          xPercent: -50,
          yPercent: -50,
        });
        const setX = gsap.quickTo(cursor, "x", {
          duration: 0.18,
          ease: "power3.out",
        });
        const setY = gsap.quickTo(cursor, "y", {
          duration: 0.18,
          ease: "power3.out",
        });
        let lastTarget: EventTarget | null = null;

        const updateMode = (nextMode: CursorMode) => {
          if (modeRef.current === nextMode) return;
          modeRef.current = nextMode;
          setMode(nextMode);
        };
        const reset = () => {
          updateMode("default");
          setX(-100);
          setY(-100);
        };
        const handlePointerMove = (event: PointerEvent) => {
          lastTarget = event.target;
          setX(event.clientX);
          setY(event.clientY);
          updateMode(resolveCursorMode(event.target));
        };
        const handlePointerOver = (event: PointerEvent) => {
          lastTarget = event.target;
          updateMode(resolveCursorMode(event.target));
        };
        const handlePointerOut = (event: PointerEvent) => {
          lastTarget = event.relatedTarget;
          updateMode(resolveCursorMode(event.relatedTarget));
        };
        const refreshMode = () => {
          updateMode(resolveCursorMode(lastTarget));
        };

        window.addEventListener("pointermove", handlePointerMove, {
          passive: true,
        });
        window.addEventListener("pointerover", handlePointerOver, {
          passive: true,
        });
        window.addEventListener("pointerout", handlePointerOut, {
          passive: true,
        });
        window.addEventListener("pointerleave", reset);
        window.addEventListener("blur", reset);
        window.addEventListener(cursorRefreshEvent, refreshMode);
        document.documentElement.dataset.customCursor = "true";
        setInitialized(true);

        cleanup = () => {
          window.removeEventListener("pointermove", handlePointerMove);
          window.removeEventListener("pointerover", handlePointerOver);
          window.removeEventListener("pointerout", handlePointerOut);
          window.removeEventListener("pointerleave", reset);
          window.removeEventListener("blur", reset);
          window.removeEventListener(cursorRefreshEvent, refreshMode);
          document.documentElement.removeAttribute("data-custom-cursor");
          gsap.killTweensOf(cursor);
          modeRef.current = "default";
        };
      })
      .catch(() => {
        document.documentElement.removeAttribute("data-custom-cursor");
      });

    return () => {
      cancelled = true;
      cleanup?.();
      setInitialized(false);
      setMode("default");
    };
  }, [cursorRef, shouldRender]);

  return { mode, initialized, shouldRender };
}
