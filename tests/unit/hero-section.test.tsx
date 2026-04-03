import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { HeroSection } from "@/components/home/hero-section";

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

describe("HeroSection 컴포넌트", () => {
  it("헤드라인이 렌더링되어야 한다", () => {
    render(<HeroSection />);
    expect(screen.getByText("성장시킵니다")).toBeInTheDocument();
  });

  it("부제목이 렌더링되어야 한다", () => {
    render(<HeroSection />);
    expect(
      screen.getByText(/최신 기술 스택과 풍부한 경험으로/)
    ).toBeInTheDocument();
  });

  it("서비스 보기 링크가 /services로 연결되어야 한다", () => {
    render(<HeroSection />);
    const link = screen.getByText("서비스 보기").closest("a");
    expect(link).toHaveAttribute("href", "/services");
  });

  it("문의하기 링크가 /contact로 연결되어야 한다", () => {
    render(<HeroSection />);
    const link = screen.getByText("문의하기").closest("a");
    expect(link).toHaveAttribute("href", "/contact");
  });
});
