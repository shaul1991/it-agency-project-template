import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { Footer } from "@/components/layout/footer";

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

describe("Footer 컴포넌트", () => {
  it("회사명이 렌더링되어야 한다", () => {
    render(<Footer />);
    expect(screen.getByText("Shaul")).toBeInTheDocument();
  });

  it("회사 소개 문구가 표시되어야 한다", () => {
    render(<Footer />);
    expect(
      screen.getByText(/혁신적인 기술 솔루션/)
    ).toBeInTheDocument();
  });

  it("빠른 링크 섹션이 렌더링되어야 한다", () => {
    render(<Footer />);
    expect(screen.getByText("빠른 링크")).toBeInTheDocument();
  });

  it("연락처 정보가 표시되어야 한다", () => {
    render(<Footer />);
    expect(screen.getByText("contact@shaul.dev")).toBeInTheDocument();
    expect(screen.getByText("02-1234-5678")).toBeInTheDocument();
  });

  it("저작권 표시가 렌더링되어야 한다", () => {
    render(<Footer />);
    const year = new Date().getFullYear();
    expect(
      screen.getByText(`© ${year} Shaul. All rights reserved.`)
    ).toBeInTheDocument();
  });

  it("SNS 링크가 렌더링되어야 한다", () => {
    render(<Footer />);
    expect(screen.getByLabelText("GitHub")).toBeInTheDocument();
    expect(screen.getByLabelText("LinkedIn")).toBeInTheDocument();
  });

  it("SNS 링크가 새 탭에서 열려야 한다", () => {
    render(<Footer />);
    const github = screen.getByLabelText("GitHub");
    expect(github).toHaveAttribute("target", "_blank");
    expect(github).toHaveAttribute("rel", "noopener noreferrer");
  });
});
