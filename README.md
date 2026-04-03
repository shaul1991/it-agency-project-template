# IT 에이전시 프로젝트 템플릿

IT 테크 에이전시의 표준 프로젝트 보일러플레이트입니다.

## 기술 스택

| 분류         | 기술                     |
| ------------ | ------------------------ |
| 프레임워크   | Next.js 15 (App Router)  |
| 언어         | TypeScript (strict)      |
| 스타일링     | Tailwind CSS + shadcn/ui |
| 데이터베이스 | PostgreSQL + Drizzle ORM |
| 인증         | Auth.js v5 (NextAuth)    |
| 테스트       | Vitest + Playwright      |
| CI/CD        | GitHub Actions           |

## 시작하기

### 필수 조건

- Node.js 20+
- PostgreSQL 데이터베이스

### 설치

```bash
# 의존성 설치
npm install

# 환경 변수 설정
cp .env.example .env.local
# .env.local 파일 편집

# DB 마이그레이션
npm run db:migrate

# 개발 서버 실행
npm run dev
```

## 스크립트

| 명령어                | 설명                  |
| --------------------- | --------------------- |
| `npm run dev`         | 개발 서버 실행        |
| `npm run build`       | 프로덕션 빌드         |
| `npm run lint`        | ESLint 검사           |
| `npm run format`      | Prettier 포맷팅       |
| `npm run typecheck`   | TypeScript 타입 검사  |
| `npm run test`        | 단위/통합 테스트 실행 |
| `npm run test:e2e`    | E2E 테스트 실행       |
| `npm run db:generate` | DB 마이그레이션 생성  |
| `npm run db:migrate`  | DB 마이그레이션 적용  |
| `npm run db:studio`   | Drizzle Studio 실행   |

## 프로젝트 구조

```
src/
├── app/          # Next.js App Router
├── components/   # React 컴포넌트
├── lib/          # 유틸리티 및 DB 클라이언트
├── hooks/        # 커스텀 React hooks
└── types/        # TypeScript 타입 정의
```

## 코딩 가이드

[CLAUDE.md](./CLAUDE.md) 파일을 참조하세요.
