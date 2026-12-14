"use client";

import { Fragment, useRef } from "react";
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
          <Fragment key={line}>
            {/* A plain space between lines, so the heading's text reads as words
                for search engines and copy-paste. Line masks are blocks, so it
                takes no room on screen. */}
            {index > 0 ? " " : null}
            <span className={cn("kinetic-text__mask", lineMaskClassName)}>
              <span
                className={cn(
                  "kinetic-text__line",
                  getLineClassName?.(index),
                )}
              >
                {line}
              </span>
            </span>
          </Fragment>
        ))}
      </span>
    </Tag>
  );
}
