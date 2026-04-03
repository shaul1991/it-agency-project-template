import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { Header } from "@/components/layout/header";

// Next.js 모듈 모킹
vi.mock("next/navigation", () => ({
  usePathname: () => "/",
}));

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

describe("Header 컴포넌트", () => {
  it("로고가 렌더링되어야 한다", () => {
    render(<Header />);
    expect(screen.getByText("Shaul")).toBeInTheDocument();
  });

  it("로고가 홈으로 링크되어야 한다", () => {
    render(<Header />);
    const logo = screen.getByText("Shaul");
    expect(logo.closest("a")).toHaveAttribute("href", "/");
  });

  it("데스크톱 네비게이션 링크가 렌더링되어야 한다", () => {
    render(<Header />);
    expect(screen.getByText("서비스")).toBeInTheDocument();
    expect(screen.getByText("포트폴리오")).toBeInTheDocument();
    expect(screen.getByText("팀")).toBeInTheDocument();
    expect(screen.getByText("연락처")).toBeInTheDocument();
  });

  it("모바일 메뉴 버튼이 렌더링되어야 한다", () => {
    render(<Header />);
    expect(screen.getByLabelText("메뉴 열기")).toBeInTheDocument();
  });

  it("sticky 헤더 클래스가 적용되어야 한다", () => {
    render(<Header />);
    const header = document.querySelector("header");
    expect(header).toHaveClass("sticky", "top-0", "z-50");
  });
});
