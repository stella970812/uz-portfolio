<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Operational Commands

패키지 매니저: **bun 고정** — npm/yarn/pnpm 사용 금지.

```bash
bun dev          # 개발 서버 (http://localhost:3000)
bun run build    # 프로덕션 빌드
bun run lint     # ESLint 검사
```

패키지 설치:
```bash
bun add <package>
bun add -d <package>          # devDependency
bunx shadcn@latest add <component>   # shadcn/ui 컴포넌트 추가
```

# Project Context

개인 포트폴리오 사이트. AI 기반 인터랙션과 고급 애니메이션으로 차별화된 UX를 제공한다.

Tech Stack: Next.js 16 (App Router), React 19, TypeScript 5, Tailwind CSS v4, shadcn/ui, Magic UI, GSAP, Bun

# Golden Rules

## Immutable

- `.env.local` 커밋 금지. 환경변수는 반드시 `.env.local`에서 관리하고 `.gitignore`에 포함 확인.
- API 키·시크릿 하드코딩 절대 금지.
- `node_modules/next/dist/docs/`의 가이드를 먼저 확인한 후 Next.js API를 사용하라.

## Do's

- UI는 Tailwind 우선으로 구현하고, 폼·다이얼로그 등 복잡한 UI 패턴만 shadcn/ui 컴포넌트를 설치해 사용한다.
- 진입(mount) 애니메이션은 Magic UI 컴포넌트를 사용한다.
- 마우스 인터랙션·스크롤 기반 고급 애니메이션은 GSAP으로 구현한다.
- 컴포넌트는 필요한 시점에만 설치한다 (`bunx shadcn@latest add`).
- 답변과 코드 주석은 한국어로 작성한다.
- Server Component를 기본으로 사용하고, 클라이언트 상태·이벤트가 필요할 때만 `"use client"`를 추가한다.
- Tailwind v4 문법을 사용한다 — `@import "tailwindcss"` 방식, `tailwind.config.js` 없음.

## Don'ts

- `npm`, `yarn`, `pnpm` 사용 금지.
- Tailwind v3 문법(`tailwind.config.js`, `@tailwind base/components/utilities`) 사용 금지.
- `React.FC` 타입 사용 금지 — 반환 타입을 명시하거나 생략한다.
- 불필요한 `"use client"` 남발 금지.
- 이모지를 코드·주석에 사용 금지.

# Standards & References

## 코딩 컨벤션

- 파일명: `kebab-case` (예: `hero-section.tsx`)
- 컴포넌트명: `PascalCase`
- `app/` 내 라우트 세그먼트: Next.js App Router 규칙 준수 (`page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`)
- 공유 컴포넌트: `components/`
- 유틸 함수: `lib/`

## Git

- 커밋 메시지: `type(scope): 설명` (한국어 설명 허용)
- type: `feat`, `fix`, `style`, `refactor`, `chore`, `docs`

## Maintenance Policy

규칙과 실제 코드베이스 사이에 괴리가 발생하면 이 파일의 업데이트를 제안하라.
