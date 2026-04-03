import { describe, it, expect } from "vitest";
import { SERVICES, PROJECTS } from "@/lib/data";

describe("SERVICES 데이터", () => {
  it("4개의 서비스가 정의되어야 한다", () => {
    expect(SERVICES).toHaveLength(4);
  });

  it("각 서비스에 필수 필드가 있어야 한다", () => {
    for (const service of SERVICES) {
      expect(service.icon).toBeDefined();
      expect(service.title).toBeTruthy();
      expect(service.description).toBeTruthy();
    }
  });
});

describe("PROJECTS 데이터", () => {
  it("3개의 프로젝트가 정의되어야 한다", () => {
    expect(PROJECTS).toHaveLength(3);
  });

  it("각 프로젝트에 필수 필드가 있어야 한다", () => {
    for (const project of PROJECTS) {
      expect(project.title).toBeTruthy();
      expect(project.description).toBeTruthy();
      expect(project.tags.length).toBeGreaterThan(0);
      expect(project.imageUrl).toBeTruthy();
    }
  });
});
