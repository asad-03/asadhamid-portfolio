import { existsSync, readFileSync } from "node:fs";
import { act, cleanup, render, waitFor } from "@testing-library/react";
import { hydrateRoot, type Root } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const pageLoaderPath = "components/motion/page-loader.tsx";
const pageLoaderModule = "../components/motion/page-loader";

const mocks = vi.hoisted(() => {
  let capabilities = {
    ready: true,
    reducedMotion: false,
    coarsePointer: false,
    hoverCapable: true,
    enableLenis: true,
    enableCustomCursor: true,
    enablePointerParallax: true,
  };
  let complete: (() => void) | undefined;
  const timeline = {
    fromTo: vi.fn(),
    to: vi.fn(),
  };
  timeline.fromTo.mockReturnValue(timeline);
  timeline.to.mockReturnValue(timeline);
  const contextResult = { revert: vi.fn() };
  const gsap = {
    context: vi.fn((callback: () => void) => {
      callback();
      return contextResult;
    }),
    timeline: vi.fn((options: { onComplete?: () => void }) => {
      complete = options.onComplete;
      return timeline;
    }),
  };
  const loadGsap = vi.fn(async () => ({ gsap, ScrollTrigger: {} }));

  return {
    get capabilities() {
      return capabilities;
    },
    setCapabilities(next: typeof capabilities) {
      capabilities = next;
    },
    get complete() {
      return complete;
    },
    setComplete(next: (() => void) | undefined) {
      complete = next;
    },
    timeline,
    contextResult,
    gsap,
    loadGsap,
  };
});

vi.mock("@/components/motion/motion-provider", () => ({
  useMotionContext: () => mocks.capabilities,
}));
vi.mock("@/lib/animation/gsap", () => ({ loadGsap: mocks.loadGsap }));

beforeEach(() => {
  sessionStorage.clear();
  document.documentElement.removeAttribute("data-hero-ready");
  document.documentElement.classList.remove("page-loader-active");
  document.body.classList.remove("page-loader-active");
  mocks.setCapabilities({
    ready: true,
    reducedMotion: false,
    coarsePointer: false,
    hoverCapable: true,
    enableLenis: true,
    enableCustomCursor: true,
    enablePointerParallax: true,
  });
  vi.clearAllMocks();
  mocks.setComplete(undefined);
  mocks.gsap.context.mockImplementation((callback: () => void) => {
    callback();
    return mocks.contextResult;
  });
  mocks.gsap.timeline.mockImplementation((options: { onComplete?: () => void }) => {
    mocks.timeline.fromTo.mockReturnValue(mocks.timeline);
    mocks.timeline.to.mockReturnValue(mocks.timeline);
    mocks.setComplete(options.onComplete);
    return mocks.timeline;
  });
  mocks.loadGsap.mockResolvedValue({ gsap: mocks.gsap, ScrollTrigger: {} });
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

async function renderLoader() {
  expect(existsSync(pageLoaderPath)).toBe(true);
  const { PageLoader } = await import(/* @vite-ignore */ pageLoaderModule);
  return render(<PageLoader />);
}

describe("per-document AH page loader", () => {
  it("renders the decorative AH loader on a full document mount", async () => {
    const dispatchEvent = vi.spyOn(window, "dispatchEvent");
    const { container } = await renderLoader();

    await waitFor(() => expect(container.querySelector(".page-loader")).toBeInTheDocument());
    expect(container.querySelector(".page-loader")).toHaveAttribute("aria-hidden", "true");
    expect(container.querySelector(".page-loader__mark")).toHaveTextContent("AH");
    expect(container.querySelector('.page-loader__mark img')).not.toBeInTheDocument();

    await waitFor(() => expect(mocks.complete).toBeTypeOf("function"));
    act(() => mocks.complete?.());

    expect(dispatchEvent).toHaveBeenCalledWith(
      expect.objectContaining({ type: "asad:hero-ready" }),
    );
  });

  it("keeps the server and first hydration render structurally identical", async () => {
    const { PageLoader } = await import(/* @vite-ignore */ pageLoaderModule);
    const serverMarkup = renderToString(<PageLoader />);
    const hydrationContainer = document.createElement("div");
    hydrationContainer.innerHTML = serverMarkup;
    document.body.append(hydrationContainer);
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => undefined);
    let root: Root | undefined;

    await act(async () => {
      root = hydrateRoot(hydrationContainer, <PageLoader />);
      await Promise.resolve();
    });

    expect(serverMarkup).toBe("");
    expect(consoleError.mock.calls.flat().join(" ")).not.toMatch(/hydration|did not match/i);

    root?.unmount();
    hydrationContainer.remove();
  });

  it("ignores the historical Ahmad session flag and does not read or write storage", async () => {
    sessionStorage.setItem("ahmad-portfolio-intro-seen", "true");
    const getItem = vi.spyOn(Storage.prototype, "getItem");
    const setItem = vi.spyOn(Storage.prototype, "setItem");
    const { container } = await renderLoader();

    await waitFor(() => expect(container.querySelector(".page-loader")).toBeInTheDocument());
    await waitFor(() => expect(mocks.complete).toBeTypeOf("function"));
    act(() => mocks.complete?.());

    expect(getItem).not.toHaveBeenCalled();
    expect(setItem).not.toHaveBeenCalled();
  });

  it("does not restart when an internal hash changes", async () => {
    const { PageLoader } = await import(/* @vite-ignore */ pageLoaderModule);
    const view = render(<PageLoader />);

    await waitFor(() => expect(mocks.gsap.timeline).toHaveBeenCalledTimes(1));
    window.history.pushState(null, "", "#work");
    window.dispatchEvent(new Event("hashchange"));
    view.rerender(<PageLoader />);

    await act(async () => Promise.resolve());
    expect(mocks.gsap.timeline).toHaveBeenCalledTimes(1);
  });

  it("bypasses the loader for reduced-motion users", async () => {
    const dispatchEvent = vi.spyOn(window, "dispatchEvent");
    mocks.setCapabilities({ ...mocks.capabilities, reducedMotion: true, enableLenis: false });
    const { container } = await renderLoader();

    await act(async () => Promise.resolve());
    expect(container.querySelector(".page-loader")).not.toBeInTheDocument();
    expect(dispatchEvent).toHaveBeenCalledWith(
      expect.objectContaining({ type: "asad:hero-ready" }),
    );
  });

  it("reveals the existing page when the loader animation completes", async () => {
    const { container } = await renderLoader();
    await waitFor(() => expect(mocks.complete).toBeTypeOf("function"));

    act(() => mocks.complete?.());

    await waitFor(() => expect(container.querySelector(".page-loader")).not.toBeInTheDocument());
    expect(document.documentElement).not.toHaveClass("page-loader-active");
    expect(document.body).not.toHaveClass("page-loader-active");
  });

  it("cleans timers, GSAP context, and scroll-lock classes on unmount", async () => {
    const clearTimeout = vi.spyOn(window, "clearTimeout");
    const { unmount } = await renderLoader();
    await waitFor(() => expect(mocks.gsap.context).toHaveBeenCalledTimes(1));

    unmount();

    expect(clearTimeout).toHaveBeenCalled();
    expect(mocks.contextResult.revert).toHaveBeenCalledTimes(1);
    expect(document.documentElement).not.toHaveClass("page-loader-active");
    expect(document.body).not.toHaveClass("page-loader-active");
  });

  it("removes the previous hero-owned loader implementation", () => {
    const hero = readFileSync("components/hero.tsx", "utf8");
    const page = readFileSync("app/page.tsx", "utf8");

    expect(hero).not.toContain("intro-loader");
    expect(hero).not.toContain("AnimatePresence");
    expect(page).toContain("<PageLoader />");
  });
});
