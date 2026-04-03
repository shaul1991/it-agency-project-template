import { describe, it, expect } from "vitest";
import { cn, getErrorMessage } from "@/lib/utils";

describe("cn 유틸리티 함수", () => {
  it("클래스를 합쳐야 한다", () => {
    expect(cn("foo", "bar")).toBe("foo bar");
  });

  it("조건부 클래스를 처리해야 한다", () => {
    expect(cn("foo", false && "bar", "baz")).toBe("foo baz");
  });

  it("Tailwind 클래스 충돌을 해결해야 한다", () => {
    expect(cn("p-4", "p-8")).toBe("p-8");
  });
});

describe("getErrorMessage 유틸리티 함수", () => {
  it("Error 인스턴스에서 메시지를 추출해야 한다", () => {
    expect(getErrorMessage(new Error("테스트 오류"))).toBe("테스트 오류");
  });

  it("문자열을 그대로 반환해야 한다", () => {
    expect(getErrorMessage("문자열 오류")).toBe("문자열 오류");
  });

  it("알 수 없는 타입을 문자열로 변환해야 한다", () => {
    expect(getErrorMessage(42)).toBe("42");
  });
});
