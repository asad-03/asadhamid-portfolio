"use client";

import { motion, useReducedMotion } from "motion/react";
import { MediaFallback } from "@/components/media-fallback";
import type { Project } from "@/lib/content";

export function ProjectMedia({ project, featured = false }: { project: Project; featured?: boolean }) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="project-media" style={{ backgroundColor: project.accent }}>
      <motion.div
        className="project-media__browser"
        initial={reduceMotion ? false : { opacity: 0, scale: 1.03 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.68, ease: [0.16, 1, 0.3, 1] }}
      >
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
      </motion.div>
    </div>
  );
}
