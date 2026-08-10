"use client";

import { useRef } from "react";
import { siteContent } from "@/lib/content";
import { useSectionChoreography } from "@/hooks/use-section-choreography";

export function Process() {
  const rootRef = useRef<HTMLElement>(null);
  useSectionChoreography(rootRef, "process");

  return (
    <section ref={rootRef} className="process section">
      <div className="container">
        <div className="process__intro">
          <span className="section-kicker process__eyebrow">
            {siteContent.processIntro.eyebrow}
          </span>
          <h2 id="process-title" className="process__headline">
            <span className="process__headline-line">
              Plain enough to brief a <span className="process__accent">team.</span>
            </span>
            {" "}
            <span className="process__headline-line">
              Precise enough to <span className="process__accent">build</span> from.
            </span>
          </h2>
        </div>

        <div className="process-stages">
          <ol
            className="process-stages__list"
            aria-label="Development process"
          >
            {siteContent.process.map((step) => (
              <li className="process-stage" key={step.number}>
                <span className="process-stage__number" aria-hidden="true">
                  {step.number}
                </span>
                <div className="process-stage__copy">
                  <h3 className="process-stage__title">{step.title}</h3>
                  <p className="process-stage__description">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
