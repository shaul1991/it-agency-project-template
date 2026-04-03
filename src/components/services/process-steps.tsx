// 개발 프로세스 단계 데이터 타입
type ProcessStep = {
  step: number;
  title: string;
  description: string;
};

const PROCESS_STEPS: ProcessStep[] = [
  {
    step: 1,
    title: "요구사항 분석",
    description:
      "고객의 비즈니스 목표와 사용자 니즈를 심층 파악하여 프로젝트 범위와 기술 요구사항을 정의합니다.",
  },
  {
    step: 2,
    title: "설계",
    description:
      "시스템 아키텍처, UI/UX 와이어프레임, 데이터 모델을 설계하고 기술 스택을 확정합니다.",
  },
  {
    step: 3,
    title: "개발",
    description:
      "애자일 방식으로 스프린트를 운영하며 지속적으로 기능을 구현하고 코드 품질을 관리합니다.",
  },
  {
    step: 4,
    title: "테스트",
    description:
      "단위 테스트, 통합 테스트, E2E 테스트를 통해 기능과 성능, 보안을 철저히 검증합니다.",
  },
  {
    step: 5,
    title: "배포",
    description:
      "CI/CD 파이프라인을 통해 안전하게 프로덕션에 배포하고 모니터링 및 사후 지원을 제공합니다.",
  },
];

// 개발 프로세스 단계 컴포넌트
export function ProcessSteps() {
  return (
    <section className="bg-muted/30 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            우리의 작업 방식
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            체계적인 프로세스로 프로젝트를 성공적으로 완수합니다
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {PROCESS_STEPS.map((item) => (
            <div key={item.step} className="relative flex flex-col items-start">
              {/* 단계 번호 */}
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-xl font-bold text-primary-foreground">
                {item.step}
              </div>
              {/* 연결선 (마지막 아이템 제외) */}
              {item.step < PROCESS_STEPS.length && (
                <div className="absolute left-12 top-6 hidden h-0.5 w-full bg-border lg:block" />
              )}
              <h3 className="mt-4 text-base font-semibold text-foreground">{item.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
