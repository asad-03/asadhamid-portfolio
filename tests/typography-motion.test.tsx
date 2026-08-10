import { cleanup, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Hero } from "@/components/hero";
import { Process } from "@/components/process";
import { Projects } from "@/components/projects";
import { Services } from "@/components/services";
import { Testimonials } from "@/components/testimonials";
import { KineticText } from "@/components/motion/kinetic-text";
import { RevealText } from "@/components/motion/reveal-text";
import { siteContent } from "@/lib/content";

const mocks = vi.hoisted(() => {
  let capabilities = {
    ready: true,
    reducedMotion: false,
    coarsePointer: false,
    hoverCapable: true,
    enableRevealText: true,
    enableLenis: true,
    enableCustomCursor: true,
    enablePointerParallax: true,
  };

  const contextResult = { revert: vi.fn() };
  const scrollTrigger = { kill: vi.fn() };
  const tween = {
    play: vi.fn(),
    progress: vi.fn(() => 0),
    kill: vi.fn(),
  };
  const gsap = {
    context: vi.fn((callback: () => void) => {
      callback();
      return contextResult;
    }),
    fromTo: vi.fn(() => tween),
    set: vi.fn(),
    timeline: vi.fn(() => ({
      fromTo: vi.fn().mockReturnThis(),
      to: vi.fn().mockReturnThis(),
      scrollTrigger,
    })),
    quickTo: vi.fn(() => vi.fn()),
    to: vi.fn(
      (targets: unknown, options?: Record<string, unknown>) => {
        void targets;
        void options;
        return tween;
      },
    ),
  };
  const ScrollTrigger = {
    create: vi.fn((options?: Record<string, unknown>) => {
      void options;
      return scrollTrigger;
    }),
    refresh: vi.fn(),
  };

  return {
    get capabilities() {
      return capabilities;
    },
    setCapabilities(next: typeof capabilities) {
      capabilities = next;
    },
    contextResult,
    scrollTrigger,
    tween,
    gsap,
    ScrollTrigger,
    loadGsap: vi.fn(async () => ({ gsap, ScrollTrigger })),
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
    enableRevealText: true,
    enableLenis: true,
    enableCustomCursor: true,
    enablePointerParallax: true,
  });
  vi.clearAllMocks();
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue({
    x: 0,
    y: 1000,
    top: 1000,
    right: 800,
    bottom: 1100,
    left: 0,
    width: 800,
    height: 100,
    toJSON: () => ({}),
  });
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("reusable typography motion ownership", () => {
  it("marks the approved editorial section headings for refined reveal", () => {
    const views = [
      render(<About />),
      render(<Services />),
      render(<Process />),
      render(<Testimonials />),
    ];

    expect(
      views.map((view) =>
        view.container.querySelector("h2")?.getAttribute("data-typography"),
      ),
    ).toEqual([null, "reveal", null, "reveal"]);
  });

  it("keeps the About headline semantic while its section timeline owns motion", () => {
    render(<About />);

    const heading = screen.getByRole("heading", {
      level: 2,
      name: "Good development gets out of the way — the site is quick, the team can run it, and the customer never has to guess what's next.",
    });
    expect(heading).not.toHaveAttribute("data-typography");
    expect(
      within(heading).getByText("Good development gets out of the way — the site is quick, the team can run it, and the customer never has to guess what's next."),
    ).toBeVisible();
  });

  it("renders normal wrapping spaces outside masked words while keeping punctuation attached", () => {
    const { container } = render(
      <RevealText as="h2" text="The best work feels invisible:" />,
    );
    const words = Array.from(
      container.querySelectorAll<HTMLElement>(".reveal-text__word"),
    );

    expect(words.map((word) => word.textContent)).toEqual([
      "The",
      "best",
      "work",
      "feels",
      "invisible:",
    ]);
    expect(container.querySelectorAll(".reveal-text__mask")).toHaveLength(5);
    expect(container.querySelector("h2")?.textContent).toBe(
      "The best work feels invisible:",
    );
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "The best work feels invisible:",
      }),
    ).toHaveAccessibleName("The best work feels invisible:");
  });

  it("uses kinetic treatment only for the hero, featured projects, and final CTA", () => {
    const hero = render(<Hero />);
    const projects = render(<Projects />);
    const contact = render(<Contact />);

    expect(hero.container.querySelector("h1")).toHaveAttribute(
      "data-typography",
      "kinetic",
    );
    expect(
      projects.container.querySelector(
        ".featured-project--opening .project-meta__copy h3",
      ),
    ).toHaveAttribute("data-typography", "kinetic");
    expect(
      projects.container.querySelector(
        ".featured-project--closing .project-meta__copy h3",
      ),
    ).toHaveAttribute("data-typography", "kinetic");
    expect(contact.container.querySelector(".contact__headline h2")).toHaveAttribute(
      "data-typography",
      "kinetic",
    );
    expect(
      projects.container.querySelectorAll(
        ".projects__pairs [data-typography='kinetic']",
      ),
    ).toHaveLength(0);
  });

  it("keeps project and contact destinations unchanged", () => {
    render(<Projects />);
    render(<Contact />);

    siteContent.projects.forEach((project) => {
      expect(
        screen.getByRole("link", { name: `View ${project.title} project` }),
      ).toHaveAttribute("href", project.href);
    });
    expect(
      screen.getByRole("link", { name: /Contact Asad on WhatsApp/i }),
    ).toHaveAttribute(
      "href",
      expect.stringContaining(siteContent.contact.whatsappPhone),
    );
    expect(
      screen.getByRole("link", { name: /Email Asad at/i }),
    ).toHaveAttribute("href", `mailto:${siteContent.contact.email}`);
  });

  it("initializes enhanced reveal typography and cleans up its GSAP ownership", async () => {
    const { unmount } = render(
      <RevealText as="h2" text="A semantic reveal heading" />,
    );

    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "A semantic reveal heading",
      }),
    ).toHaveTextContent("A semantic reveal heading");
    await waitFor(() => expect(mocks.ScrollTrigger.create).toHaveBeenCalledTimes(1));

    unmount();

    expect(mocks.scrollTrigger.kill).toHaveBeenCalledWith(true);
    expect(mocks.tween.kill).toHaveBeenCalledTimes(1);
    expect(mocks.contextResult.revert).toHaveBeenCalledTimes(1);
  });

  it("keeps raw CSS transforms untouched while GSAP owns the reveal transform", async () => {
    const { container, unmount } = render(
      <RevealText as="h2" text="No visible flash" />,
    );
    const words = Array.from(
      container.querySelectorAll<HTMLElement>(".reveal-text__word"),
    );

    expect(words.every((word) => word.style.opacity !== "0")).toBe(true);
    expect(words.every((word) => word.style.transform === "")).toBe(true);

    await waitFor(() => expect(mocks.gsap.set).toHaveBeenCalled());
    expect(mocks.gsap.set).toHaveBeenCalledWith(
      words,
      expect.objectContaining({
        yPercent: 125,
        autoAlpha: 0,
        rotateX: -8,
        transformOrigin: "50% 100%",
      }),
    );
    expect(mocks.gsap.to).toHaveBeenCalledWith(
      words,
      expect.objectContaining({
        yPercent: 0,
        autoAlpha: 1,
        rotateX: 0,
        duration: 0.65,
        stagger: 0.045,
        ease: "power4.out",
        paused: true,
      }),
    );
    unmount();

    expect(words.every((word) => word.style.opacity === "")).toBe(true);
    expect(words.every((word) => word.style.transform === "")).toBe(true);
  });

  it("does not initialize a second timeline for externally managed kinetic headings", () => {
    render(
      <KineticText
        as="h3"
        text="Externally managed title"
        managed={false}
      />,
    );

    expect(mocks.loadGsap).not.toHaveBeenCalled();
    expect(mocks.gsap.to).not.toHaveBeenCalled();
  });

  it("creates a below-the-fold trigger whose onEnter starts the paused tween", async () => {
    render(<RevealText as="h2" text="Animate on entry" />);

    await waitFor(() => expect(mocks.ScrollTrigger.create).toHaveBeenCalledTimes(1));
    expect(mocks.gsap.set).toHaveBeenCalledTimes(1);
    expect(mocks.gsap.to).toHaveBeenCalledWith(
      expect.anything(),
      expect.objectContaining({ paused: true }),
    );

    const triggerOptions = mocks.ScrollTrigger.create.mock.calls[0]?.[0] as {
      start: string;
      once: boolean;
      onEnter: () => void;
    };
    expect(triggerOptions.start).toBe("top 85%");
    expect(triggerOptions.once).toBe(true);
    triggerOptions.onEnter();
    expect(mocks.tween.play).toHaveBeenCalledTimes(1);
  });

  it("configures the reveal to run exactly once without replaying backwards", async () => {
    render(<RevealText as="h2" text="One directional reveal" />);

    await waitFor(() => expect(mocks.ScrollTrigger.create).toHaveBeenCalledTimes(1));
    const triggerOptions = mocks.ScrollTrigger.create.mock.calls[0]?.[0] as {
      once: boolean;
      onEnter: () => void;
      onEnterBack?: () => void;
    };

    expect(triggerOptions.once).toBe(true);
    expect(triggerOptions.onEnterBack).toBeUndefined();
    triggerOptions.onEnter();
    expect(mocks.tween.play).toHaveBeenCalledTimes(1);
  });

  it("initializes refined reveals when enhanced desktop motion is unavailable", async () => {
    mocks.setCapabilities({
      ...mocks.capabilities,
      enableRevealText: true,
      enableLenis: false,
      enableCustomCursor: false,
      enablePointerParallax: false,
    });

    render(<RevealText as="h2" text="Lightweight reveal" />);

    await waitFor(() => expect(mocks.ScrollTrigger.create).toHaveBeenCalledTimes(1));
    expect(mocks.gsap.to).toHaveBeenCalledTimes(1);
  });

  it("plays a heading immediately when it is visible inside the trigger line", async () => {
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue({
      x: 0,
      y: 100,
      top: 100,
      right: 800,
      bottom: 200,
      left: 0,
      width: 800,
      height: 100,
      toJSON: () => ({}),
    });
    render(<RevealText as="h2" text="Already passed heading" />);

    await waitFor(() => expect(mocks.tween.play).toHaveBeenCalledTimes(1));
    expect(mocks.ScrollTrigger.create).not.toHaveBeenCalled();
  });

  it("keeps a genuinely passed heading statically visible without a trigger", async () => {
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue({
      x: 0,
      y: -200,
      top: -200,
      right: 800,
      bottom: -100,
      left: 0,
      width: 800,
      height: 100,
      toJSON: () => ({}),
    });
    const { container } = render(
      <RevealText as="h2" text="Genuinely passed heading" />,
    );
    const words = Array.from(
      container.querySelectorAll<HTMLElement>(".reveal-text__word"),
    );

    await waitFor(() => expect(mocks.loadGsap).toHaveBeenCalledTimes(1));
    expect(mocks.gsap.set).not.toHaveBeenCalled();
    expect(mocks.gsap.to).not.toHaveBeenCalled();
    expect(mocks.ScrollTrigger.create).not.toHaveBeenCalled();
    expect(words.every((word) => word.style.opacity !== "0")).toBe(true);
    expect(words.every((word) => word.style.visibility !== "hidden")).toBe(true);
  });

  it("initializes correctly when capabilities become ready after first render", async () => {
    mocks.setCapabilities({
      ...mocks.capabilities,
      ready: false,
    });
    const view = render(
      <RevealText as="h2" text="Late capability readiness" />,
    );

    expect(mocks.loadGsap).not.toHaveBeenCalled();

    mocks.setCapabilities({
      ...mocks.capabilities,
      ready: true,
    });
    view.rerender(<RevealText as="h2" text="Late capability readiness" />);

    await waitFor(() => expect(mocks.ScrollTrigger.create).toHaveBeenCalledTimes(1));
    expect(mocks.gsap.set).toHaveBeenCalledTimes(1);
  });

  it("does not skip a heading that becomes visible before capabilities are ready", async () => {
    const rectSpy = vi
      .spyOn(HTMLElement.prototype, "getBoundingClientRect")
      .mockReturnValue({
        x: 0,
        y: 1000,
        top: 1000,
        right: 800,
        bottom: 1100,
        left: 0,
        width: 800,
        height: 100,
        toJSON: () => ({}),
      });
    mocks.setCapabilities({
      ...mocks.capabilities,
      ready: false,
    });
    const view = render(
      <RevealText as="h2" text="Visible before readiness" />,
    );

    rectSpy.mockReturnValue({
      x: 0,
      y: 100,
      top: 100,
      right: 800,
      bottom: 200,
      left: 0,
      width: 800,
      height: 100,
      toJSON: () => ({}),
    });
    mocks.setCapabilities({
      ...mocks.capabilities,
      ready: true,
    });
    view.rerender(<RevealText as="h2" text="Visible before readiness" />);

    await waitFor(() => expect(mocks.tween.play).toHaveBeenCalledTimes(1));
    expect(mocks.ScrollTrigger.create).not.toHaveBeenCalled();
  });

  it("does not tear down a waiting reveal during an unchanged capability rerender", async () => {
    const view = render(<RevealText as="h2" text="Stable waiting reveal" />);
    await waitFor(() => expect(mocks.ScrollTrigger.create).toHaveBeenCalledTimes(1));

    view.rerender(<RevealText as="h2" text="Stable waiting reveal" />);

    expect(mocks.scrollTrigger.kill).not.toHaveBeenCalled();
    expect(mocks.contextResult.revert).not.toHaveBeenCalled();
    expect(mocks.ScrollTrigger.create).toHaveBeenCalledTimes(1);
  });

  it("leaves final font refresh ownership to the page coordinator", async () => {
    Object.defineProperty(document, "fonts", {
      configurable: true,
      value: { ready: Promise.resolve() },
    });
    render(
      <RevealText as="h2" text="Fast scrolling stays readable" />,
    );

    await waitFor(() =>
      expect(mocks.ScrollTrigger.create).toHaveBeenCalledTimes(1),
    );

    expect(mocks.tween.play).not.toHaveBeenCalled();
    expect(mocks.gsap.to).toHaveBeenCalledTimes(1);
    expect(mocks.ScrollTrigger.create).toHaveBeenCalledTimes(1);
    expect(mocks.ScrollTrigger.refresh).not.toHaveBeenCalled();
    Reflect.deleteProperty(document, "fonts");
  });

  it("keeps reveal and kinetic text static for reduced motion", () => {
    mocks.setCapabilities({
      ...mocks.capabilities,
      reducedMotion: true,
      enableRevealText: false,
      enableLenis: false,
      enablePointerParallax: false,
    });

    render(<RevealText as="h2" text="Static reveal text" />);
    render(
      <KineticText as="h3" text="Static kinetic text" managed desktopOnly />,
    );

    expect(
      screen.getByRole("heading", { level: 2, name: "Static reveal text" }),
    ).toBeVisible();
    expect(
      screen.getByRole("heading", { level: 3, name: "Static kinetic text" }),
    ).toBeVisible();
    expect(mocks.loadGsap).not.toHaveBeenCalled();
  });
});
