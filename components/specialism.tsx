"use client";

import { useRef } from "react";
import Image from "next/image";
import { RevealText } from "@/components/motion/reveal-text";
import { useSectionChoreography } from "@/hooks/use-section-choreography";
import { siteContent } from "@/lib/content";
import { ArrowUpRightIcon } from "@/components/icons";

export function Specialism() {
  const rootRef = useRef<HTMLElement>(null);
  useSectionChoreography(rootRef, "specialism");

  return (
    <section ref={rootRef} className="specialism section">
      <div className="container">
        <div className="section-heading specialism__intro">
          <div>
            <span className="section-kicker specialism__eyebrow">{siteContent.specialism.eyebrow}</span>
            <RevealText text={siteContent.specialism.heading} />
          </div>
          <div className="specialism__copy">
            {siteContent.specialism.intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </div>
        <dl className="specialism__list">
          {siteContent.specialism.items.map((item) => (
            <div className={item.image ? "specialism__row specialism__row--with-image" : "specialism__row"} key={item.name}>
              {item.image ? <Image className="specialism__image" src={item.image} alt="" width={96} height={96} /> : null}
              <dt>{item.name}</dt>
              <dd>{item.description}</dd>
            </div>
          ))}
        </dl>
        <p className="specialism__footnote">{siteContent.specialism.footnote}</p>
        <a className="text-link read-more" href="/shopify-configurator-development">
          Custom Shopify configurators and pricing calculators
          <ArrowUpRightIcon />
        </a>
      </div>
    </section>
  );
}
