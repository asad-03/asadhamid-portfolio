"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRightIcon } from "@/components/icons";
import { siteContent } from "@/lib/content";
import { buildWhatsAppUrl } from "@/lib/utils";

type Brief = {
  name: string;
  company: string;
  platform: string;
  need: string;
  timeline: string;
};

const platforms = ["Shopify", "WordPress / WooCommerce", "Webflow", "Not sure yet"];
const timelines = ["As soon as possible", "Within a month", "In 1–3 months", "Just exploring"];

export function briefMessage(brief: Brief) {
  return [
    `Hi Asad, I'm ${brief.name || "[name]"}${brief.company ? ` from ${brief.company}` : ""}.`,
    `Platform: ${brief.platform}`,
    `Timeline: ${brief.timeline}`,
    "",
    brief.need || "[what you need]",
  ].join("\n");
}

/**
 * A short brief form. There is no server behind it: sending opens WhatsApp or the
 * visitor's email app with the brief filled in, so nothing is stored on this site.
 */
export function BriefForm() {
  const [brief, setBrief] = useState<Brief>({
    name: "",
    company: "",
    platform: platforms[0],
    need: "",
    timeline: timelines[1],
  });
  const update = (key: keyof Brief) => (event: { target: { value: string } }) =>
    setBrief((current) => ({ ...current, [key]: event.target.value }));

  const send = (channel: "whatsapp" | "email") => (event: FormEvent | React.MouseEvent) => {
    event.preventDefault();
    const message = briefMessage(brief);
    const url =
      channel === "whatsapp"
        ? buildWhatsAppUrl(siteContent.contact.whatsappPhone, message)
        : `mailto:${siteContent.contact.email}?subject=${encodeURIComponent(
            `Project brief${brief.company ? ` from ${brief.company}` : ""}`,
          )}&body=${encodeURIComponent(message)}`;
    window.open(url, channel === "whatsapp" ? "_blank" : "_self", "noopener");
  };

  return (
    <form className="brief-form" onSubmit={send("whatsapp")}>
      <div className="brief-form__row">
        <label>
          <span>Your name</span>
          <input required autoComplete="name" value={brief.name} onChange={update("name")} />
        </label>
        <label>
          <span>Agency or brand</span>
          <input autoComplete="organization" value={brief.company} onChange={update("company")} />
        </label>
      </div>
      <div className="brief-form__row">
        <label>
          <span>Platform</span>
          <select value={brief.platform} onChange={update("platform")}>
            {platforms.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
        <label>
          <span>Timeline</span>
          <select value={brief.timeline} onChange={update("timeline")}>
            {timelines.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
      </div>
      <label>
        <span>What you need</span>
        <textarea
          required
          rows={5}
          placeholder="A few lines on the project, plus a link to the designs or current site if you have one."
          value={brief.need}
          onChange={update("need")}
        />
      </label>
      <div className="page-hero__actions">
        <button className="button button--brand" type="submit">
          Send on WhatsApp
          <ArrowUpRightIcon />
        </button>
        <button className="button button--dark" type="button" onClick={send("email")}>
          Send by email
          <ArrowUpRightIcon />
        </button>
      </div>
      <p className="brief-form__note">
        Sending opens WhatsApp or your email app with this brief filled in. Nothing is stored on
        this site.
      </p>
    </form>
  );
}
