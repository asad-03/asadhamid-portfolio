import type { ComponentProps, ReactNode } from "react";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { SwiperProps } from "swiper/react";
import { TestimonialCarousel, Testimonials } from "@/components/testimonials";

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
    return <div className={className} data-cursor-mode={props["data-cursor-mode"]} data-testid="testimonial-swiper">{children}</div>;
  },
  SwiperSlide: ({ children, ...props }: ComponentProps<"div">) => <div {...props}>{children}</div>,
}));

vi.mock("swiper/modules", () => ({
  A11y: { name: "A11y" },
  Keyboard: { name: "Keyboard" },
  Navigation: { name: "Navigation" },
  Pagination: { name: "Pagination" },
}));

vi.mock("@/components/motion/motion-provider", () => ({
  useMotionContext: () => ({ ready: false, reducedMotion: false, coarsePointer: false, hoverCapable: true }),
}));
vi.mock("@/components/motion/reveal-text", () => ({ RevealText: ({ text }: { text: string }) => <h2>{text}</h2> }));
vi.mock("@/hooks/use-testimonial-motion", () => ({ useTestimonialMotion: vi.fn() }));

const verifiedFixture = [
  { id: "verified-01", quote: "A verified review supplied by its client.", client: "Verified Client" },
];

beforeEach(() => { mocks.swiperProps = null; });
afterEach(cleanup);

describe("Testimonials", () => {
  it("renders the five approved text reviews through the production carousel", () => {
    const { container } = render(<Testimonials />);

    expect(screen.getByText("CLIENT & PARTNER FEEDBACK")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Clients and agency partners. In their words." })).toBeInTheDocument();
    expect(container.querySelector(".testimonials__carousel")).toBeInTheDocument();
    expect(container.querySelectorAll(".testimonial-review-card")).toHaveLength(5);
    expect(container.querySelectorAll("blockquote")).toHaveLength(5);
    expect(screen.getByText(/Ethan Miller/)).toBeInTheDocument();
    expect(screen.getByText(/Olivia Carter/)).toBeInTheDocument();
    expect(screen.getByText(/Daniel Brooks/)).toBeInTheDocument();
    expect(screen.getByText(/Sophia Bennett/)).toBeInTheDocument();
    expect(screen.getByText(/Michael Reynolds/)).toBeInTheDocument();
    expect(container.querySelector("video")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Previous review" })).toBeVisible();
    expect(screen.getByRole("button", { name: "Next review" })).toBeVisible();
    expect(screen.getByRole("group", { name: "Choose a review" })).toBeInTheDocument();
  });

  it("retains the manual 3/2/1 Swiper architecture for future verified reviews", () => {
    render(<TestimonialCarousel testimonials={verifiedFixture} />);

    expect(screen.getByRole("region", { name: "Client reviews carousel" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Previous review" })).toBeEnabled();
    expect(screen.getByRole("button", { name: "Next review" })).toBeEnabled();
    expect(mocks.swiperProps).toMatchObject({
      slidesPerView: 1,
      autoplay: false,
      breakpoints: {
        768: { slidesPerView: 2, spaceBetween: 24 },
        1101: { slidesPerView: 3, spaceBetween: 28 },
      },
      allowTouchMove: true,
      keyboard: { enabled: true, onlyInViewport: true },
      navigation: expect.objectContaining({
        nextEl: ".testimonials__nav--next",
        prevEl: ".testimonials__nav--previous",
      }),
      pagination: expect.objectContaining({ clickable: true }),
    });
    expect(screen.getByTestId("testimonial-swiper")).toHaveAttribute("data-cursor-mode", "drag");
  });
});
