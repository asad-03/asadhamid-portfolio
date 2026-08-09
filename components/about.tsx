"use client";

import { useRef } from "react";
import { siteContent } from "@/lib/content";
import { Marquee } from "@/components/marquee";
import { MediaFallback } from "@/components/media-fallback";
import { useSectionChoreography } from "@/hooks/use-section-choreography";

export function About() {
  const rootRef = useRef<HTMLElement>(null);
  useSectionChoreography(rootRef, "about");

  return (
    <section ref={rootRef} id="about" className="about section section--brand">
      <span className="about__backdrop-word" aria-hidden="true">
        ABOUT
      </span>

      <div className="container">
        <div className="about__stage">
          <div className="about__intro">
            <span className="section-kicker">About me</span>
            <h2 className="about__headline">{siteContent.about.headline}</h2>
            <p className="about__supporting">{siteContent.about.supporting}</p>
          </div>

          <div className="about__visuals">
            <div className="about__portrait-stage">
              <div className="about__portrait-frame" aria-hidden="true">
                <span className="about__frame-orbit about__frame-orbit--one" />
                <span className="about__frame-orbit about__frame-orbit--two" />
              </div>
              <MediaFallback
                src="/asad-potrait.png"
                fallbackSrc="/placeholders/portrait.svg"
                alt="Portrait of Asad Hamid"
                className="about__portrait"
                sizes="(max-width: 560px) 92vw, (max-width: 920px) 72vw, 42vw"
              />
              <span className="about__media-note">Direct collaboration / No handoffs</span>
            </div>
          </div>

          <p className="about__body">{siteContent.about.body}</p>
        </div>

        <div className="about__stats">
          {siteContent.stats.map((stat) => (
            <div className="about__stat" key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      <Marquee items={siteContent.technologies} className="about__marquee" speed={36} reverse />
    </section>
  );
}
