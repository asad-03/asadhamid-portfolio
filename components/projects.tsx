"use client";

import { FeaturedProject } from "@/components/projects/featured-project";
import { ProjectCard } from "@/components/projects/project-card";
import { Reveal } from "@/components/reveal";
import { siteContent } from "@/lib/content";

export function Projects() {
  const [opening, ...remaining] = siteContent.projects;
  const paired = remaining.slice(0, 4);
  const closing = remaining[4];

  return (
    <section id="work" className="projects section">
      <div className="container">
        <Reveal className="projects__intro section-heading section-heading--split">
          <div>
            <span className="section-kicker">02 / Selected work</span>
            <h2>Selected projects.<br />Built for real businesses.</h2>
          </div>
          <p>
            A collection of Shopify and WordPress projects developed for brands,
            businesses, and agency partners.
          </p>
        </Reveal>

        <div className="projects__grid">
          <FeaturedProject project={opening} index={0} position="opening" />
          <div className="projects__pairs">
            {paired.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index + 1} />
            ))}
          </div>
          <FeaturedProject project={closing} index={5} position="closing" />
        </div>
      </div>
    </section>
  );
}
