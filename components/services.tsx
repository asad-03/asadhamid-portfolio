"use client";

import { useRef } from "react";
import { siteContent } from "@/lib/content";
import { RevealText } from "@/components/motion/reveal-text";
import { Reveal } from "@/components/reveal";
import { useSectionChoreography } from "@/hooks/use-section-choreography";

export function Services() {
  const rootRef = useRef<HTMLElement>(null);
  useSectionChoreography(rootRef, "services");

  return (
    <section ref={rootRef} id="services" className="services section section--ink">
      <div className="container">
        <div className="section-heading section-heading--split section-heading--light">
          <div>
            <span className="section-kicker">What I build</span>
            <RevealText text="Platform expertise without platform-shaped thinking." />
          </div>
          <p>
            The right implementation should fit the business, the internal team, and the customer—not merely the theme or plugin that came first.
          </p>
        </div>

        <div className="services__list">
          {siteContent.services.map((service) => (
            <Reveal className="service" key={service.number}>
              <span className="service__number">{service.number}</span>
              <div className="service__body">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <ul>
                  {service.capabilities.map((capability) => (
                    <li key={capability}>{capability}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
