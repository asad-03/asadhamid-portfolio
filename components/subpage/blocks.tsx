import type { ReactNode } from "react";
import { ArrowUpRightIcon } from "@/components/icons";
import { siteContent } from "@/lib/content";
import { buildWhatsAppUrl } from "@/lib/utils";

/** A numbered content section: heading on the left, body on the right. */
export function PageSection({
  number,
  title,
  children,
  tone = "paper",
  id,
}: {
  number: string;
  title: string;
  children: ReactNode;
  tone?: "paper" | "deep" | "ink";
  id?: string;
}) {
  return (
    <section id={id} className={`page-section page-section--${tone}`}>
      <div className="container page-section__grid">
        <div className="page-section__head">
          <span className="page-section__number" aria-hidden="true">
            {number}
          </span>
          <h2>{title}</h2>
        </div>
        <div className="page-section__body">{children}</div>
      </div>
    </section>
  );
}

export function CardGrid({
  items,
}: {
  items: readonly { title: string; body: ReactNode; href?: string; meta?: string }[];
}) {
  return (
    <ul className="card-grid">
      {items.map((item) => (
        <li className="info-card" key={item.title}>
          {item.meta ? <span className="info-card__meta">{item.meta}</span> : null}
          <h3>
            {item.href ? (
              <a href={item.href}>
                {item.title}
                <ArrowUpRightIcon />
              </a>
            ) : (
              item.title
            )}
          </h3>
          <div className="info-card__body">{item.body}</div>
        </li>
      ))}
    </ul>
  );
}

export function StepList({ steps }: { steps: readonly { title: string; body: string }[] }) {
  return (
    <ol className="step-list">
      {steps.map((step, index) => (
        <li key={step.title}>
          <span className="step-list__number" aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
          </span>
          <div>
            <h3>{step.title}</h3>
            <p>{step.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function Faq({ items }: { items: readonly { question: string; answer: string }[] }) {
  return (
    <div className="faq">
      {items.map((item) => (
        <details key={item.question}>
          <summary>{item.question}</summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </div>
  );
}

export function ContactButtons({ message }: { message?: string }) {
  const whatsappUrl = buildWhatsAppUrl(
    siteContent.contact.whatsappPhone,
    message ?? siteContent.contact.whatsappMessage,
  );
  return (
    <>
      <a
        className="button button--brand"
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        data-cursor-mode="message"
      >
        Send a brief on WhatsApp
        <ArrowUpRightIcon />
      </a>
      <a className="button button--dark" href={`mailto:${siteContent.contact.email}`} data-cursor-mode="email">
        Email Asad
        <ArrowUpRightIcon />
      </a>
    </>
  );
}
