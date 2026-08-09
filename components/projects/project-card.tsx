import type { Project } from "@/lib/content";
import { ProjectMedia } from "@/components/projects/project-media";
import { ProjectMeta } from "@/components/projects/project-meta";

export function ProjectCard({
  project,
  index,
  cinematic = false,
}: {
  project: Project;
  index: number;
  cinematic?: boolean;
}) {
  return (
    <article className="project-card">
      <ProjectMedia project={project} cinematic={cinematic} />
      <ProjectMeta project={project} index={index} />
    </article>
  );
}
