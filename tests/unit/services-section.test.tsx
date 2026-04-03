import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { ServicesSection } from "@/components/home/services-section";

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

describe("ServicesSection 컴포넌트", () => {
  it("섹션 제목이 렌더링되어야 한다", () => {
    render(<ServicesSection />);
    expect(screen.getByText("우리가 하는 일")).toBeInTheDocument();
  });

  it("4개의 서비스 카드가 렌더링되어야 한다", () => {
    render(<ServicesSection />);
    expect(screen.getByText("웹 개발")).toBeInTheDocument();
    expect(screen.getByText("모바일 앱")).toBeInTheDocument();
    expect(screen.getByText("UI/UX 디자인")).toBeInTheDocument();
    expect(screen.getByText("기술 컨설팅")).toBeInTheDocument();
  });

  it("모든 서비스 보기 링크가 /services로 연결되어야 한다", () => {
    render(<ServicesSection />);
    const link = screen.getByRole("link", { name: "모든 서비스 보기" });
    expect(link).toHaveAttribute("href", "/services");
  });
});
