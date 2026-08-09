import type { ComponentProps, ReactNode } from "react";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { SwiperProps } from "swiper/react";
import { Testimonials } from "@/components/testimonials";

const mocks = vi.hoisted(() => ({
  swiperProps: null as SwiperProps | null,
}));

type TestSwiperProps = SwiperProps & {
  children?: ReactNode;
  "data-cursor-mode"?: string;
};

vi.mock("swiper/react", () => ({
  Swiper: ({ children, className, ...props }: TestSwiperProps) => {
    mocks.swiperProps = props;
    return (
      <div
        className={className}
        data-cursor-mode={props["data-cursor-mode"]}
        data-testid="testimonial-swiper"
      >
        {children}
      </div>
    );
  },
  SwiperSlide: ({ children, ...props }: ComponentProps<"div">) => (
    <div {...props}>{children}</div>
  ),
}));

vi.mock("swiper/modules", () => ({
  A11y: { name: "A11y" },
  Keyboard: { name: "Keyboard" },
  Navigation: { name: "Navigation" },
  Pagination: { name: "Pagination" },
}));

vi.mock("@/components/motion/motion-provider", () => ({
  useMotionContext: () => ({
    ready: false,
    reducedMotion: false,
    coarsePointer: false,
    hoverCapable: true,
  }),
}));

vi.mock("@/components/motion/reveal-text", () => ({
  RevealText: ({ text }: { text: string }) => <h2>{text}</h2>,
}));

vi.mock("@/hooks/use-testimonial-motion", () => ({
  useTestimonialMotion: vi.fn(),
}));

beforeEach(() => {
  mocks.swiperProps = null;
});

afterEach(cleanup);

describe("Testimonials", () => {
  it("renders five distinct draft text reviews without testimonial media or playback controls", () => {
    const { container } = render(<Testimonials />);
    const cards = Array.from(
      container.querySelectorAll<HTMLElement>(".testimonial-review-card"),
    );

    expect(cards).toHaveLength(5);
    expect(container.querySelectorAll("blockquote")).toHaveLength(5);
    expect(container.querySelectorAll(".testimonial-review-card__client")).toHaveLength(5);
    expect(new Set(cards.map((card) => card.querySelector("blockquote")?.textContent))).toHaveLength(5);
    expect(
      Array.from(
        container.querySelectorAll<HTMLElement>(".testimonial-review-card__client"),
        (client) => client.textContent?.replace(/^—\s*/, ""),
      ),
    ).toEqual([
      "Ethan Miller",
      "Olivia Carter",
      "Daniel Brooks",
      "Sophia Bennett",
      "Michael Reynolds",
    ]);
    expect(container.querySelector("video")).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /play|pause/i })).not.toBeInTheDocument();
  });

  it("exposes a labeled carousel with semantic arrow controls and pagination", () => {
    render(<Testimonials />);

    expect(screen.getByRole("region", { name: "Client reviews carousel" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Previous review" })).toBeEnabled();
    expect(screen.getByRole("button", { name: "Next review" })).toBeEnabled();
    expect(screen.getByRole("group", { name: "Choose a review" })).toBeInTheDocument();
  });

  it("configures exact 3/2/1 slides without autoplay or partial-card widths", () => {
    render(<Testimonials />);

    expect(mocks.swiperProps).toMatchObject({
      slidesPerView: 1,
      spaceBetween: 16,
      autoplay: false,
      breakpoints: {
        768: { slidesPerView: 2, spaceBetween: 24 },
        1101: { slidesPerView: 3, spaceBetween: 28 },
      },
    });
  });

  it("enables arrows, clickable pagination, keyboard input, and drag/swipe", () => {
    render(<Testimonials />);

    expect(mocks.swiperProps).toMatchObject({
      allowTouchMove: true,
      simulateTouch: true,
      grabCursor: false,
      keyboard: { enabled: true, onlyInViewport: true },
      navigation: expect.objectContaining({
        nextEl: ".testimonials__nav--next",
        prevEl: ".testimonials__nav--previous",
      }),
      pagination: expect.objectContaining({
        bulletElement: "button",
        clickable: true,
        el: ".testimonials__pagination",
      }),
    });
  });

  it("retains the custom Drag cursor state only on the Swiper interaction surface", () => {
    const { container } = render(<Testimonials />);

    expect(screen.getByTestId("testimonial-swiper")).toHaveAttribute(
      "data-cursor-mode",
      "drag",
    );
    expect(container.querySelector('[data-cursor-mode="play"]')).not.toBeInTheDocument();
    expect(container.querySelector('[data-cursor-mode="pause"]')).not.toBeInTheDocument();
  });
});
