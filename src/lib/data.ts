import { Globe, Smartphone, Palette, Settings } from "lucide-react";
import type { LucideIcon } from "lucide-react";

// 서비스 데이터 타입
export type Service = {
  icon: LucideIcon;
  title: string;
  description: string;
};

// 포트폴리오 프로젝트 데이터 타입
export type Project = {
  title: string;
  description: string;
  tags: string[];
  imageUrl: string;
};

// 서비스 목록 데이터
export const SERVICES: Service[] = [
  {
    icon: Globe,
    title: "웹 개발",
    description:
      "최신 기술 스택으로 빠르고 안정적인 웹 애플리케이션을 구축합니다.",
  },
  {
    icon: Smartphone,
    title: "모바일 앱",
    description:
      "iOS와 Android를 아우르는 크로스 플랫폼 모바일 앱을 개발합니다.",
  },
  {
    icon: Palette,
    title: "UI/UX 디자인",
    description:
      "사용자 중심의 직관적이고 아름다운 인터페이스를 설계합니다.",
  },
  {
    icon: Settings,
    title: "기술 컨설팅",
    description:
      "비즈니스 목표에 맞는 최적의 기술 전략을 제안합니다.",
  },
];

// 포트폴리오 프로젝트 데이터
export const PROJECTS: Project[] = [
  {
    title: "이커머스 플랫폼",
    description: "대규모 온라인 쇼핑몰 구축 프로젝트",
    tags: ["Next.js", "TypeScript", "PostgreSQL"],
    imageUrl: "/images/placeholder-project-1.svg",
  },
  {
    title: "헬스케어 대시보드",
    description: "실시간 환자 데이터 모니터링 시스템",
    tags: ["React", "D3.js", "Node.js"],
    imageUrl: "/images/placeholder-project-2.svg",
  },
  {
    title: "핀테크 모바일 앱",
    description: "간편 결제 및 자산 관리 모바일 앱",
    tags: ["React Native", "Firebase", "Stripe"],
    imageUrl: "/images/placeholder-project-3.svg",
  },
];
