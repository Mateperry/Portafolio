import { describe, expect, it } from "vitest";
import { getOrderedProjects, LEGACY_SLUGS, projects } from "./projects";
import { getTechnology, technologies } from "./technologies";

describe("datos de proyectos y tecnologías", () => {
  it("cada proyecto tiene un slug único en minúsculas con guiones", () => {
    const slugs = projects.map((project) => project.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
  });

  it("todas las keys de stack existen en technologies", () => {
    const missing = projects.flatMap((project) =>
      project.stack.filter((key) => !getTechnology(key)).map((key) => `${project.slug}: ${key}`),
    );
    expect(missing).toEqual([]);
  });

  it("las keys de tecnologías no se repiten", () => {
    const keys = technologies.map((tech) => tech.key);
    expect(new Set(keys).size).toBe(keys.length);
  });

  it("LEGACY_SLUGS apunta a slugs existentes", () => {
    const slugs = new Set(projects.map((project) => project.slug));
    for (const target of Object.values(LEGACY_SLUGS)) expect(slugs.has(target)).toBe(true);
  });

  it("ordena los proyectos Full Stack primero", () => {
    const kinds = getOrderedProjects().map((project) => project.kind);
    const firstFrontend = kinds.indexOf("frontend");
    expect(kinds.slice(firstFrontend).every((kind) => kind === "frontend")).toBe(true);
  });

  it("los enlaces externos usan https", () => {
    for (const project of projects) {
      for (const url of [project.repoUrl, project.demoUrl, project.videoUrl, project.docsUrl]) {
        if (url) expect(url).toMatch(/^https:\/\//);
      }
    }
  });
});
