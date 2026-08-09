"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { siteContent } from "@/lib/content";
import { buildWhatsAppUrl } from "@/lib/utils";
import { ArrowUpRightIcon } from "@/components/icons";
import { Magnetic } from "@/components/motion/magnetic";

const navigation = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Testimonials", href: "#testimonials" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const whatsappUrl = buildWhatsAppUrl(
    siteContent.contact.whatsappPhone,
    siteContent.contact.whatsappMessage,
  );

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    return () => document.body.classList.remove("menu-open");
  }, [open]);

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a className="wordmark" href="#home" aria-label="Asad Hamid home" onClick={() => setOpen(false)}>
          <span className="wordmark__mark">AH</span>
          <span>{siteContent.identity.name}</span>
        </a>

        <nav className="site-nav" aria-label="Primary navigation">
          {navigation.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="site-header__contacts" role="group" aria-label="Contact Asad">
          <a
            className="button button--compact button--dark site-header__contact"
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            data-cursor-mode="message"
          >
            <Magnetic>WhatsApp</Magnetic>
          </a>
          <a
            className="button button--compact button--dark site-header__contact"
            href={`mailto:${siteContent.contact.email}`}
            data-cursor-mode="email"
          >
            <Magnetic>Email</Magnetic>
          </a>
        </div>

        <button
          className={open ? "menu-toggle menu-toggle--open" : "menu-toggle"}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            className="mobile-menu"
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav aria-label="Mobile navigation">
              {navigation.map((item, index) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * index }}
                >
                  <span>0{index + 1}</span>
                  {item.label}
                  <ArrowUpRightIcon />
                </motion.a>
              ))}
            </nav>
            <div className="mobile-menu__contacts">
              <a
                className="button button--brand mobile-menu__cta"
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                data-cursor-mode="message"
              >
                WhatsApp Asad
                <ArrowUpRightIcon />
              </a>
              <a
                className="button button--brand mobile-menu__cta"
                href={`mailto:${siteContent.contact.email}`}
                data-cursor-mode="email"
              >
                Email Asad
                <ArrowUpRightIcon />
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
