import { cleanup, render, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { FeaturedProject } from "@/components/projects/featured-project";
import { siteContent } from "@/lib/content";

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
  const contextResult = { revert: vi.fn() };
  const scrollTrigger = { kill: vi.fn() };
  const timeline = {
    fromTo: vi.fn(),
    scrollTrigger,
  };
  timeline.fromTo.mockReturnValue(timeline);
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

  return {
    get capabilities() {
      return capabilities;
    },
    setCapabilities(next: typeof capabilities) {
      capabilities = next;
    },
    contextResult,
    scrollTrigger,
    timeline,
    gsap,
    ScrollTrigger,
    loadGsap,
  };
});

vi.mock("@/components/motion/motion-provider", () => ({
  useMotionContext: () => mocks.capabilities,
}));
vi.mock("@/lib/animation/gsap", () => ({ loadGsap: mocks.loadGsap }));
vi.mock("@/components/motion/magnetic", () => ({
  Magnetic: ({ children }: { children: React.ReactNode }) => children,
}));

const closingProject = siteContent.projects[5];

function renderClosingProject() {
  return render(
    <FeaturedProject project={closingProject} index={5} position="closing" />,
  );
}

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
  vi.clearAllMocks();
  mocks.gsap.context.mockImplementation((callback: () => void) => {
    callback();
    return mocks.contextResult;
  });
  mocks.gsap.timeline.mockReturnValue(mocks.timeline);
  mocks.timeline.fromTo.mockReturnValue(mocks.timeline);
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("Project 6 closing cinematic feature", () => {
  it("initializes one non-pinned closing timeline on capable desktop", async () => {
    renderClosingProject();

    await waitFor(() => expect(mocks.gsap.timeline).toHaveBeenCalledTimes(1));
    expect(mocks.gsap.timeline).toHaveBeenCalledWith(
      expect.objectContaining({
        scrollTrigger: expect.objectContaining({
          scrub: 0.65,
          invalidateOnRefresh: true,
        }),
      }),
    );
    const options = mocks.gsap.timeline.mock.calls[0][0] as {
      scrollTrigger: Record<string, unknown>;
    };
    expect(options.scrollTrigger).not.toHaveProperty("pin");
    expect(mocks.ScrollTrigger.refresh).toHaveBeenCalledTimes(1);
  });

  it.each([
    ["reduced motion", { reducedMotion: true, enablePointerParallax: false }],
    ["sub-1100 fallback", { reducedMotion: false, enablePointerParallax: false }],
  ])("keeps static content for %s", (_label, capabilityPatch) => {
    mocks.setCapabilities({ ...mocks.capabilities, ...capabilityPatch });
    const { container } = renderClosingProject();

    expect(mocks.loadGsap).not.toHaveBeenCalled();
    expect(
      container.querySelector(
        ".featured-project--closing .project-media__browser--cinematic",
      ),
    ).toBeInTheDocument();
  });

  it("preserves Project 6 content, media, scope, and secure external link", () => {
    const { container } = renderClosingProject();
    const closing = container.querySelector(".featured-project--closing");
    expect(closing).not.toBeNull();

    expect(
      within(closing as HTMLElement).getByRole("heading", { level: 3 }),
    ).toHaveTextContent(closingProject.title);
    expect(within(closing as HTMLElement).getByRole("img")).toHaveAttribute(
      "alt",
      `Screenshot of the ${closingProject.title} ${closingProject.platform} project`,
    );
    expect(
      within(closing as HTMLElement)
        .getAllByRole("listitem")
        .map((item) => item.textContent),
    ).toEqual(closingProject.scope);

    const link = within(closing as HTMLElement).getByRole("link", {
      name: `View ${closingProject.title} project`,
    });
    expect(link).toHaveAttribute("href", closingProject.href);
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("kills the ScrollTrigger and reverts its GSAP context on unmount", async () => {
    const { unmount } = renderClosingProject();
    await waitFor(() => expect(mocks.gsap.context).toHaveBeenCalledTimes(1));

    unmount();

    expect(mocks.scrollTrigger.kill).toHaveBeenCalledWith(true);
    expect(mocks.contextResult.revert).toHaveBeenCalledTimes(1);
  });

  it("removes stale closing animation state when capability is lost", async () => {
    const view = renderClosingProject();
    await waitFor(() => expect(mocks.gsap.context).toHaveBeenCalledTimes(1));

    mocks.setCapabilities({
      ...mocks.capabilities,
      enableLenis: false,
      enablePointerParallax: false,
    });
    view.rerender(
      <FeaturedProject project={closingProject} index={5} position="closing" />,
    );

    expect(mocks.scrollTrigger.kill).toHaveBeenCalledWith(true);
    expect(mocks.contextResult.revert).toHaveBeenCalledTimes(1);
  });
});
