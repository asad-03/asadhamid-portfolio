"use client";

import { useRef } from "react";
import { siteContent } from "@/lib/content";
import { buildWhatsAppUrl } from "@/lib/utils";
import { ArrowUpRightIcon } from "@/components/icons";
import { KineticText } from "@/components/motion/kinetic-text";
import { Magnetic } from "@/components/motion/magnetic";
import { Reveal } from "@/components/reveal";
import { useSectionChoreography } from "@/hooks/use-section-choreography";

const footerPages = [
  { label: "White-label development", href: "/white-label-development" },
  { label: "Shopify development", href: "/shopify-development" },
  { label: "WordPress & WooCommerce", href: "/wordpress-woocommerce-development" },
  { label: "Shopify configurators", href: "/shopify-configurator-development" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Contact() {
  const rootRef = useRef<HTMLElement>(null);
  useSectionChoreography(rootRef, "contact");
  const whatsappUrl = buildWhatsAppUrl(
    siteContent.contact.whatsappPhone,
    siteContent.contact.whatsappMessage,
  );

  return (
    <footer ref={rootRef} className="contact section">
      <div className="container">
        <Reveal className="contact__topline">
          <span className="section-kicker">{siteContent.contactCta.label}</span>
        </Reveal>

        <div className="contact__headline">
          <KineticText
            as="h2"
            text={siteContent.contactCta.heading}
            lines={["Let's build something", "your clients will thank you for."]}
          />
        </div>

        <Reveal className="contact__actions">
          <div className="contact__channels">
            <a
              className="contact__channel"
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              data-cursor-mode="message"
              aria-label={`Contact Asad on WhatsApp at ${siteContent.contact.phoneDisplay}`}
            >
              <Magnetic className="contact__channel-visual">
                <span className="contact__channel-label">{siteContent.contactCta.phoneLabel}</span>
                <span className="contact__channel-value">
                  {siteContent.contact.phoneDisplay}
                </span>
                <span className="contact__channel-action">
                  {siteContent.contactCta.phoneLabel}
                  <ArrowUpRightIcon />
                </span>
              </Magnetic>
            </a>
            <a
              className="contact__channel"
              href={`mailto:${siteContent.contact.email}`}
              data-cursor-mode="email"
              aria-label={`Email Asad at ${siteContent.contact.email}`}
            >
              <Magnetic className="contact__channel-visual">
                <span className="contact__channel-label">{siteContent.contactCta.emailLabel}</span>
                <span className="contact__channel-value">
                  {siteContent.contact.email}
                </span>
                <span className="contact__channel-action">
                  {siteContent.contactCta.emailLabel}
                  <ArrowUpRightIcon />
                </span>
              </Magnetic>
            </a>
          </div>
        </Reveal>

        <div className="contact__footer">
          <div>
            <strong>{siteContent.footer.identity}</strong>
          </div>
          <div
            className="contact__footer-channels"
            data-testid="footer-contact-channels"
          >
            <a
              className="contact__footer-channel"
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              data-cursor-mode="message"
              aria-label={`WhatsApp Asad at ${siteContent.contact.phoneDisplay}`}
            >
              {siteContent.contact.phoneDisplay}
            </a>
            <a
              className="contact__footer-channel"
              href={`mailto:${siteContent.contact.email}`}
              data-cursor-mode="email"
              aria-label={`Asad email address ${siteContent.contact.email}`}
            >
              {siteContent.contact.email}
            </a>
          </div>
          <div className="contact__support">
            <a
              href={siteContent.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <span>{siteContent.footer.location}</span>
            <span>{siteContent.footer.copyright}</span>
          </div>
        </div>
        <nav className="contact__pages" aria-label="Site pages">
          {footerPages.map((page) => (
            <a key={page.href} href={page.href}>
              {page.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
