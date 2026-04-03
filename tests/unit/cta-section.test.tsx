import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { CtaSection } from "@/components/home/cta-section";

vi.mock("next/link", () => ({
  default: ({
    children,
    href,
    ...props
  }: {
    children: React.ReactNode;
    href: string;
    [key: string]: unknown;
  }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

describe("CtaSection 컴포넌트", () => {
  it("섹션 제목이 렌더링되어야 한다", () => {
    render(<CtaSection />);
    expect(
      screen.getByText("함께 시작할 준비가 되셨나요?")
    ).toBeInTheDocument();
  });

  it("무료 상담 신청 링크가 /contact로 연결되어야 한다", () => {
    render(<CtaSection />);
    const link = screen.getByText("무료 상담 신청").closest("a");
    expect(link).toHaveAttribute("href", "/contact");
  });

  it("설명 텍스트가 렌더링되어야 한다", () => {
    render(<CtaSection />);
    expect(
      screen.getByText(/프로젝트에 대해 이야기해 보세요/)
    ).toBeInTheDocument();
  });
});
