"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { siteContent, type NavLink } from "@/lib/content";
import { buildWhatsAppUrl } from "@/lib/utils";
import { ArrowUpRightIcon } from "@/components/icons";
import { Magnetic } from "@/components/motion/magnetic";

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
        <Link className="wordmark" href="/" aria-label="Asad Hamid home" onClick={() => setOpen(false)}>
          <span className="wordmark__mark">AH</span>
          <span>{siteContent.identity.name}</span>
        </Link>

        <nav className="site-nav" aria-label="Primary navigation">
          {siteContent.navigation.map((item) =>
            "children" in item ? (
              <NavGroup key={item.label} label={item.label} links={item.children} />
            ) : (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ),
          )}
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
              {siteContent.navigation.map((item, index) =>
                "children" in item ? (
                  <motion.div
                    key={item.label}
                    className="mobile-menu__group"
                    initial={{ opacity: 0, x: -18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 * index }}
                  >
                    <p className="mobile-menu__group-label">
                      <span>0{index + 1}</span>
                      {item.label}
                    </p>
                    {item.children.map((link) => (
                      <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
                        {link.label}
                        <ArrowUpRightIcon />
                      </a>
                    ))}
                  </motion.div>
                ) : (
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
                ),
              )}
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

/** A nav item that opens a small menu of links on hover, click or keyboard. */
function NavGroup({ label, links }: { label: string; links: readonly NavLink[] }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const close = (event: MouseEvent | KeyboardEvent) => {
      if (event instanceof KeyboardEvent ? event.key === "Escape" : !rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  return (
    <div
      ref={rootRef}
      className={open ? "nav-group nav-group--open" : "nav-group"}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <button
        type="button"
        className="nav-group__toggle"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
      >
        {label}
        <svg viewBox="0 0 12 12" aria-hidden="true">
          <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      </button>
      <div id={menuId} className="nav-group__menu" hidden={!open}>
        {links.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </div>
    </div>
  );
}
