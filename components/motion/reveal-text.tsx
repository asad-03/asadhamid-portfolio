"use client";

import { Fragment, useRef } from "react";
import { useRevealText } from "@/hooks/use-reveal-text";
import { cn } from "@/lib/utils";

type RevealTextProps = {
  as?: "h2" | "h3";
  text: string;
  lines?: readonly string[];
  className?: string;
};

export function RevealText({
  as: Tag = "h2",
  text,
  lines = [text],
  className,
}: RevealTextProps) {
  const rootRef = useRef<HTMLHeadingElement>(null);
  useRevealText(rootRef);

  return (
    <Tag
      ref={rootRef}
      className={cn("reveal-text", className)}
      data-typography="reveal"
      data-reveal-text-mounted="true"
      aria-label={text}
    >
      <span className="reveal-text__visual" aria-hidden="true">
        {lines.map((line, lineIndex) => (
          <Fragment key={`${line}-${lineIndex}`}>
            <span className="reveal-text__line">
              {line.split(" ").map((word, index, words) => (
                <Fragment key={`${word}-${index}`}>
                  <span className="reveal-text__mask">
                    <span className="reveal-text__word">{word}</span>
                  </span>
                  {index < words.length - 1 ? " " : null}
                </Fragment>
              ))}
            </span>
            {lineIndex < lines.length - 1 ? " " : null}
          </Fragment>
        ))}
      </span>
    </Tag>
  );
}
