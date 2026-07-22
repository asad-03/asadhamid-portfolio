import type { Project } from "@/lib/content";
import { ProjectMedia } from "@/components/projects/project-media";
import { ProjectMeta } from "@/components/projects/project-meta";

export function FeaturedProject({
  project,
  index,
  position,
}: {
  project: Project;
  index: number;
  position: "opening" | "closing";
}) {
  return (
    <article className={`featured-project featured-project--${position}`}>
      <ProjectMedia project={project} featured />
      <ProjectMeta project={project} index={index} featured />
    </article>
  );
}
