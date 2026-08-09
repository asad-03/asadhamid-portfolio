"use client";

import { useRef } from "react";
import { A11y, Keyboard, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { ArrowDownIcon } from "@/components/icons";
import { useMotionContext } from "@/components/motion/motion-provider";
import { RevealText } from "@/components/motion/reveal-text";
import { useTestimonialMotion } from "@/hooks/use-testimonial-motion";
import { siteContent } from "@/lib/content";

export function Testimonials() {
  const { reducedMotion } = useMotionContext();
  const rootRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);

  useTestimonialMotion({ rootRef, cardRefs });

  return (
    <section ref={rootRef} id="testimonials" className="testimonials section">
      <div className="container">
        <div className="section-heading section-heading--split">
          <div>
            <span className="section-kicker">Client reviews</span>
            <RevealText
              text="Client feedback. In their own words."
              lines={["Client feedback.", "In their own words."]}
            />
          </div>
          <p>
            Verified review copy and client names will be added here when they
            are ready.
          </p>
        </div>
      </div>

      <div
        className="testimonials__carousel"
        role="region"
        aria-label="Client reviews carousel"
      >
        <div className="testimonials__control-bar">
          <div
            className="testimonials__pagination"
            role="group"
            aria-label="Choose a review"
          />
          <div className="testimonials__controls">
            <button
              type="button"
              className="testimonials__nav testimonials__nav--previous"
              aria-label="Previous review"
            >
              <ArrowDownIcon />
            </button>
            <button
              type="button"
              className="testimonials__nav testimonials__nav--next"
              aria-label="Next review"
            >
              <ArrowDownIcon />
            </button>
          </div>
        </div>

        <Swiper
          className="testimonials__swiper"
          data-cursor-mode="drag"
          modules={[A11y, Keyboard, Navigation, Pagination]}
          slidesPerView={1}
          slidesPerGroup={1}
          spaceBetween={16}
          breakpoints={{
            768: { slidesPerView: 2, spaceBetween: 24 },
            1101: { slidesPerView: 3, spaceBetween: 28 },
          }}
          speed={reducedMotion ? 0 : 520}
          autoplay={false}
          loop={false}
          centeredSlides={false}
          allowTouchMove={true}
          simulateTouch={true}
          grabCursor={false}
          keyboard={{ enabled: true, onlyInViewport: true }}
          navigation={{
            prevEl: ".testimonials__nav--previous",
            nextEl: ".testimonials__nav--next",
          }}
          pagination={{
            el: ".testimonials__pagination",
            bulletElement: "button",
            clickable: true,
          }}
          a11y={{
            enabled: true,
            prevSlideMessage: "Previous review",
            nextSlideMessage: "Next review",
            paginationBulletMessage: "Go to review {{index}}",
          }}
          watchOverflow={true}
        >
          {siteContent.testimonials.map((testimonial, index) => (
            <SwiperSlide key={testimonial.id}>
              <article
                ref={(node) => {
                  cardRefs.current[index] = node;
                }}
                className="testimonial-review-card"
              >
                <blockquote>{testimonial.quote}</blockquote>
                <p className="testimonial-review-card__client">
                  — {testimonial.client}
                </p>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
