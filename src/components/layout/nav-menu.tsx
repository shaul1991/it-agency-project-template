// 네비게이션 메뉴 항목 정의
export type NavItem = {
  label: string;
  href: string;
};

export const NAV_ITEMS: NavItem[] = [
  { label: "홈", href: "/" },
  { label: "서비스", href: "/services" },
  { label: "포트폴리오", href: "/portfolio" },
  { label: "팀", href: "/team" },
  { label: "연락처", href: "/contact" },
];
