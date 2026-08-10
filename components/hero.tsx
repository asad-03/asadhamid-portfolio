"use client";

import Image from "next/image";
import { useRef } from "react";
import { siteContent } from "@/lib/content";
import { buildWhatsAppUrl } from "@/lib/utils";
import { ArrowDownIcon } from "@/components/icons";
import { MediaFallback } from "@/components/media-fallback";
import { KineticText } from "@/components/motion/kinetic-text";
import { Magnetic } from "@/components/motion/magnetic";
import { useHeroMotion } from "@/hooks/use-hero-motion";

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  useHeroMotion(heroRef);
  const whatsappUrl = buildWhatsAppUrl(
    siteContent.contact.whatsappPhone,
    siteContent.contact.whatsappMessage,
  );

  return (
    <section
      ref={heroRef}
      id="home"
      className="hero"
    >
        <div className="hero__grid container">
          <div className="hero__eyebrow">
            <span className="status-dot" />
            {siteContent.hero.eyebrow}
          </div>

          <div className="hero__headline-wrap">
            <KineticText
              as="h1"
              className="hero__headline"
              text={siteContent.hero.headline.join(" ")}
              lines={siteContent.hero.headline}
              lineMaskClassName="hero__line-mask"
              getLineClassName={(index) =>
                index === 1 ? "hero__line hero__line--accent" : "hero__line"
              }
              managed={false}
            />
          </div>

          <div className="hero__portrait-stage">
            <div className="hero__portrait-halo" />
            <div className="hero__portrait">
              <MediaFallback
                src={siteContent.identity.portrait}
                fallbackSrc="/placeholders/portrait.svg"
                alt="Asad Hamid, Shopify, WordPress, and Webflow developer"
                sizes="(max-width: 767px) 78vw, 42vw"
                preload
              />
            </div>
            <div className="platform-tag platform-tag--shopify">
              <span className="platform-tag__icon">
                <Image src="/icons/brands/shopify.svg" alt="" width={32} height={32} aria-hidden="true" />
              </span>
              Shopify
            </div>
            <div className="platform-tag platform-tag--wordpress">
              <span className="platform-tag__icon">
                <Image src="/icons/brands/wordpress.svg" alt="" width={32} height={32} aria-hidden="true" />
              </span>
              WordPress
            </div>
            <div className="platform-tag platform-tag--webflow">
              <span className="platform-tag__icon">
                <Image src="/icons/brands/webflow.svg" alt="" width={32} height={32} aria-hidden="true" />
              </span>
              Webflow
            </div>
            <div className="hero__orbit hero__orbit--one" />
            <div className="hero__orbit hero__orbit--two" />
          </div>

          <div className="hero__intro">
            <p>{siteContent.hero.intro}</p>
            <div className="hero__actions">
              <div className="hero__contact-pair">
                <a
                  className="button button--brand hero__contact-action"
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor-mode="message"
                >
                  <Magnetic>{siteContent.hero.ctas.whatsapp}</Magnetic>
                </a>
                <a
                  className="button button--brand hero__contact-action"
                  href={`mailto:${siteContent.contact.email}`}
                  data-cursor-mode="email"
                >
                  <Magnetic>{siteContent.hero.ctas.email}</Magnetic>
                </a>
              </div>
              <a className="text-link" href="#work" data-cursor-mode="work">
                <Magnetic>
                  {siteContent.hero.ctas.work}
                  <ArrowDownIcon />
                </Magnetic>
              </a>
            </div>
          </div>

          <div className="hero__meta">
            <span>{siteContent.hero.availability}</span>
          </div>

          <a className="hero__scroll" href="#work" aria-label="Scroll to selected work">
            <span>{siteContent.hero.scrollCue}</span>
            <ArrowDownIcon />
          </a>
        </div>
    </section>
  );
}
