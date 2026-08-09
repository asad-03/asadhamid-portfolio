import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

function sourceFiles(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) return sourceFiles(path);
    return /\.(ts|tsx)$/.test(entry.name) ? [path] : [];
  });
}

describe("final motion ownership", () => {
  it("retains Motion only for isolated mobile-menu presence behavior", () => {
    const runtimeFiles = ["app", "components", "hooks", "lib"].flatMap(
      sourceFiles,
    );
    const motionImports = runtimeFiles.filter((path) =>
      readFileSync(path, "utf8").includes('from "motion/react"'),
    );

    expect(motionImports).toEqual([join("components", "site-header.tsx")]);
    expect(readFileSync("package.json", "utf8")).toContain('"motion"');
  });

  it("keeps project media free of independent viewport animation ownership", () => {
    const projectMedia = readFileSync(
      "components/projects/project-media.tsx",
      "utf8",
    );

    expect(projectMedia).not.toContain("whileInView");
    expect(projectMedia).not.toContain("useReducedMotion");
    expect(projectMedia).not.toContain("<motion.");
  });
});
