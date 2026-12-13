import { existsSync } from "node:fs";
import { cleanup, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Projects } from "@/components/projects";
import { siteContent } from "@/lib/content";

const railComponentPath = "components/projects/project-horizontal-rail.tsx";
const railComponentModule = "../components/projects/project-horizontal-rail";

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
  let railWidth = 3200;
  let viewportWidth = 1000;
  const contextResult = { revert: vi.fn() };
  const scrollTrigger = { kill: vi.fn() };
  const timeline = {
    fromTo: vi.fn(),
    to: vi.fn(),
    scrollTrigger,
  };
  timeline.fromTo.mockReturnValue(timeline);
  timeline.to.mockReturnValue(timeline);
  const gsap = {
    context: vi.fn((callback: () => void) => {
      callback();
      return contextResult;
    }),
    timeline: vi.fn((options: Record<string, unknown>) => {
      void options;
      return timeline;
    }),
  };
  const ScrollTrigger = { refresh: vi.fn() };
  const loadGsap = vi.fn(async () => ({ gsap, ScrollTrigger }));
  const observer = {
    observe: vi.fn(),
    disconnect: vi.fn(),
  };
  const ResizeObserver = vi.fn(function ResizeObserverMock() {
    return observer;
  });

  return {
    get capabilities() {
      return capabilities;
    },
    setCapabilities(next: typeof capabilities) {
      capabilities = next;
    },
    get railWidth() {
      return railWidth;
    },
    setRailWidth(value: number) {
      railWidth = value;
    },
    get viewportWidth() {
      return viewportWidth;
    },
    setViewportWidth(value: number) {
      viewportWidth = value;
    },
    contextResult,
    scrollTrigger,
    timeline,
    gsap,
    ScrollTrigger,
    loadGsap,
    observer,
    ResizeObserver,
  };
});

vi.mock("@/components/motion/motion-provider", () => ({
  useMotionContext: () => mocks.capabilities,
}));
vi.mock("@/lib/animation/gsap", () => ({ loadGsap: mocks.loadGsap }));
vi.mock("@/components/motion/magnetic", () => ({
  Magnetic: ({ children }: { children: React.ReactNode }) => children,
}));

beforeEach(() => {
  mocks.setCapabilities({
    ready: true,
    reducedMotion: false,
    coarsePointer: false,
    hoverCapable: true,
    enableLenis: true,
    enableCustomCursor: true,
    enablePointerParallax: true,
  });
  mocks.setRailWidth(3200);
  mocks.setViewportWidth(1000);
  vi.stubGlobal("ResizeObserver", mocks.ResizeObserver);
  vi.spyOn(HTMLElement.prototype, "scrollWidth", "get").mockImplementation(
    function scrollWidth(this: HTMLElement) {
      return this.matches(".projects__pairs") ? mocks.railWidth : 0;
    },
  );
  vi.spyOn(HTMLElement.prototype, "clientWidth", "get").mockImplementation(
    function clientWidth(this: HTMLElement) {
      return this.matches(".projects__pairs-viewport") ? mocks.viewportWidth : 0;
    },
  );
  vi.clearAllMocks();
  mocks.gsap.context.mockImplementation((callback: () => void) => {
    callback();
    return mocks.contextResult;
  });
  mocks.gsap.timeline.mockReturnValue(mocks.timeline);
  mocks.timeline.fromTo.mockReturnValue(mocks.timeline);
  mocks.timeline.to.mockReturnValue(mocks.timeline);
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

async function renderRail() {
  expect(existsSync(railComponentPath)).toBe(true);
  const { ProjectHorizontalRail } = await import(
    /* @vite-ignore */ railComponentModule
  );
  return render(
    <ProjectHorizontalRail projects={siteContent.projects.slice(1, 5)} />,
  );
}

describe("Projects 2–5 horizontal rail", () => {
  it("keeps the four projects in their exact approved order", async () => {
    await renderRail();

    expect(screen.getAllByRole("heading", { level: 3 }).map((heading) => heading.textContent))
      .toEqual(["Amanda Jean NYC", "INCRELEX", "Otto Tiles & Design", "Aldan American"]);
  });

  it("preserves URLs, screenshots, scopes, and secure semantic links", async () => {
    const { container } = await renderRail();
    const projects = siteContent.projects.slice(1, 5);
    const cards = container.querySelectorAll(".project-card");

    expect(cards).toHaveLength(4);
    projects.forEach((project, index) => {
      const card = cards[index] as HTMLElement;
      expect(within(card).getByRole("img")).toHaveAttribute(
        "alt",
        `Screenshot of the ${project.title} ${project.platform} project`,
      );
      expect(within(card).getAllByRole("listitem").map((item) => item.textContent))
        .toEqual(project.scope);
      const link = within(card).getByRole("link", {
        name: `View ${project.title} project`,
      });
      expect(link).toHaveAttribute("href", project.href);
      if (project.linkType === "internal") {
        expect(link).not.toHaveAttribute("target");
      } else {
        expect(link).toHaveAttribute("target", "_blank");
        expect(link).toHaveAttribute("rel", "noopener noreferrer");
      }
    });
  });

  it("initializes one measured horizontal ScrollTrigger on capable desktop", async () => {
    const { container } = await renderRail();

    await waitFor(() => expect(mocks.gsap.timeline).toHaveBeenCalledTimes(1));
    const options = mocks.gsap.timeline.mock.calls[0][0] as {
      scrollTrigger: {
        end: () => string;
        pin: boolean;
        scrub: number;
        invalidateOnRefresh: boolean;
      };
    };
    expect(options.scrollTrigger.pin).toBe(true);
    expect(options.scrollTrigger.scrub).toBe(0.8);
    expect(options.scrollTrigger.invalidateOnRefresh).toBe(true);
    expect(options.scrollTrigger.end()).toBe("+=2200");
    expect(container.querySelector(".projects__pairs-stage")).toHaveClass(
      "is-horizontal",
    );

    const railTween = mocks.timeline.to.mock.calls.find(
      ([target]) => (target as HTMLElement).matches?.(".projects__pairs"),
    );
    expect((railTween?.[1] as { x: () => number }).x()).toBe(-2200);
  });

  it("does not initialize a broken pin when measured travel is zero", async () => {
    mocks.setRailWidth(900);
    mocks.setViewportWidth(1000);
    const { container } = await renderRail();

    await waitFor(() => expect(mocks.loadGsap).not.toHaveBeenCalled());
    expect(mocks.gsap.timeline).not.toHaveBeenCalled();
    expect(container.querySelector(".projects__pairs-stage")).not.toHaveClass(
      "is-horizontal",
    );
  });

  it.each([
    ["reduced motion", { reducedMotion: true, enablePointerParallax: false }],
    ["sub-1100 fallback", { reducedMotion: false, enablePointerParallax: false }],
  ])("uses the paired fallback for %s", async (_label, capabilityPatch) => {
    mocks.setCapabilities({ ...mocks.capabilities, ...capabilityPatch });
    const { container } = await renderRail();

    expect(mocks.loadGsap).not.toHaveBeenCalled();
    expect(container.querySelector(".projects__pairs-stage")).not.toHaveClass(
      "is-horizontal",
    );
    expect(container.querySelectorAll(".projects__pairs > .project-card")).toHaveLength(4);
  });

  it("destroys the pin and restores fallback state on capability loss", async () => {
    const view = await renderRail();
    await waitFor(() => expect(mocks.gsap.context).toHaveBeenCalledTimes(1));

    mocks.setCapabilities({
      ...mocks.capabilities,
      enableLenis: false,
      enablePointerParallax: false,
    });
    const { ProjectHorizontalRail } = await import(
      /* @vite-ignore */ railComponentModule
    );
    view.rerender(
      <ProjectHorizontalRail projects={siteContent.projects.slice(1, 5)} />,
    );

    expect(mocks.scrollTrigger.kill).toHaveBeenCalledWith(true);
    expect(mocks.contextResult.revert).toHaveBeenCalledTimes(1);
    expect(view.container.querySelector(".projects__pairs-stage")).not.toHaveClass(
      "is-horizontal",
    );
  });

  it("disconnects measurement observers and reverts animation on cleanup", async () => {
    const { unmount } = await renderRail();
    await waitFor(() => expect(mocks.observer.observe).toHaveBeenCalledTimes(2));

    unmount();

    expect(mocks.observer.disconnect).toHaveBeenCalledTimes(1);
    expect(mocks.scrollTrigger.kill).toHaveBeenCalledWith(true);
    expect(mocks.contextResult.revert).toHaveBeenCalledTimes(1);
  });

  it("keeps Project 1 and Project 6 in their existing feature roles", () => {
    const { container } = render(<Projects />);

    expect(container.querySelectorAll(".featured-project--opening")).toHaveLength(1);
    expect(container.querySelectorAll(".featured-project--closing")).toHaveLength(1);
    expect(
      container.querySelector(".featured-project--opening .project-media__browser--cinematic"),
    ).toBeInTheDocument();
    expect(
      container.querySelector(".featured-project--closing .project-media__browser--cinematic"),
    ).toBeInTheDocument();
  });
});
