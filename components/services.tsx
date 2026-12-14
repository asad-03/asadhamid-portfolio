"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowUpRightIcon } from "@/components/icons";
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
            <span className="section-kicker">{siteContent.servicesIntro.eyebrow}</span>
            <RevealText text={siteContent.servicesIntro.heading} />
          </div>
          <p>
            {siteContent.servicesIntro.intro}
          </p>
        </div>

        <div className="services__list">
          {siteContent.services.map((service) => (
            <Reveal className="service" key={service.number}>
              <span className="service__number">{service.number}</span>
              <div className="service__body">
                <h3>
                  {service.href ? (
                    <Link className="service__link" href={service.href}>
                      {service.title}
                      <ArrowUpRightIcon />
                    </Link>
                  ) : (
                    service.title
                  )}
                </h3>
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
