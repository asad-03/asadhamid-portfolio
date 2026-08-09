"use client";

import { MediaFallback } from "@/components/media-fallback";
import type { Project } from "@/lib/content";

type ProjectMediaProps = {
  project: Project;
  featured?: boolean;
  cinematic?: boolean;
};

export function ProjectMedia({
  project,
  featured = false,
  cinematic = false,
}: ProjectMediaProps) {
  const mediaContent = (
    <>
      <div className="project-media__chrome" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <MediaFallback
        src={project.image}
        fallbackSrc="/placeholders/project-grid.svg"
        alt={`Screenshot of the ${project.title} ${project.platform} project`}
        sizes={featured
          ? "(max-width: 820px) calc(100vw - 2.3rem), (max-width: 1200px) 62vw, 68vw"
          : "(max-width: 820px) calc(100vw - 2.3rem), 46vw"}
      />
    </>
  );

  return (
    <div
      className="project-media"
      style={{ backgroundColor: project.accent }}
      data-cursor-mode="view"
    >
      {cinematic ? (
        <div className="project-media__browser project-media__browser--cinematic">
          {mediaContent}
        </div>
      ) : (
        <div className="project-media__browser">
          {mediaContent}
        </div>
      )}
    </div>
  );
}
