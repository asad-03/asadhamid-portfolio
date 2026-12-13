"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRightIcon } from "@/components/icons";
import type { Project } from "@/lib/content";

type Filter = "All" | "Shopify" | "WordPress";

const matches = (project: Project, filter: Filter) =>
  filter === "All" ||
  (filter === "Shopify" ? project.platform === "Shopify" : project.platform !== "Shopify");

/** Case study cards with a platform filter. Without JavaScript every card shows. */
export function WorkIndex({
  projects,
  liveSites,
}: {
  projects: readonly Project[];
  liveSites: Record<string, string>;
}) {
  const [filter, setFilter] = useState<Filter>("All");
  const filters: Filter[] = ["All", "Shopify", "WordPress"];

  return (
    <>
      <div className="work-filters" role="group" aria-label="Filter case studies by platform">
        {filters.map((value) => (
          <button
            key={value}
            type="button"
            aria-pressed={filter === value}
            onClick={() => setFilter(value)}
          >
            {value === "WordPress" ? "WordPress & WooCommerce" : value}
          </button>
        ))}
      </div>
      <ul className="work-grid">
        {projects
          .filter((project) => matches(project, filter))
          .map((project) => {
            const caseStudy = project.linkType === "internal" ? project.href : undefined;
            const liveSite = liveSites[project.id];
            return (
              <li className="work-card" key={project.id}>
                <div className="work-card__image">
                  <Image
                    src={project.image}
                    alt={`${project.title} website`}
                    fill
                    sizes="(max-width: 720px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>
                <div className="work-card__body">
                  <span className="work-card__platform">
                    {[...new Set([project.platform, ...project.scope])].join(" · ")}
                  </span>
                  <h2>{caseStudy ? <a href={caseStudy}>{project.title}</a> : project.title}</h2>
                  <p>{project.summary}</p>
                  <div className="work-card__links">
                    {caseStudy ? (
                      <a className="text-link" href={caseStudy}>
                        Read the case study
                        <ArrowUpRightIcon />
                      </a>
                    ) : (
                      <span className="work-card__soon">Case study coming soon</span>
                    )}
                    {liveSite ? (
                      <a
                        className="work-card__external"
                        href={liveSite}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Live site
                        <ArrowUpRightIcon />
                      </a>
                    ) : null}
                  </div>
                </div>
              </li>
            );
          })}
      </ul>
    </>
  );
}
