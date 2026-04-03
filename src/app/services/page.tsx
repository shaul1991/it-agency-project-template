import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ServiceCard } from "@/components/services/service-card";
import { ProcessSteps } from "@/components/services/process-steps";
import { SERVICE_DETAILS } from "@/lib/data";

export const metadata: Metadata = {
  title: "서비스",
  description:
    "Shaul이 제공하는 웹 개발, 모바일 앱, UI/UX 디자인, 기술 컨설팅 서비스를 확인하세요.",
};

export default function ServicesPage() {
  return (
    <>
      {/* 페이지 헤더 */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              서비스
            </h1>
            <p className="mt-6 text-lg text-muted-foreground">
              고객의 비즈니스 목표 달성을 위해 기획부터 배포까지, 전 과정을 함께합니다. 최신
              기술과 검증된 방법론으로 최고의 결과물을 만들어냅니다.
            </p>
          </div>
        </div>
      </section>

      {/* 서비스 목록 */}
      <section className="pb-20 sm:pb-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2">
            {SERVICE_DETAILS.map((service) => (
              <ServiceCard key={service.title} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* 개발 프로세스 */}
      <ProcessSteps />

      {/* CTA */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl rounded-2xl bg-primary px-6 py-16 text-center sm:px-16">
            <h2 className="text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl">
              프로젝트를 시작할 준비가 되셨나요?
            </h2>
            <p className="mt-4 text-lg text-primary-foreground/80">
              어떤 서비스가 필요한지 말씀해 주세요. 최적의 솔루션을 함께 찾겠습니다.
            </p>
            <div className="mt-10">
              <Button asChild size="lg" variant="secondary" className="font-semibold">
                <Link href="/contact">
                  프로젝트 문의하기
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
