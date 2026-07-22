import { siteContent } from "@/lib/content";
import { buildWhatsAppUrl } from "@/lib/utils";
import { ArrowUpRightIcon, WhatsAppIcon } from "@/components/icons";
import { Reveal } from "@/components/reveal";

export function Contact() {
  const whatsappUrl = buildWhatsAppUrl(
    siteContent.contact.whatsappPhone,
    siteContent.contact.whatsappMessage,
  );

  return (
    <footer className="contact section">
      <div className="container">
        <Reveal className="contact__topline">
          <span className="section-kicker">Have something in mind?</span>
          <span>{siteContent.identity.availability}</span>
        </Reveal>

        <Reveal className="contact__headline" delay={0.06}>
          <h2>Let’s build a site<br />your business can grow into.</h2>
        </Reveal>

        <Reveal className="contact__actions" delay={0.12}>
          <a
            className="contact__whatsapp"
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            data-cursor-label="Open WhatsApp"
          >
            <span className="contact__whatsapp-icon">
              <WhatsAppIcon />
            </span>
            <span className="contact__whatsapp-text">
              Message Ahmad on WhatsApp
            </span>
            <span className="contact__whatsapp-arrow">
              <ArrowUpRightIcon />
            </span>
          </a>
        </Reveal>

        <div className="contact__footer">
          <div>
            <strong>{siteContent.identity.name}</strong>
            <span>{siteContent.identity.role}</span>
          </div>
          <div className="contact__links">
            <a href={`mailto:${siteContent.contact.email}`}>{siteContent.contact.email}</a>
            <a
              href={siteContent.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </div>
          <div className="contact__meta">
            <span>{siteContent.identity.location}</span>
            <span>© {new Date().getFullYear()}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
