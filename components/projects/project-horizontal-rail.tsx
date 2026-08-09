"use client";

import { useRef } from "react";
import { ProjectCard } from "@/components/projects/project-card";
import { useProjectHorizontalRail } from "@/hooks/use-project-horizontal-rail";
import type { Project } from "@/lib/content";

export function ProjectHorizontalRail({ projects }: { projects: Project[] }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);

  useProjectHorizontalRail(stageRef, viewportRef, railRef);

  return (
    <div ref={stageRef} className="projects__pairs-stage">
      <div
        ref={viewportRef}
        className="projects__pairs-viewport"
        data-cursor-mode="drag"
      >
        <div ref={railRef} className="projects__pairs">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index + 1}
              cinematic
            />
          ))}
        </div>
      </div>
    </div>
  );
}
