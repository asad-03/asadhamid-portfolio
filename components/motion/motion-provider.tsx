"use client";

import { createContext, useContext, type PropsWithChildren } from "react";
import { SmoothScrollProvider } from "@/components/motion/smooth-scroll-provider";
import {
  defaultMotionCapabilities,
  useMotionCapabilities,
  type MotionCapabilities,
} from "@/hooks/use-motion-capabilities";

const MotionContext = createContext<MotionCapabilities>(defaultMotionCapabilities);

export function useMotionContext(): MotionCapabilities {
  return useContext(MotionContext);
}

export function MotionProvider({ children }: PropsWithChildren) {
  const capabilities = useMotionCapabilities();

  return (
    <MotionContext.Provider value={capabilities}>
      <SmoothScrollProvider enabled={capabilities.enableLenis}>
        {children}
      </SmoothScrollProvider>
    </MotionContext.Provider>
  );
}
