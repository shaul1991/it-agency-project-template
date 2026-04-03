import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { PortfolioHighlight } from "@/components/home/portfolio-highlight";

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

vi.mock("next/image", () => ({
  default: (props: { src: string; alt: string; [key: string]: unknown }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={props.src} alt={props.alt} />
  ),
}));

describe("PortfolioHighlight 컴포넌트", () => {
  it("섹션 제목이 렌더링되어야 한다", () => {
    render(<PortfolioHighlight />);
    expect(screen.getByText("최근 프로젝트")).toBeInTheDocument();
  });

  it("3개의 프로젝트 카드가 렌더링되어야 한다", () => {
    render(<PortfolioHighlight />);
    expect(screen.getByText("이커머스 플랫폼")).toBeInTheDocument();
    expect(screen.getByText("헬스케어 대시보드")).toBeInTheDocument();
    expect(screen.getByText("핀테크 모바일 앱")).toBeInTheDocument();
  });

  it("기술 태그 배지가 렌더링되어야 한다", () => {
    render(<PortfolioHighlight />);
    expect(screen.getByText("Next.js")).toBeInTheDocument();
    expect(screen.getByText("React Native")).toBeInTheDocument();
    expect(screen.getByText("D3.js")).toBeInTheDocument();
  });

  it("전체 포트폴리오 보기 링크가 /portfolio로 연결되어야 한다", () => {
    render(<PortfolioHighlight />);
    const link = screen.getByText("전체 포트폴리오 보기").closest("a");
    expect(link).toHaveAttribute("href", "/portfolio");
  });
});
