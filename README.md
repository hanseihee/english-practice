# Daily English

원어민이 매일 쓰는 영어 표현 30가지를 한국어 의미 → 영어 문장 → 자연스러운 응답까지 대화 흐름으로 익히는 학습 사이트.

## Features

- **30개 핵심 패턴** — 의지·요청·의견·감정·설명 5개 카테고리로 분류
- **A↔B 대화 형식** — 모든 예문에 자연스러운 응답 페어
- **연습 모드** — 한국어를 영어로 영작하기 / 영어 문장에 응답하기
- **발음 재생** — 브라우저 내장 Web Speech API
- **진행률 추적, 셔플, 한글 가리기** 등 학습 보조 기능

## Tech

- Next.js 15 (App Router) · React 19
- TypeScript · Tailwind CSS 3
- Static-generated pattern pages

## Getting Started

```bash
npm install
npm run dev
```

http://localhost:3000 에서 확인.

## Scripts

```bash
npm run dev      # 개발 서버
npm run build    # 프로덕션 빌드
npm start        # 프로덕션 실행
```

## Structure

```
app/
  page.tsx              # 홈 (패턴 카드 그리드)
  patterns/[id]/        # 패턴 상세 (예문 + 응답)
  practice/             # 연습 모드 (영작/응답 두 가지 모드)
components/
  PatternCard.tsx
  ExampleConversation.tsx
  PracticeRunner.tsx
lib/
  data.ts               # 30개 패턴 + 120개 예문 데이터
```
