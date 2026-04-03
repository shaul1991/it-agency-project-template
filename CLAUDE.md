# CLAUDE.md — AI 에이전트 코딩 가이드

이 파일은 AI 에이전트(Claude, Codex 등)가 이 프로젝트에서 코딩할 때 따라야 하는 지침입니다.

## 프로젝트 개요

- **프레임워크**: Next.js 15 (App Router)
- **언어**: TypeScript (strict 모드)
- **스타일링**: Tailwind CSS + shadcn/ui
- **데이터베이스**: PostgreSQL + Drizzle ORM
- **테스트**: Vitest (단위/통합) + Playwright (E2E)

## 핵심 원칙

1. **단순함 우선**: 복잡한 추상화보다 직관적인 코드
2. **타입 안전성**: `any` 타입 사용 금지, TypeScript strict 모드 준수
3. **서버 컴포넌트 우선**: `'use client'`는 반드시 필요한 경우에만
4. **테스트 포함**: 모든 기능 코드에는 테스트가 함께 있어야 함
5. **한글 주석**: 주석과 문서는 한글로 작성

## 파일 구조 규칙

```
src/
├── app/                 # Next.js App Router (페이지 및 API)
│   ├── (auth)/         # 인증 관련 페이지 그룹
│   ├── api/            # API Route Handlers
│   ├── layout.tsx      # 루트 레이아웃
│   └── page.tsx        # 홈 페이지
├── components/
│   ├── ui/             # shadcn/ui 기본 컴포넌트 (수정 금지)
│   └── [feature]/      # 기능별 컴포넌트 (예: auth/, dashboard/)
├── lib/
│   ├── db/             # Drizzle 스키마 및 DB 클라이언트
│   └── utils.ts        # 공통 유틸리티
├── hooks/              # 커스텀 React hooks
└── types/              # 공유 TypeScript 타입
```

## 코드 스타일

### TypeScript

```typescript
// ✅ 좋음: 명시적 타입, named export
export type UserProfile = {
  id: string;
  email: string;
  name: string | null;
};

// ❌ 나쁨: any 타입, default export (페이지 제외)
export default function Component(props: any) {}
```

### React 컴포넌트

```typescript
// ✅ 좋음: 함수형 컴포넌트, Props 타입 명시
type ButtonProps = {
  label: string;
  onClick: () => void;
  disabled?: boolean;
};

export function Button({ label, onClick, disabled = false }: ButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="rounded-md bg-primary px-4 py-2 text-primary-foreground"
    >
      {label}
    </button>
  );
}
```

### 파일 및 변수 명명

- **파일명**: `kebab-case.tsx` (예: `user-profile.tsx`)
- **컴포넌트명**: `PascalCase` (예: `UserProfile`)
- **변수/함수명**: `camelCase` (예: `getUserById`)
- **타입/인터페이스명**: `PascalCase` (예: `UserProfile`)
- **상수명**: `UPPER_SNAKE_CASE` (예: `MAX_FILE_SIZE`)

## API Route 작성 규칙

```typescript
// src/app/api/users/route.ts
import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { users } from "@/lib/db/schema";

// ✅ 에러 처리 포함, 타입 명시
export async function GET() {
  try {
    const allUsers = await db.select().from(users);
    return NextResponse.json({ success: true, data: allUsers });
  } catch (error) {
    console.error("사용자 목록 조회 실패:", error);
    return NextResponse.json(
      { success: false, error: "서버 오류가 발생했습니다." },
      { status: 500 }
    );
  }
}
```

## 데이터베이스 규칙

```typescript
// ✅ 좋음: Drizzle ORM 사용
const user = await db.select().from(users).where(eq(users.id, userId)).limit(1);

// ❌ 나쁨: 직접 SQL 문자열 사용
const result = await db.execute(`SELECT * FROM users WHERE id = '${userId}'`);
```

- 스키마 변경 시 반드시 `npm run db:generate`로 마이그레이션 생성
- 마이그레이션은 `src/lib/db/migrations/`에 보관
- 프로덕션 DB 직접 수정 금지

## 테스트 작성 규칙

```typescript
// tests/unit/utils.test.ts
import { describe, it, expect } from "vitest";
import { cn } from "@/lib/utils";

describe("cn 함수", () => {
  it("클래스를 합쳐야 한다", () => {
    expect(cn("foo", "bar")).toBe("foo bar");
  });
});
```

- 테스트 파일 위치: `tests/unit/`, `tests/integration/`, `tests/e2e/`
- 테스트 설명은 한글로 작성 (`it("~해야 한다")`)
- 모든 유틸리티 함수에 단위 테스트 필수
- API 엔드포인트에 통합 테스트 권장

## 환경 변수 규칙

- 민감한 값은 절대 코드에 하드코딩하지 말 것
- 새로운 환경 변수 추가 시 `.env.example`에 키만 추가
- 서버 환경 변수는 `src/lib/env.ts`에서 중앙 관리 (선택)

## Git 커밋 규칙

커밋 메시지는 [Conventional Commits](https://www.conventionalcommits.org/ko/) 형식:

```
feat: 사용자 프로필 페이지 추가
fix: 로그인 세션 만료 처리 수정
chore: 패키지 의존성 업데이트
docs: API 사용법 문서화
test: 사용자 서비스 단위 테스트 추가
refactor: 인증 미들웨어 구조 개선
```

## PR 규칙

- 하나의 PR = 하나의 기능/버그 수정
- PR 설명에 변경 사항과 테스트 방법 명시
- 모든 CI 체크 통과 후 머지
- 코드 리뷰는 CTO 또는 시니어 엔지니어 필수

## 주의 사항

- `node_modules/` 절대 커밋하지 말 것
- `.env`, `.env.local` 절대 커밋하지 말 것
- `console.log` 프로덕션 코드에 남기지 말 것 (경고 처리됨)
- TypeScript 타입 오류는 `@ts-ignore`로 무시하지 말 것
