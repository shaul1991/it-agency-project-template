import Link from "next/link";
import { Github, Linkedin, Mail, Phone } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { NAV_ITEMS } from "@/components/layout/nav-menu";

// 사이트 하단 Footer 컴포넌트
export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t bg-muted/50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* 회사 소개 */}
          <div className="space-y-3">
            <h3 className="text-lg font-bold text-primary">Shaul</h3>
            <p className="text-sm text-muted-foreground">
              혁신적인 기술 솔루션으로 비즈니스 성장을 돕는 IT 테크 에이전시입니다.
            </p>
          </div>

          {/* 빠른 링크 */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-foreground">
              빠른 링크
            </h4>
            <nav className="flex flex-col gap-2">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* 연락처 */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-foreground">연락처</h4>
            <div className="flex flex-col gap-2">
              <a
                href="mailto:contact@shaul.dev"
                className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <Mail className="h-4 w-4" />
                contact@shaul.dev
              </a>
              <a
                href="tel:+82-2-1234-5678"
                className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <Phone className="h-4 w-4" />
                02-1234-5678
              </a>
            </div>
          </div>

          {/* SNS 링크 */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-foreground">
              소셜 미디어
            </h4>
            <div className="flex gap-3">
              <a
                href="https://github.com/shaul1991"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <Separator className="my-8" />

        <p className="text-center text-sm text-muted-foreground">
          &copy; {currentYear} Shaul. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
