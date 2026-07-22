"use client";

import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform, type Variants } from "motion/react";
import Image from "next/image";
import { useEffect, useState, type PointerEvent } from "react";
import { siteContent } from "@/lib/content";
import { buildWhatsAppUrl } from "@/lib/utils";
import { ArrowDownIcon, WhatsAppIcon } from "@/components/icons";
import { MediaFallback } from "@/components/media-fallback";

const lineVariants: Variants = {
  hidden: { y: "115%", rotate: 2 },
  visible: (index: number) => ({
    y: "0%",
    rotate: 0,
    transition: { duration: 0.95, delay: 0.16 + index * 0.09, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

export function Hero() {
  const reduceMotion = useReducedMotion();
  const [loading, setLoading] = useState(!reduceMotion);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const portraitX = useSpring(useTransform(pointerX, [-1, 1], [-18, 18]), { stiffness: 120, damping: 20 });
  const portraitY = useSpring(useTransform(pointerY, [-1, 1], [-12, 12]), { stiffness: 120, damping: 20 });
  const labelX = useSpring(useTransform(pointerX, [-1, 1], [13, -13]), { stiffness: 100, damping: 18 });
  const labelY = useSpring(useTransform(pointerY, [-1, 1], [8, -8]), { stiffness: 100, damping: 18 });
  const whatsappUrl = buildWhatsAppUrl(
    siteContent.contact.whatsappPhone,
    siteContent.contact.whatsappMessage,
  );

  useEffect(() => {
    if (reduceMotion) return;
    const timer = window.setTimeout(() => setLoading(false), 900);
    return () => window.clearTimeout(timer);
  }, [reduceMotion]);

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    if (reduceMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set(((event.clientX - rect.left) / rect.width) * 2 - 1);
    pointerY.set(((event.clientY - rect.top) / rect.height) * 2 - 1);
  }

  function resetPointer() {
    pointerX.set(0);
    pointerY.set(0);
  }

  return (
    <>
      <AnimatePresence>
        {loading ? (
          <motion.div
            className="intro-loader"
            initial={{ opacity: 1 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
          >
            <motion.span
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.4 }}
            >
              Ahmad Anwer
            </motion.span>
            <motion.div
              className="intro-loader__bar"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.72, ease: [0.65, 0, 0.35, 1] }}
            />
          </motion.div>
        ) : null}
      </AnimatePresence>

      <section
        id="home"
        className="hero"
        onPointerMove={handlePointerMove}
        onPointerLeave={resetPointer}
      >
        <div className="hero__grid container">
          <div className="hero__eyebrow">
            <motion.span
              className="status-dot"
              animate={reduceMotion ? undefined : { scale: [1, 1.35, 1] }}
              transition={{ duration: 2.2, repeat: Infinity }}
            />
            {siteContent.identity.role}
          </div>

          <div className="hero__headline-wrap">
            <h1 className="hero__headline" aria-label={siteContent.identity.headline.join(" ")}>
              {siteContent.identity.headline.map((line, index) => (
                <span className="hero__line-mask" key={line}>
                  <motion.span
                    className={index === 1 ? "hero__line hero__line--accent" : "hero__line"}
                    custom={index}
                    initial={reduceMotion ? false : "hidden"}
                    animate="visible"
                    variants={lineVariants}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>
          </div>

          <motion.div
            className="hero__portrait-stage"
            initial={reduceMotion ? false : { clipPath: "inset(100% 0 0 0)", scale: 1.08 }}
            animate={{ clipPath: "inset(0% 0 0 0)", scale: 1 }}
            transition={{ duration: 1.2, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="hero__portrait-halo" />
            <motion.div className="hero__portrait" style={reduceMotion ? undefined : { x: portraitX, y: portraitY }}>
              <MediaFallback
                src={siteContent.identity.portrait}
                fallbackSrc="/placeholders/portrait.svg"
                alt="Ahmad Anwer, Shopify and WordPress developer"
                sizes="(max-width: 767px) 78vw, 42vw"
                priority
              />
            </motion.div>
            <motion.div className="platform-tag platform-tag--shopify" style={reduceMotion ? undefined : { x: labelX, y: labelY }}>
              <span className="platform-tag__icon">
                <Image src="/icons/brands/shopify.svg" alt="" width={32} height={32} aria-hidden="true" />
              </span>
              Shopify
            </motion.div>
            <motion.div className="platform-tag platform-tag--wordpress" style={reduceMotion ? undefined : { x: portraitX, y: labelY }}>
              <span className="platform-tag__icon">
                <Image src="/icons/brands/wordpress.svg" alt="" width={32} height={32} aria-hidden="true" />
              </span>
              WordPress
            </motion.div>
            <div className="hero__orbit hero__orbit--one" />
            <div className="hero__orbit hero__orbit--two" />
          </motion.div>

          <motion.div
            className="hero__intro"
            initial={reduceMotion ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.72, duration: 0.7 }}
          >
            <p>{siteContent.identity.intro}</p>
            <div className="hero__actions">
              <a
                className="button button--blue"
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                data-cursor-label="Start a chat"
              >
                <WhatsAppIcon />
                Message on WhatsApp
              </a>
              <a className="text-link" href="#work">
                View selected work
                <ArrowDownIcon />
              </a>
            </div>
          </motion.div>

          <motion.div
            className="hero__meta"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <span>{siteContent.identity.availability}</span>
            <span>For brands, businesses & agencies</span>
          </motion.div>

          <a className="hero__scroll" href="#work" aria-label="Scroll to selected work">
            <span>Scroll</span>
            <ArrowDownIcon />
          </a>
        </div>
      </section>
    </>
  );
}
