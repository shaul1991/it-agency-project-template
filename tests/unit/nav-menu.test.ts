import { describe, it, expect } from "vitest";
import { NAV_ITEMS } from "@/components/layout/nav-menu";

describe("NAV_ITEMS", () => {
  it("5개의 네비게이션 항목이 있어야 한다", () => {
    expect(NAV_ITEMS).toHaveLength(5);
  });

  it("모든 항목에 label과 href가 있어야 한다", () => {
    for (const item of NAV_ITEMS) {
      expect(item.label).toBeTruthy();
      expect(item.href).toBeTruthy();
    }
  });

  it("올바른 페이지 경로를 포함해야 한다", () => {
    const hrefs = NAV_ITEMS.map((item) => item.href);
    expect(hrefs).toEqual([
      "/",
      "/services",
      "/portfolio",
      "/team",
      "/contact",
    ]);
  });

  it("한글 라벨을 사용해야 한다", () => {
    const labels = NAV_ITEMS.map((item) => item.label);
    expect(labels).toEqual(["홈", "서비스", "포트폴리오", "팀", "연락처"]);
  });
});
