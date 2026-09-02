import { cleanup, render, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { About } from "@/components/about";
import { Agencies } from "@/components/agencies";
import { Contact } from "@/components/contact";
import { Process } from "@/components/process";
import { Services } from "@/components/services";
import { Specialism } from "@/components/specialism";

const mocks = vi.hoisted(() => {
  let capabilities = {
    ready: true,
    reducedMotion: false,
    coarsePointer: false,
    hoverCapable: true,
    enableRevealText: true,
    enableKineticText: true,
    enableLenis: true,
    enableCustomCursor: true,
    enablePointerParallax: true,
    enablePinnedProjects: true,
  };
  const timeline = {
    fromTo: vi.fn().mockReturnThis(),
    kill: vi.fn(),
  };
  const context = { revert: vi.fn() };
  const trigger = { kill: vi.fn() };
  const gsap = {
    timeline: vi.fn(() => timeline),
    context: vi.fn((callback: () => void) => {
      callback();
      return context;
    }),
    set: vi.fn(),
  };
  const ScrollTrigger = {
    create: vi.fn(() => trigger),
  };
  return {
    get capabilities() {
      return capabilities;
    },
    setCapabilities(next: typeof capabilities) {
      capabilities = next;
    },
    timeline,
    context,
    trigger,
    gsap,
    ScrollTrigger,
    loadGsap: vi.fn(async () => ({ gsap, ScrollTrigger })),
  };
});

vi.mock("@/components/motion/motion-provider", () => ({
  useMotionContext: () => mocks.capabilities,
}));
vi.mock("@/lib/animation/gsap", () => ({ loadGsap: mocks.loadGsap }));
vi.mock("@/components/motion/reveal-text", () => ({
  RevealText: ({ text }: { text: string }) => <h2>{text}</h2>,
}));
vi.mock("@/components/motion/kinetic-text", () => ({
  KineticText: ({ text }: { text: string }) => <h2>{text}</h2>,
}));
vi.mock("@/components/motion/magnetic", () => ({
  Magnetic: ({ children }: { children: React.ReactNode }) => <span>{children}</span>,
}));
vi.mock("@/components/marquee", () => ({
  Marquee: () => <div className="marquee" />,
}));

beforeEach(() => {
  mocks.setCapabilities({
    ...mocks.capabilities,
    ready: true,
    reducedMotion: false,
  });
  vi.stubGlobal(
    "matchMedia",
    vi.fn(() => ({
      matches: false,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })),
  );
  vi.clearAllMocks();
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("grouped section choreography", () => {
  it("gives Agencies one dedicated paused timeline and once-only trigger", async () => {
    const { container } = render(<Agencies />);
    const root = container.querySelector(".agencies");
    const eyebrow = container.querySelector(".agencies__eyebrow");
    const headingAndIntro = [
      container.querySelector(".agencies__heading"),
      container.querySelector(".agencies__intro-copy"),
    ];
    const atmosphere = container.querySelector(".agencies__atmosphere");
    const pillars = Array.from(container.querySelectorAll(".agencies__pillar"));
    const pillarTargets = pillars.map((pillar) => [
      pillar.querySelector(".agencies__pillar-number"),
      pillar.querySelector(".agencies__pillar-copy"),
    ]);

    await waitFor(() => expect(mocks.ScrollTrigger.create).toHaveBeenCalledTimes(1));

    expect(mocks.gsap.timeline).toHaveBeenCalledTimes(1);
    expect(mocks.gsap.timeline).toHaveBeenCalledWith({ paused: true });
    expect(mocks.timeline.fromTo.mock.calls.map(([target]) => target)).toEqual([
      eyebrow,
      headingAndIntro,
      atmosphere,
      ...pillarTargets,
    ]);
    expect(mocks.ScrollTrigger.create).toHaveBeenCalledWith(
      expect.objectContaining({
        trigger: root,
        animation: mocks.timeline,
        start: "top 82%",
        once: true,
      }),
    );
  });

  it("creates one trigger for Services and staggers its targets", async () => {
    const { container } = render(<Services />);
    const targets = Array.from(container.querySelectorAll(".service"));

    expect(targets).toHaveLength(5);

    await waitFor(() =>
      expect(mocks.ScrollTrigger.create).toHaveBeenCalledTimes(1),
    );
    expect(mocks.timeline.fromTo).toHaveBeenCalledWith(
      targets,
      expect.objectContaining({ y: 30, autoAlpha: 0 }),
      expect.objectContaining({ y: 0, autoAlpha: 1, stagger: expect.any(Number) }),
      expect.anything(),
    );
  });

  it("gives Specialism one once-only timeline and leaves it visible for reduced motion", async () => {
    const { container } = render(<Specialism />);
    const root = container.querySelector(".specialism");
    const rows = Array.from(container.querySelectorAll(".specialism__row"));

    await waitFor(() => expect(mocks.ScrollTrigger.create).toHaveBeenCalledTimes(1));

    expect(rows).toHaveLength(8);
    expect(mocks.ScrollTrigger.create).toHaveBeenCalledWith(expect.objectContaining({
      trigger: root,
      start: "top 82%",
      once: true,
    }));

    mocks.setCapabilities({ ...mocks.capabilities, reducedMotion: true });
    const reduced = render(<Specialism />);
    await Promise.resolve();
    expect(reduced.container.querySelector("[style*='opacity: 0']")).toBeNull();
  });

  it("owns the complete Process sequence with one timeline and one once-only trigger", async () => {
    const { container } = render(<Process />);
    const root = container.querySelector(".process");
    const intro = [
      container.querySelector(".process__eyebrow"),
      ...Array.from(container.querySelectorAll(".process__headline-line")),
    ];
    const stages = Array.from(container.querySelectorAll(".process-stage"));
    const orderedStageTargets = stages.flatMap((stage) => [
      stage.querySelector(".process-stage__number"),
      stage.querySelector(".process-stage__title"),
      stage.querySelector(".process-stage__description"),
    ]);

    await waitFor(() =>
      expect(mocks.ScrollTrigger.create).toHaveBeenCalledTimes(1),
    );

    expect(mocks.gsap.timeline).toHaveBeenCalledTimes(1);
    expect(mocks.gsap.timeline).toHaveBeenCalledWith({ paused: true });
    expect(mocks.timeline.fromTo).toHaveBeenCalledWith(
      intro,
      expect.objectContaining({ y: expect.any(Number), autoAlpha: 0 }),
      expect.objectContaining({ y: 0, autoAlpha: 1, stagger: expect.any(Number) }),
      expect.anything(),
    );
    const stageCalls = mocks.timeline.fromTo.mock.calls.slice(1);
    expect(stageCalls.map(([target]) => target)).toEqual(orderedStageTargets);
    expect(stageCalls).toHaveLength(12);
    stages.forEach((_, stageIndex) => {
      const [numberCall, titleCall, descriptionCall] = stageCalls.slice(
        stageIndex * 3,
        stageIndex * 3 + 3,
      );
      expect(numberCall[1]).toEqual(
        expect.objectContaining({ y: expect.any(Number), autoAlpha: 0 }),
      );
      expect(titleCall[1]).toEqual(
        expect.objectContaining({ y: expect.any(Number), autoAlpha: 0 }),
      );
      expect(descriptionCall[1]).toEqual(
        expect.objectContaining({ y: expect.any(Number), autoAlpha: 0 }),
      );
    });
    expect(mocks.ScrollTrigger.create).toHaveBeenCalledWith(
      expect.objectContaining({
        trigger: root,
        animation: mocks.timeline,
        start: "top 82%",
        once: true,
      }),
    );
  });

  it("owns the compact About sequence with one timeline and one trigger", async () => {
    const about = render(<About />);
    await waitFor(() => expect(mocks.ScrollTrigger.create).toHaveBeenCalled());
    const eyebrow = about.container.querySelector(".about .section-kicker");
    const headline = about.container.querySelector(".about__headline");
    const frame = about.container.querySelector(".about__portrait-frame");
    const portrait = about.container.querySelector(".about__portrait");
    const body = about.container.querySelector(".about__body");
    const stats = Array.from(about.container.querySelectorAll(".about__stat"));

    expect(mocks.gsap.timeline).toHaveBeenCalledTimes(1);
    expect(mocks.ScrollTrigger.create).toHaveBeenCalledTimes(1);
    expect(mocks.timeline.fromTo.mock.calls.map(([target]) => target)).toEqual([
      eyebrow,
      headline,
      frame,
      portrait,
      body,
      stats,
    ]);
    expect(mocks.timeline.fromTo).toHaveBeenCalledWith(
      stats,
      expect.objectContaining({ y: expect.any(Number), autoAlpha: 0 }),
      expect.objectContaining({ stagger: expect.any(Number) }),
      expect.anything(),
    );
    about.unmount();
  });

  it("keeps Contact choreography away from its kinetic headline", async () => {
    vi.clearAllMocks();
    const contact = render(<Contact />);
    await waitFor(() =>
      expect(mocks.ScrollTrigger.create).toHaveBeenCalledTimes(1),
    );
    expect(contact.container.querySelector(".contact__headline")).not.toHaveClass(
      "reveal",
    );
  });

  it("keeps reduced-motion Process content visible and skips GSAP", async () => {
    mocks.setCapabilities({
      ...mocks.capabilities,
      reducedMotion: true,
    });
    const { container } = render(<Process />);
    await Promise.resolve();

    expect(mocks.loadGsap).not.toHaveBeenCalled();
    expect(container.querySelectorAll(".process-stage")).toHaveLength(4);
    expect(container.querySelector("[style*='opacity: 0']")).toBeNull();
  });

  it("keeps Agency content visible and bypasses GSAP for reduced motion", async () => {
    mocks.setCapabilities({ ...mocks.capabilities, reducedMotion: true });
    const { container } = render(<Agencies />);
    await Promise.resolve();

    expect(mocks.loadGsap).not.toHaveBeenCalled();
    expect(container.querySelectorAll(".agencies__pillar")).toHaveLength(4);
    expect(container.querySelector("[style*='opacity: 0']")).toBeNull();
  });

  it("keeps the layered About composition static in reduced motion", async () => {
    mocks.setCapabilities({
      ...mocks.capabilities,
      reducedMotion: true,
    });
    const { container } = render(<About />);
    await Promise.resolve();

    expect(mocks.loadGsap).not.toHaveBeenCalled();
    expect(container.querySelector(".about__portrait")).toBeInTheDocument();
    expect(container.querySelector(".about__portrait-frame")).toBeInTheDocument();
    expect(container.querySelector("[style*='opacity: 0']")).toBeNull();
  });

  it("kills its single trigger, timeline, and context on unmount", async () => {
    const { unmount } = render(<Process />);
    await waitFor(() => expect(mocks.ScrollTrigger.create).toHaveBeenCalled());

    unmount();

    expect(mocks.trigger.kill).toHaveBeenCalled();
    expect(mocks.timeline.kill).toHaveBeenCalled();
    expect(mocks.context.revert).toHaveBeenCalled();
  });
});
