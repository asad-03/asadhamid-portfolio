import type { PropsWithChildren } from "react";
import { cn } from "@/lib/utils";

type RevealProps = PropsWithChildren<{
  className?: string;
}>;

export function Reveal({ children, className }: RevealProps) {
  return (
    <div className={cn("reveal", className)}>
      {children}
    </div>
  );
}
