"use client";

import { useRef } from "react";
import { useAgencyMotion } from "@/hooks/use-agency-motion";
import { siteContent } from "@/lib/content";
import { ArrowUpRightIcon } from "@/components/icons";

export function Agencies() {
  const rootRef = useRef<HTMLElement>(null);
  useAgencyMotion(rootRef);

  return (
    <section
      ref={rootRef}
      className="agencies agencies--brand section"
      aria-labelledby="agencies-title"
    >
      <span className="agencies__backdrop-word" aria-hidden="true">
        AGENCY PARTNER
      </span>
      <div className="agencies__atmosphere" aria-hidden="true" />

      <div className="container">
        <div className="agencies__intro">
          <span className="section-kicker agencies__eyebrow">
            {siteContent.agencies.eyebrow}
          </span>
          <div className="agencies__intro-grid">
            <h2 id="agencies-title" className="agencies__heading">
              {siteContent.agencies.heading}
            </h2>
            <p className="agencies__intro-copy">{siteContent.agencies.intro}</p>
          </div>
        </div>

        <ol className="agencies__pillars" aria-label="Agency partnership principles">
          {siteContent.agencies.pillars.map((pillar) => (
            <li className="agencies__pillar" key={pillar.number}>
              <article>
                <span className="agencies__pillar-number" aria-hidden="true">
                  {pillar.number}
                </span>
                <div className="agencies__pillar-copy">
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                </div>
              </article>
            </li>
          ))}
        </ol>
        <a className="text-link text-link--light read-more" href="/white-label-development">
          How white-label development works with me
          <ArrowUpRightIcon />
        </a>
      </div>
    </section>
  );
}
