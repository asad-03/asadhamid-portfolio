"use client";

import { useRef } from "react";
import type { Project } from "@/lib/content";
import { ProjectMedia } from "@/components/projects/project-media";
import { ProjectMeta } from "@/components/projects/project-meta";
import { useClosingProjectMotion } from "@/hooks/use-closing-project-motion";
import { useOpeningProjectMotion } from "@/hooks/use-opening-project-motion";

export function FeaturedProject({
  project,
  index,
  position,
}: {
  project: Project;
  index: number;
  position: "opening" | "closing";
}) {
  const featureRef = useRef<HTMLElement>(null);
  const opening = position === "opening";
  const closing = position === "closing";
  useOpeningProjectMotion(featureRef, opening);
  useClosingProjectMotion(featureRef, closing);

  return (
    <article
      ref={featureRef}
      className={`featured-project featured-project--${position}`}
    >
      <ProjectMedia project={project} featured cinematic={opening || closing} />
      <ProjectMeta project={project} index={index} featured kinetic />
    </article>
  );
}
