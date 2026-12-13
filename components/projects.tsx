"use client";

import { FeaturedProject } from "@/components/projects/featured-project";
import { ProjectHorizontalRail } from "@/components/projects/project-horizontal-rail";
import { siteContent } from "@/lib/content";
import { ArrowUpRightIcon } from "@/components/icons";

export function Projects() {
  const [opening, ...remaining] = siteContent.projects;
  const paired = remaining.slice(0, 4);
  const closing = remaining[4];

  return (
    <section id="work" className="projects section">
      <div className="container">
        <div className="projects__intro section-heading section-heading--split">
          <div>
            <span className="section-kicker">{siteContent.projectsIntro.eyebrow}</span>
            <h2>{siteContent.projectsIntro.heading}</h2>
          </div>
          <div>
            <p>{siteContent.projectsIntro.intro}</p>
            <a className="text-link read-more" href="/work">
              All Shopify, WordPress and configurator case studies
              <ArrowUpRightIcon />
            </a>
          </div>
        </div>

        <div className="projects__grid">
          <FeaturedProject project={opening} index={0} position="opening" />
          <ProjectHorizontalRail projects={paired} />
          <FeaturedProject project={closing} index={5} position="closing" />
        </div>
      </div>
    </section>
  );
}
