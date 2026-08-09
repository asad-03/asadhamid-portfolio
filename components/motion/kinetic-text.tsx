"use client";

import { useRef } from "react";
import { useKineticText } from "@/hooks/use-kinetic-text";
import { cn } from "@/lib/utils";

type KineticTextProps = {
  as: "h1" | "h2" | "h3";
  text: string;
  lines?: readonly string[];
  className?: string;
  lineMaskClassName?: string;
  getLineClassName?: (index: number) => string | undefined;
  managed?: boolean;
  desktopOnly?: boolean;
};

export function KineticText({
  as: Tag,
  text,
  lines = [text],
  className,
  lineMaskClassName,
  getLineClassName,
  managed = true,
  desktopOnly = true,
}: KineticTextProps) {
  const rootRef = useRef<HTMLHeadingElement>(null);
  useKineticText(rootRef, managed, desktopOnly);

  return (
    <Tag
      ref={rootRef}
      className={cn("kinetic-text", className)}
      data-typography="kinetic"
      aria-label={text}
    >
      <span className="kinetic-text__visual" aria-hidden="true">
        {lines.map((line, index) => (
          <span
            className={cn("kinetic-text__mask", lineMaskClassName)}
            key={line}
          >
            <span
              className={cn(
                "kinetic-text__line",
                getLineClassName?.(index),
              )}
            >
              {line}
            </span>
          </span>
        ))}
      </span>
    </Tag>
  );
}
