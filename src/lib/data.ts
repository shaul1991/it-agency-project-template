import { Globe, Smartphone, Palette, Settings } from "lucide-react";
import type { LucideIcon } from "lucide-react";

// 서비스 데이터 타입
export type Service = {
  icon: LucideIcon;
  title: string;
  description: string;
};

// 서비스 상세 데이터 타입 (서비스 페이지용)
export type ServiceDetail = {
  icon: LucideIcon;
  title: string;
  description: string;
  features: string[];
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
    description: "최신 기술 스택으로 빠르고 안정적인 웹 애플리케이션을 구축합니다.",
  },
  {
    icon: Smartphone,
    title: "모바일 앱",
    description: "iOS와 Android를 아우르는 크로스 플랫폼 모바일 앱을 개발합니다.",
  },
  {
    icon: Palette,
    title: "UI/UX 디자인",
    description: "사용자 중심의 직관적이고 아름다운 인터페이스를 설계합니다.",
  },
  {
    icon: Settings,
    title: "기술 컨설팅",
    description: "비즈니스 목표에 맞는 최적의 기술 전략을 제안합니다.",
  },
];

// 서비스 상세 목록 데이터 (서비스 페이지용)
export const SERVICE_DETAILS: ServiceDetail[] = [
  {
    icon: Globe,
    title: "웹 개발",
    description:
      "React와 Next.js를 기반으로 빠르고 확장 가능한 웹 애플리케이션을 구축합니다. SEO 최적화와 성능을 모두 고려한 풀스택 솔루션을 제공합니다.",
    features: [
      "Next.js App Router 기반 서버 컴포넌트",
      "TypeScript 100% 타입 안전성",
      "PostgreSQL / Prisma / Drizzle ORM",
      "Tailwind CSS 반응형 UI",
      "CI/CD 파이프라인 구축",
    ],
  },
  {
    icon: Smartphone,
    title: "모바일 앱",
    description:
      "React Native를 활용해 iOS와 Android에서 모두 동작하는 크로스 플랫폼 모바일 앱을 개발합니다. 네이티브 수준의 성능과 경험을 제공합니다.",
    features: [
      "React Native + Expo 개발 환경",
      "iOS / Android 동시 지원",
      "오프라인 지원 및 푸시 알림",
      "앱스토어 배포 및 업데이트 관리",
      "네이티브 모듈 연동",
    ],
  },
  {
    icon: Palette,
    title: "UI/UX 디자인",
    description:
      "사용자 리서치부터 프로토타입, 최종 디자인까지 사용자 중심 설계 프로세스를 제공합니다. 개발자와 밀접하게 협업하여 구현 가능한 디자인을 만듭니다.",
    features: [
      "사용자 인터뷰 및 리서치",
      "와이어프레임 및 프로토타입",
      "Figma 디자인 시스템 구축",
      "접근성(WCAG) 준수 디자인",
      "디자인-개발 핸드오프",
    ],
  },
  {
    icon: Settings,
    title: "기술 컨설팅",
    description:
      "비즈니스 목표에 맞는 최적의 기술 아키텍처와 전략을 제안합니다. 기존 시스템 현대화부터 신규 서비스 기획까지 폭넓은 기술 자문을 제공합니다.",
    features: [
      "기술 스택 선정 및 아키텍처 설계",
      "레거시 시스템 마이그레이션",
      "클라우드 인프라 최적화",
      "성능 및 보안 감사",
      "개발팀 역량 강화 교육",
    ],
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
