import type { Project } from "@/lib/content";
import { ProjectMedia } from "@/components/projects/project-media";
import { ProjectMeta } from "@/components/projects/project-meta";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className="project-card">
      <ProjectMedia project={project} />
      <ProjectMeta project={project} index={index} />
    </article>
  );
}
