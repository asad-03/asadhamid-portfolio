import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useReducedMotion } from "motion/react";
import { Testimonials, getSwipeDirection } from "@/components/testimonials";

vi.mock("motion/react", async (importOriginal) => {
  const actual = await importOriginal<typeof import("motion/react")>();
  return { ...actual, useReducedMotion: vi.fn(() => false) };
});

let pausedState = new WeakMap<HTMLMediaElement, boolean>();
let playMock: ReturnType<typeof vi.spyOn>;
let pauseMock: ReturnType<typeof vi.spyOn>;
let scrollIntoViewMock: ReturnType<typeof vi.fn>;

function videos(): HTMLVideoElement[] {
  return screen.getAllByLabelText(/^Client testimonial video \d$/);
}

function currentIndex(container: HTMLElement): number {
  return Array.from(container.querySelectorAll(".testimonial-video-card")).findIndex(
    (card) => card.getAttribute("data-current") === "true",
  );
}

beforeEach(() => {
  vi.mocked(useReducedMotion).mockReturnValue(false);
  pausedState = new WeakMap<HTMLMediaElement, boolean>();
  scrollIntoViewMock = vi.fn();
  Object.defineProperty(HTMLElement.prototype, "scrollIntoView", {
    configurable: true,
    value: scrollIntoViewMock,
  });
  Object.defineProperty(HTMLMediaElement.prototype, "paused", {
    configurable: true,
    get() {
      return pausedState.get(this) ?? true;
    },
  });
  playMock = vi.spyOn(HTMLMediaElement.prototype, "play").mockImplementation(function (this: HTMLMediaElement) {
    pausedState.set(this, false);
    return Promise.resolve();
  });
  pauseMock = vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(function (this: HTMLMediaElement) {
    pausedState.set(this, true);
  });
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("Testimonials", () => {
  it("renders exactly five real video-only cards", () => {
    const { container } = render(<Testimonials />);
    const renderedVideos = videos();

    expect(renderedVideos).toHaveLength(5);
    expect(container.querySelectorAll(".testimonial-video-card")).toHaveLength(5);
    expect(container.querySelectorAll(".testimonial-video-card__control")).toHaveLength(5);
    renderedVideos.forEach((video, index) => {
      expect(video).toHaveAttribute("src", `/testimonials/client-0${index + 1}.mp4`);
      expect(video).toHaveAttribute("preload", "metadata");
      expect(video).toHaveAttribute("playsinline");
      expect(video).not.toHaveAttribute("poster");
      expect(video).not.toHaveAttribute("autoplay");
      expect(video).not.toHaveAttribute("loop");
    });
    expect(container.querySelector("blockquote")).not.toBeInTheDocument();
    expect(container.querySelector(".testimonial-card__fallback")).not.toBeInTheDocument();
    expect(container.querySelector(".testimonial-card__content")).not.toBeInTheDocument();
    expect(container.querySelector(".testimonial-card__duration")).not.toBeInTheDocument();
    expect(container.querySelector(".testimonial-card__index")).not.toBeInTheDocument();
  });

  it("renders always-enabled accessible carousel controls", () => {
    render(<Testimonials />);

    expect(screen.getByRole("button", { name: "Previous testimonial video" })).toBeEnabled();
    expect(screen.getByRole("button", { name: "Next testimonial video" })).toBeEnabled();
  });

  it("uses first-person client-video wording without UGC", () => {
    const { container } = render(<Testimonials />);

    expect(screen.getByText("Client video feedback")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Real clients. In their own words." }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        "Short video feedback from clients I have worked with across Shopify, WordPress, and agency development projects.",
      ),
    ).toBeInTheDocument();
    expect(container).not.toHaveTextContent(/UGC/i);
    expect(videos()).toHaveLength(5);
    expect(screen.getByRole("button", { name: "Previous testimonial video" })).toBeEnabled();
    expect(screen.getByRole("button", { name: "Next testimonial video" })).toBeEnabled();
  });

  it("plays only after a direct click with sound enabled", async () => {
    render(<Testimonials />);
    const firstVideo = videos()[0];

    fireEvent.click(screen.getByRole("button", { name: "Play Client testimonial video 1" }));

    await screen.findByRole("button", { name: "Pause Client testimonial video 1" });
    expect(firstVideo.muted).toBe(false);
    expect(firstVideo.volume).toBe(1);
    expect(playMock).toHaveBeenCalledTimes(1);
  });

  it("pauses the previous video before starting another", async () => {
    render(<Testimonials />);
    fireEvent.click(screen.getByRole("button", { name: "Play Client testimonial video 1" }));
    await screen.findByRole("button", { name: "Pause Client testimonial video 1" });

    fireEvent.click(screen.getByRole("button", { name: "Play Client testimonial video 2" }));

    await screen.findByRole("button", { name: "Pause Client testimonial video 2" });
    expect(pauseMock).toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Play Client testimonial video 1" })).toBeInTheDocument();
  });

  it("clears playback state on native pause and ended events", async () => {
    render(<Testimonials />);
    const firstVideo = videos()[0];
    fireEvent.click(screen.getByRole("button", { name: "Play Client testimonial video 1" }));
    await screen.findByRole("button", { name: "Pause Client testimonial video 1" });

    fireEvent.pause(firstVideo);
    expect(screen.getByRole("button", { name: "Play Client testimonial video 1" })).toBeInTheDocument();

    fireEvent.play(firstVideo);
    expect(screen.getByRole("button", { name: "Pause Client testimonial video 1" })).toBeInTheDocument();
    fireEvent.ended(firstVideo);
    expect(screen.getByRole("button", { name: "Play Client testimonial video 1" })).toBeInTheDocument();
  });

  it("keeps the paused state when playback is rejected", async () => {
    playMock.mockRejectedValueOnce(new Error("blocked"));
    render(<Testimonials />);

    fireEvent.click(screen.getByRole("button", { name: "Play Client testimonial video 1" }));

    await waitFor(() => {
      expect(screen.getByRole("button", { name: "Play Client testimonial video 1" })).toBeInTheDocument();
    });
  });

  it("wraps next and previous navigation without starting playback", () => {
    const { container } = render(<Testimonials />);
    const next = screen.getByRole("button", { name: "Next testimonial video" });
    const previous = screen.getByRole("button", { name: "Previous testimonial video" });

    for (let index = 0; index < 4; index += 1) fireEvent.click(next);
    expect(currentIndex(container)).toBe(4);
    fireEvent.click(next);
    expect(currentIndex(container)).toBe(0);
    fireEvent.click(previous);
    expect(currentIndex(container)).toBe(4);
    expect(playMock).not.toHaveBeenCalled();
    expect(scrollIntoViewMock).toHaveBeenLastCalledWith({
      behavior: "smooth",
      block: "nearest",
      inline: "center",
    });
  });

  it("pauses playback during navigation", async () => {
    render(<Testimonials />);
    fireEvent.click(screen.getByRole("button", { name: "Play Client testimonial video 1" }));
    await screen.findByRole("button", { name: "Pause Client testimonial video 1" });

    fireEvent.click(screen.getByRole("button", { name: "Next testimonial video" }));

    expect(screen.getByRole("button", { name: "Play Client testimonial video 1" })).toBeInTheDocument();
    expect(pauseMock).toHaveBeenCalled();
    expect(playMock).toHaveBeenCalledTimes(1);
  });

  it("supports carousel arrow keys but preserves video keyboard behavior", () => {
    const { container } = render(<Testimonials />);
    const region = screen.getByRole("region", { name: "Testimonial video carousel" });

    fireEvent.keyDown(region, { key: "ArrowRight" });
    expect(currentIndex(container)).toBe(1);
    fireEvent.keyDown(region, { key: "ArrowLeft" });
    expect(currentIndex(container)).toBe(0);
    fireEvent.keyDown(videos()[0], { key: "ArrowRight" });
    expect(currentIndex(container)).toBe(0);
  });

  it("uses immediate scrolling when reduced motion is requested", () => {
    vi.mocked(useReducedMotion).mockReturnValue(true);
    render(<Testimonials />);

    fireEvent.click(screen.getByRole("button", { name: "Next testimonial video" }));

    expect(scrollIntoViewMock).toHaveBeenLastCalledWith({
      behavior: "auto",
      block: "nearest",
      inline: "center",
    });
  });
});

describe("getSwipeDirection", () => {
  it("maps threshold swipe intent and ignores minor movement", () => {
    expect(getSwipeDirection(-60, 0)).toBe(1);
    expect(getSwipeDirection(60, 0)).toBe(-1);
    expect(getSwipeDirection(0, -500)).toBe(1);
    expect(getSwipeDirection(0, 500)).toBe(-1);
    expect(getSwipeDirection(30, 200)).toBe(0);
  });
});
