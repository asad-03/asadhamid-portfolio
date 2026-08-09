import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { MediaFallback } from "@/components/media-fallback";

const fallbackSrc = "/placeholders/project-grid.svg";

function renderMedia(src = "/projects/project-01.webp", alt = "Project screenshot") {
  return render(
    <MediaFallback
      src={src}
      fallbackSrc={fallbackSrc}
      alt={alt}
      sizes="100vw"
    />,
  );
}

afterEach(cleanup);

describe("MediaFallback", () => {
  it("initially attempts the supplied image instead of the fallback", () => {
    renderMedia();

    expect(screen.getByRole("img", { name: "Project screenshot" })).toHaveAttribute(
      "src",
      expect.stringContaining("project-01.webp"),
    );
  });

  it("preloads an explicitly designated above-the-fold image", () => {
    render(
      <MediaFallback
        src="/images/ahmad-portrait.png"
        fallbackSrc="/placeholders/portrait.svg"
        alt="Asad Hamid portrait"
        sizes="(max-width: 767px) 78vw, 42vw"
        preload
      />,
    );

    expect(
      document.head.querySelector('link[rel="preload"][as="image"]'),
    ).not.toBeNull();
  });

  it("uses the fallback only after the supplied image fails", () => {
    renderMedia();
    const image = screen.getByRole("img", { name: "Project screenshot" });

    fireEvent.error(image);

    expect(image).toHaveAttribute("src", expect.stringContaining("project-grid.svg"));
  });

  it("retries the real image when src changes after a failure", () => {
    const { rerender } = renderMedia();
    fireEvent.error(screen.getByRole("img", { name: "Project screenshot" }));

    rerender(
      <MediaFallback
        src="/projects/project-02.webp"
        fallbackSrc={fallbackSrc}
        alt="Project screenshot"
        sizes="100vw"
      />,
    );

    expect(screen.getByRole("img", { name: "Project screenshot" })).toHaveAttribute(
      "src",
      expect.stringContaining("project-02.webp"),
    );
  });

  it("isolates a failed image from other project images", () => {
    render(
      <>
        <MediaFallback
          src="/projects/project-01.webp"
          fallbackSrc={fallbackSrc}
          alt="First project screenshot"
          sizes="50vw"
        />
        <MediaFallback
          src="/projects/project-02.webp"
          fallbackSrc={fallbackSrc}
          alt="Second project screenshot"
          sizes="50vw"
        />
      </>,
    );

    fireEvent.error(screen.getByRole("img", { name: "First project screenshot" }));

    expect(screen.getByRole("img", { name: "First project screenshot" })).toHaveAttribute(
      "src",
      expect.stringContaining("project-grid.svg"),
    );
    expect(screen.getByRole("img", { name: "Second project screenshot" })).toHaveAttribute(
      "src",
      expect.stringContaining("project-02.webp"),
    );
  });
});
