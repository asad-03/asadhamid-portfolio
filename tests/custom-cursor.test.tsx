import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { CustomCursor } from "@/components/custom-cursor";

const mocks = vi.hoisted(() => {
  let capabilities = {
    ready: true,
    reducedMotion: false,
    coarsePointer: false,
    hoverCapable: true,
    enableCustomCursor: true,
  };
  const setters: Array<ReturnType<typeof vi.fn>> = [];
  const gsap = {
    set: vi.fn(),
    quickTo: vi.fn(() => {
      const setter = vi.fn();
      setters.push(setter);
      return setter;
    }),
    killTweensOf: vi.fn(),
  };

  return {
    get capabilities() {
      return capabilities;
    },
    setCapabilities(next: typeof capabilities) {
      capabilities = next;
    },
    setters,
    gsap,
    loadGsap: vi.fn(async () => ({ gsap, ScrollTrigger: {} })),
  };
});

vi.mock("@/components/motion/motion-provider", () => ({
  useMotionContext: () => mocks.capabilities,
}));
vi.mock("@/lib/animation/gsap", () => ({ loadGsap: mocks.loadGsap }));

beforeEach(() => {
  mocks.setCapabilities({
    ready: true,
    reducedMotion: false,
    coarsePointer: false,
    hoverCapable: true,
    enableCustomCursor: true,
  });
  mocks.setters.length = 0;
  vi.clearAllMocks();
  document.documentElement.removeAttribute("data-custom-cursor");
});

afterEach(() => {
  cleanup();
  document.documentElement.removeAttribute("data-custom-cursor");
  vi.restoreAllMocks();
});

function CursorFixture() {
  return (
    <>
      <CustomCursor />
      <div data-testid="default-target">Default</div>
      <div data-testid="view-target" data-cursor-mode="view">Project</div>
      <a data-testid="work-target" data-cursor-mode="work" href="#work">
        Work
      </a>
      <div data-testid="drag-target" data-cursor-mode="drag">Rail</div>
      <button data-testid="play-target" data-cursor-mode="play">Video</button>
      <button data-testid="pause-target" data-cursor-mode="pause">Video</button>
      <a data-testid="message-target" data-cursor-mode="message" href="https://wa.me/123">
        WhatsApp
      </a>
      <a data-testid="email-target" data-cursor-mode="email" href="mailto:asad@example.com">
        Email
      </a>
    </>
  );
}

async function renderInitializedCursor() {
  const view = render(<CursorFixture />);
  await waitFor(() =>
    expect(document.documentElement).toHaveAttribute("data-custom-cursor", "true"),
  );
  return view;
}

describe("GSAP contextual cursor", () => {
  it.each([
    ["default-target", ""],
    ["view-target", "View Project"],
    ["work-target", "View Work"],
    ["drag-target", "Drag"],
    ["play-target", "Play"],
    ["pause-target", "Pause"],
    ["message-target", "Message"],
    ["email-target", "Email"],
  ])("maps %s to its cursor label", async (testId, label) => {
    await renderInitializedCursor();

    fireEvent.pointerMove(screen.getByTestId(testId), { clientX: 120, clientY: 80 });

    expect(screen.getByTestId("custom-cursor")).toHaveTextContent(label);
    expect(screen.getByTestId("custom-cursor")).toHaveClass(
      label ? "custom-cursor--active" : "custom-cursor",
    );
  });

  it("resets to default when the pointer leaves a contextual target", async () => {
    await renderInitializedCursor();
    const workTarget = screen.getByTestId("work-target");

    fireEvent.pointerOver(workTarget);
    expect(screen.getByTestId("custom-cursor")).toHaveTextContent("View Work");

    fireEvent.pointerOut(workTarget, {
      relatedTarget: screen.getByTestId("default-target"),
    });

    expect(screen.getByTestId("custom-cursor")).toHaveTextContent("");
    expect(screen.getByTestId("custom-cursor")).not.toHaveClass(
      "custom-cursor--active",
    );
  });

  it("resets to default when the pointer leaves the window", async () => {
    await renderInitializedCursor();
    fireEvent.pointerMove(screen.getByTestId("view-target"));
    expect(screen.getByTestId("custom-cursor")).toHaveTextContent("View Project");

    fireEvent.pointerLeave(window);

    expect(screen.getByTestId("custom-cursor")).toHaveTextContent("");
  });

  it.each([
    { reducedMotion: true, coarsePointer: false, label: "reduced motion" },
    { reducedMotion: false, coarsePointer: true, label: "coarse pointer" },
  ])("stays disabled for $label", async ({ reducedMotion, coarsePointer }) => {
    mocks.setCapabilities({
      ...mocks.capabilities,
      reducedMotion,
      coarsePointer,
      enableCustomCursor: false,
    });

    render(<CursorFixture />);
    await Promise.resolve();

    expect(screen.queryByTestId("custom-cursor")).not.toBeInTheDocument();
    expect(document.documentElement).not.toHaveAttribute("data-custom-cursor");
    expect(mocks.loadGsap).not.toHaveBeenCalled();
  });

  it("removes pointer listeners, native-cursor ownership, and GSAP tweens on cleanup", async () => {
    const removeEventListener = vi.spyOn(window, "removeEventListener");
    const { unmount } = await renderInitializedCursor();
    const cursor = screen.getByTestId("custom-cursor");

    unmount();

    expect(removeEventListener).toHaveBeenCalledWith("pointermove", expect.any(Function));
    expect(removeEventListener).toHaveBeenCalledWith("pointerleave", expect.any(Function));
    expect(removeEventListener).toHaveBeenCalledWith("blur", expect.any(Function));
    expect(mocks.gsap.killTweensOf).toHaveBeenCalledWith(cursor);
    expect(document.documentElement).not.toHaveAttribute("data-custom-cursor");
  });
});
