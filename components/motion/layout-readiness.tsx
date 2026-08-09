"use client";

import { useEffect } from "react";
import { loadGsap } from "@/lib/animation/gsap";

export function LayoutReadiness() {
  useEffect(() => {
    let cancelled = false;
    let resolveWindowReady: (() => void) | undefined;

    const windowReady =
      document.readyState === "complete"
        ? Promise.resolve()
        : new Promise<void>((resolve) => {
            resolveWindowReady = resolve;
            window.addEventListener("load", resolveWindowReady, { once: true });
          });
    const fontsReady = document.fonts?.ready ?? Promise.resolve();

    void Promise.all([windowReady, fontsReady, loadGsap()])
      .then(([, , { ScrollTrigger }]) => {
        if (!cancelled) ScrollTrigger.refresh();
      })
      .catch(() => {});

    return () => {
      cancelled = true;
      if (resolveWindowReady) {
        window.removeEventListener("load", resolveWindowReady);
      }
    };
  }, []);

  return null;
}
