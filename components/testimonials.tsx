"use client";

import { motion, type PanInfo, useReducedMotion } from "motion/react";
import { useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { ArrowDownIcon, PauseIcon, PlayIcon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { siteContent } from "@/lib/content";

const SWIPE_OFFSET_THRESHOLD = 60;
const SWIPE_VELOCITY_THRESHOLD = 500;

type NavigationDirection = -1 | 1;

export function getSwipeDirection(offsetX: number, velocityX: number): NavigationDirection | 0 {
  if (offsetX <= -SWIPE_OFFSET_THRESHOLD || velocityX <= -SWIPE_VELOCITY_THRESHOLD) {
    return 1;
  }

  if (offsetX >= SWIPE_OFFSET_THRESHOLD || velocityX >= SWIPE_VELOCITY_THRESHOLD) {
    return -1;
  }

  return 0;
}

export function Testimonials() {
  const reduceMotion = useReducedMotion();
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [playingId, setPlayingId] = useState<string | null>(null);

  function pauseVideos(exceptId?: string) {
    for (const [id, video] of Object.entries(videoRefs.current)) {
      if (id !== exceptId) video?.pause();
    }
  }

  async function toggleVideo(id: string) {
    const selected = videoRefs.current[id];
    if (!selected) return;

    if (playingId === id) {
      selected.pause();
      setPlayingId(null);
      return;
    }

    pauseVideos(id);
    setPlayingId(null);
    selected.muted = false;
    selected.volume = 1;

    try {
      await selected.play();
      setPlayingId(id);
    } catch {
      setPlayingId(null);
    }
  }

  function navigate(direction: NavigationDirection) {
    pauseVideos();
    setPlayingId(null);
    setActiveIndex((currentIndex) => {
      const targetIndex =
        (currentIndex + direction + siteContent.testimonials.length) %
        siteContent.testimonials.length;

      cardRefs.current[targetIndex]?.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "nearest",
        inline: "center",
      });

      return targetIndex;
    });
  }

  function handleKeyDown(event: ReactKeyboardEvent<HTMLElement>) {
    const target = event.target as HTMLElement;
    if (target.closest("video") || target.matches("input, textarea, select")) return;

    if (event.key === "ArrowRight") {
      event.preventDefault();
      navigate(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      navigate(-1);
    }
  }

  function handlePanEnd(
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) {
    const direction = getSwipeDirection(info.offset.x, info.velocity.x);
    if (direction !== 0) navigate(direction);
  }

  return (
    <section id="testimonials" className="testimonials section">
      <div className="container">
        <Reveal className="section-heading section-heading--split">
          <div>
            <span className="section-kicker">Client video feedback</span>
            <h2>Real clients.<br />In their own words.</h2>
          </div>
          <p>
            Short video feedback from clients I have worked with across Shopify, WordPress, and agency development projects.
          </p>
        </Reveal>
      </div>

      <div
        className="testimonials__carousel"
        role="region"
        aria-label="Testimonial video carousel"
        onKeyDown={handleKeyDown}
      >
        <div className="testimonials__viewport">
          <motion.div className="testimonials__rail" onPanEnd={handlePanEnd}>
            {siteContent.testimonials.map((testimonial, index) => {
              const isPlaying = playingId === testimonial.id;

              return (
                <motion.article
                  ref={(node) => {
                    cardRefs.current[index] = node;
                  }}
                  className={
                    isPlaying
                      ? "testimonial-video-card testimonial-video-card--playing"
                      : "testimonial-video-card"
                  }
                  data-current={index === activeIndex ? "true" : undefined}
                  key={testimonial.id}
                  animate={reduceMotion ? undefined : { scale: isPlaying ? 1 : 0.98 }}
                  transition={{ duration: 0.3 }}
                >
                  <video
                    ref={(node) => {
                      videoRefs.current[testimonial.id] = node;
                    }}
                    src={testimonial.video}
                    aria-label={testimonial.label}
                    preload="metadata"
                    playsInline
                    onPlay={() => {
                      pauseVideos(testimonial.id);
                      setPlayingId(testimonial.id);
                    }}
                    onPause={() => {
                      setPlayingId((current) => current === testimonial.id ? null : current);
                    }}
                    onEnded={() => {
                      setPlayingId((current) => current === testimonial.id ? null : current);
                    }}
                  />
                  <button
                    type="button"
                    className="testimonial-video-card__control"
                    onClick={() => void toggleVideo(testimonial.id)}
                    aria-label={`${isPlaying ? "Pause" : "Play"} ${testimonial.label}`}
                  >
                    {isPlaying ? <PauseIcon /> : <PlayIcon />}
                  </button>
                </motion.article>
              );
            })}
          </motion.div>
        </div>

        <div className="testimonials__controls">
          <button
            type="button"
            className="testimonials__nav testimonials__nav--previous"
            aria-label="Previous testimonial video"
            onClick={() => navigate(-1)}
          >
            <ArrowDownIcon />
          </button>
          <button
            type="button"
            className="testimonials__nav testimonials__nav--next"
            aria-label="Next testimonial video"
            onClick={() => navigate(1)}
          >
            <ArrowDownIcon />
          </button>
        </div>
      </div>
    </section>
  );
}
