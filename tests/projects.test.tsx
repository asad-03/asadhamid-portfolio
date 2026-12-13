import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Projects } from "@/components/projects";
import { ProjectMeta } from "@/components/projects/project-meta";
import { siteContent } from "@/lib/content";
import type { Project } from "@/lib/content";

const baseProject: Project = {
  id: "test-project",
  title: "Test Project",
  platform: "Agency Support",
  year: "2026",
  scope: ["Agency development support"],
  summary: "Responsive frontend development for an agency delivery team.",
  image: "/projects/project-01.webp",
  accent: "#d6ff49",
};

afterEach(cleanup);

describe("Projects", () => {
  it("renders the centralized studio-led section introduction", () => {
    render(<Projects />);
    expect(screen.getByText("02 / SELECTED WORK")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Work we've shipped as a studio. For real businesses." })).toBeInTheDocument();
    expect(screen.getByText("A selection of Shopify, WordPress, and Webflow projects my partner and I have delivered — for our own clients and as the build team behind agency partners.")).toBeInTheDocument();
  });

  it("renders all six projects in the approved editorial composition", () => {
    const { container } = render(<Projects />);
    expect(container.querySelectorAll(".featured-project")).toHaveLength(2);
    expect(container.querySelectorAll(".project-card")).toHaveLength(4);
    expect(container.querySelectorAll(".featured-project--opening")).toHaveLength(1);
    expect(container.querySelectorAll(".featured-project--closing")).toHaveLength(1);
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(6);
  });

  it("keeps Projects 2 through 5 as four direct sibling cards without a DOM divider", () => {
    const { container } = render(<Projects />);
    const pairs = container.querySelector(".projects__pairs");
    const cards = Array.from(pairs?.children ?? []);

    expect(pairs).not.toBeNull();
    expect(cards).toHaveLength(4);
    expect(cards.every((child) => child.matches(".project-card"))).toBe(true);
    expect(pairs?.querySelector(".projects__pairs-divider")).not.toBeInTheDocument();
    expect(
      cards.map((card) => within(card as HTMLElement).getByRole("heading", { level: 3 }).textContent),
    ).toEqual(["Amanda Jean NYC", "INCRELEX", "Otto Tiles & Design", "Aldan American"]);

    for (const title of [
      "Amanda Jean NYC",
      "INCRELEX",
      "Otto Tiles & Design",
      "Aldan American",
    ]) {
      expect(screen.getAllByRole("heading", { level: 3, name: title })).toHaveLength(1);
    }
  });

  it("renders three semantic non-interactive scope items for every project", () => {
    render(<Projects />);

    for (const project of siteContent.projects) {
      const scope = screen.getByRole("list", { name: `${project.title} services` });
      const items = within(scope).getAllByRole("listitem");

      expect(items).toHaveLength(3);
      for (const item of items) {
        expect(item.querySelector("a, button")).toBeNull();
      }
    }
  });

  it("gives every project screenshot a descriptive name", () => {
    render(<Projects />);
    const images = screen.getAllByRole("img");
    expect(images).toHaveLength(6);
    for (const image of images) {
      expect(image).toHaveAccessibleName(/Screenshot of the .+ project/i);
    }
  });

  it("renders all six project links with safe external-link behavior", () => {
    render(<Projects />);

    for (const project of siteContent.projects) {
      const link = screen.getByRole("link", {
        name: `View ${project.title} project`,
      });
      expect(link).toHaveAttribute("href", project.href);
      if (project.linkType === "internal") {
        expect(link).not.toHaveAttribute("target");
      } else {
        expect(link).toHaveAttribute("target", "_blank");
        expect(link).toHaveAttribute("rel", "noopener noreferrer");
      }
    }
  });
});

describe("ProjectMeta", () => {
  it("omits result markup when no verified result exists", () => {
    const { container } = render(<ProjectMeta project={baseProject} index={0} />);
    expect(container.querySelector(".project-meta__result")).not.toBeInTheDocument();
  });

  it("renders verified result data when supplied", () => {
    render(
      <ProjectMeta
        project={{ ...baseProject, result: { label: "Verified", value: "Owner supplied" } }}
        index={0}
      />,
    );
    expect(screen.getByText("Verified")).toBeInTheDocument();
    expect(screen.getByText("Owner supplied")).toBeInTheDocument();
  });

  it("uses App Router navigation for internal project links", () => {
    render(
      <ProjectMeta
        project={{ ...baseProject, href: "/work/test-project", linkType: "internal" }}
        index={0}
      />,
    );
    const link = screen.getByRole("link", { name: /view test project project/i });
    expect(link).toHaveAttribute("href", "/work/test-project");
    expect(link).not.toHaveAttribute("target");
    expect(link).not.toHaveAttribute("rel");
  });

  it("marks external live-project links safely", () => {
    render(
      <ProjectMeta
        project={{ ...baseProject, href: "https://example.com", linkType: "external" }}
        index={0}
      />,
    );
    const link = screen.getByRole("link", { name: /view test project project/i });
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("does not render a fake link for projects without href", () => {
    render(<ProjectMeta project={baseProject} index={0} />);
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
    expect(screen.getByText("Project link to be supplied")).toBeInTheDocument();
  });
});
