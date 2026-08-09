import { cleanup, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Projects } from "@/components/projects";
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
    timeline: vi.fn(() => timeline),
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
  mocks.timeline.to.mockReturnValue(mocks.timeline);
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

function renderOpeningProject() {
  return render(
    <FeaturedProject
      project={siteContent.projects[0]}
      index={0}
      position="opening"
    />,
  );
}

describe("opening project cinematic feature", () => {
  it("initializes one restrained pinned timeline on capable desktop", async () => {
    renderOpeningProject();

    await waitFor(() => expect(mocks.gsap.timeline).toHaveBeenCalledTimes(1));
    expect(mocks.gsap.timeline).toHaveBeenCalledWith(
      expect.objectContaining({
        scrollTrigger: expect.objectContaining({
          pin: true,
          scrub: 0.7,
          invalidateOnRefresh: true,
        }),
      }),
    );
    expect(mocks.ScrollTrigger.refresh).toHaveBeenCalledTimes(1);
  });

  it("does not initialize pinning for reduced motion", () => {
    mocks.setCapabilities({
      ...mocks.capabilities,
      reducedMotion: true,
      enableLenis: false,
      enablePointerParallax: false,
    });

    renderOpeningProject();

    expect(mocks.loadGsap).not.toHaveBeenCalled();
  });

  it("does not initialize pinning below the enhanced desktop threshold", () => {
    mocks.setCapabilities({
      ...mocks.capabilities,
      enableLenis: false,
      enablePointerParallax: false,
    });

    renderOpeningProject();

    expect(mocks.loadGsap).not.toHaveBeenCalled();
  });

  it("preserves Project 1 content, media, scopes, and safe external link", () => {
    const project = siteContent.projects[0];
    const { container } = render(<Projects />);
    const opening = container.querySelector(".featured-project--opening");
    expect(opening).not.toBeNull();

    expect(
      within(opening as HTMLElement).getByRole("heading", { level: 3 }),
    ).toHaveTextContent(project.title);
    expect(
      within(opening as HTMLElement).getByRole("img"),
    ).toHaveAttribute("alt", `Screenshot of the ${project.title} ${project.platform} project`);
    expect(
      within(opening as HTMLElement).getAllByRole("listitem").map((item) => item.textContent),
    ).toEqual(project.scope);

    const link = within(opening as HTMLElement).getByRole("link", {
      name: `View ${project.title} project`,
    });
    expect(link).toHaveAttribute("href", project.href);
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("keeps both featured projects GSAP-owned without changing the paired project ownership", () => {
    const { container } = render(<Projects />);
    expect(
      container.querySelector(".featured-project--opening .project-media__browser--cinematic"),
    ).toBeInTheDocument();
    expect(
      container.querySelector(".featured-project--closing .project-media__browser--cinematic"),
    ).toBeInTheDocument();
    expect(
      container.querySelectorAll(
        ".projects__pairs .project-media__browser--cinematic",
      ),
    ).toHaveLength(4);
  });

  it("kills the pin and reverts its GSAP context on unmount", async () => {
    const { unmount } = renderOpeningProject();
    await waitFor(() => expect(mocks.gsap.context).toHaveBeenCalledTimes(1));

    unmount();

    expect(mocks.scrollTrigger.kill).toHaveBeenCalledTimes(1);
    expect(mocks.contextResult.revert).toHaveBeenCalledTimes(1);
  });

  it("destroys stale pin state when desktop capability is removed", async () => {
    const view = renderOpeningProject();
    await waitFor(() => expect(mocks.gsap.context).toHaveBeenCalledTimes(1));

    mocks.setCapabilities({
      ...mocks.capabilities,
      enableLenis: false,
      enablePointerParallax: false,
    });
    view.rerender(
      <FeaturedProject
        project={siteContent.projects[0]}
        index={0}
        position="opening"
      />,
    );

    expect(mocks.scrollTrigger.kill).toHaveBeenCalledTimes(1);
    expect(mocks.contextResult.revert).toHaveBeenCalledTimes(1);
  });

  it("leaves Projects 2 through 6 in the existing editorial flow", () => {
    const { container } = render(<Projects />);
    const pairs = container.querySelector(".projects__pairs");

    expect(pairs?.querySelectorAll(":scope > .project-card")).toHaveLength(4);
    expect(container.querySelectorAll(".featured-project--closing")).toHaveLength(1);
    expect(screen.getAllByRole("heading", { level: 3 }).map((heading) => heading.textContent))
      .toEqual(siteContent.projects.map((project) => project.title));
    expect(container.querySelector(".projects__horizontal-rail")).not.toBeInTheDocument();
  });
});
