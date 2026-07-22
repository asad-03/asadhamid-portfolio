"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

type MediaFallbackProps = {
  src: string;
  fallbackSrc: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  sizes: string;
  priority?: boolean;
};

export function MediaFallback({
  src,
  fallbackSrc,
  alt,
  className,
  imageClassName,
  sizes,
  priority = false,
}: MediaFallbackProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const resolvedSrc = failedSrc === src ? fallbackSrc : src;

  return (
    <div className={cn("media-fallback", className)}>
      <Image
        src={resolvedSrc}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={cn("media-fallback__image", imageClassName)}
        onError={() => {
          if (resolvedSrc !== fallbackSrc) setFailedSrc(src);
        }}
      />
    </div>
  );
}
