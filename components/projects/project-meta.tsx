import Link from "next/link";
import { ArrowUpRightIcon } from "@/components/icons";
import { KineticText } from "@/components/motion/kinetic-text";
import { Magnetic } from "@/components/motion/magnetic";
import type { Project } from "@/lib/content";

type ProjectMetaProps = {
  project: Project;
  index: number;
  featured?: boolean;
  kinetic?: boolean;
};

function ProjectLink({ project }: { project: Project }) {
  if (!project.href) {
    return <span className="project-meta__link-status">Project link to be supplied</span>;
  }

  const content = (
    <Magnetic>
      View project
      <ArrowUpRightIcon />
    </Magnetic>
  );
  const className = "project-meta__link";
  const ariaLabel = `View ${project.title} project`;

  if (project.linkType === "internal") {
    return (
      <Link className={className} href={project.href} aria-label={ariaLabel} data-cursor-mode="view">
        {content}
      </Link>
    );
  }

  return (
    <a
      className={className}
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      data-cursor-mode="view"
    >
      {content}
    </a>
  );
}

export function ProjectMeta({
  project,
  index,
  featured = false,
  kinetic = false,
}: ProjectMetaProps) {
  return (
    <div className={featured ? "project-meta project-meta--featured" : "project-meta"}>
      <div className="project-meta__topline">
        <span>{String(index + 1).padStart(2, "0")}</span>
        <span className="project-meta__platform">{project.platform}</span>
        {project.year ? <span>{project.year}</span> : null}
      </div>
      <div className="project-meta__copy">
        {kinetic ? (
          <KineticText as="h3" text={project.title} managed={false} />
        ) : (
          <h3>{project.title}</h3>
        )}
        <p>{project.summary}</p>
      </div>
      <ul className="project-meta__scope" aria-label={`${project.title} services`}>
        {project.scope.map((item) => <li key={item}>{item}</li>)}
      </ul>
      {project.result ? (
        <div className="project-meta__result">
          <span>{project.result.label}</span>
          <strong>{project.result.value}</strong>
        </div>
      ) : null}
      <ProjectLink project={project} />
    </div>
  );
}
