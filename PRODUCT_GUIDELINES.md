# English Memory Product Guidelines

이 문서는 English Memory App의 기준 문서입니다. 이후 모든 Sprint, 리팩토링, 기능 추가, 디자인 변경은 이 문서의 철학과 MVP 범위를 먼저 확인한 뒤 진행합니다.

## Product North Star

English Memory App은 사용자가 하루 5분 동안 한국어로 감정을 기록하고, 자연스러운 영어 표현으로 다시 만나는 미니멀 영어 일기 앱입니다.

목표는 기능이 많은 앱이 아니라, 매일 다시 열고 싶어지는 조용하고 단단한 경험입니다.

## Core Philosophy

- Less but Better.
- Apple Journal, Apple Notes, Reflect, Day One 수준의 단순함을 지향합니다.
- UI보다 글쓰기 경험이 먼저 보여야 합니다.
- 화려함보다 오래 사용해도 질리지 않는 안정감을 우선합니다.
- 기능 추가보다 구조 개선과 완성도를 우선합니다.
- PRD의 핵심 철학과 MVP 범위를 유지합니다.

## MVP Scope

MVP는 아래 흐름에 집중합니다.

1. 앱 실행
2. 오늘 날짜 확인
3. 오늘의 질문 확인
4. 한국어 답변 작성
5. AI 영어 변환 결과 확인
6. 피드백 확인
7. 저장
8. 기록 다시 보기

MVP 밖의 기능은 제품 경험을 해치지 않는 경우에만 검토합니다.

## Do Not Add Casually

- 커뮤니티, 팔로우, 공유 중심 기능
- 과한 통계, 레벨, 뱃지, 게임화
- 복잡한 검색/필터/태그 관리 UI
- AI가 매번 질문을 생성하는 구조
- 사용자가 글쓰기 전에 설정해야 하는 옵션들
- 랜딩 페이지식 설명 화면
- 장식 위주의 그래픽, 과한 애니메이션, 강한 그림자

## UX Principles

- 첫 화면에서 사용자가 해야 할 일을 3초 안에 이해해야 합니다.
- 버튼은 최소화합니다.
- 클릭 수를 줄입니다.
- 정보보다 콘텐츠를 강조합니다.
- 입력 화면에서는 UI보다 글이 먼저 보여야 합니다.
- 키보드가 올라와도 답답하지 않아야 합니다.
- 저장, 생성, 불러오기 상태는 구분해서 보여줍니다.
- 오류는 기술 용어가 아니라 사용자가 이해할 수 있는 문장으로 표현합니다.
- 모든 주요 터치 영역은 최소 44px 이상으로 유지합니다.

## Home Flow

Home의 목적은 하나입니다.

오늘 영어 일기를 시작하게 만드는 것.

Home에는 아래 요소만 유지합니다.

- 오늘 날짜
- 인사말
- 오늘의 질문
- 답변 시작 또는 작성 영역
- Continue 버튼
- 최근 기록 이동

불필요한 카드, 설명, 아이콘, 구분선은 추가하지 않습니다.

## Journal Writing Flow

작성 경험은 앱에서 가장 중요합니다.

- 입력 영역을 크게 둡니다.
- 버튼은 하나만 강조합니다.
- 입력 중 시선 이동을 최소화합니다.
- 한국어 작성에서 영어 결과 확인으로 자연스럽게 이어지게 합니다.
- 저장은 사용자의 명확한 선택처럼 느껴져야 합니다.

## Result Flow

Result 화면의 주인공은 영어 결과입니다.

권장 순서:

1. 한국어 원문
2. 영어 결과
3. AI Feedback
4. Save
5. Edit

한국어는 보조 정보로 두고, 영어 문장은 가장 읽기 좋게 보여줍니다.

## History And Detail

History는 Apple Notes처럼 조용한 리스트 중심으로 만듭니다.

- 카드 사용 최소화
- 날짜 그룹
- 넉넉한 여백
- 빠르게 훑어보기 쉬운 구조

Detail은 읽기 좋은 화면이어야 합니다.

- 불필요한 아이콘 제거
- 버튼 최소화
- 한국어, 영어, 피드백의 스크롤 흐름을 자연스럽게 유지

## Question Engine Rules

AI가 질문을 생성하지 않습니다.

질문은 사람이 만든 질문 라이브러리에서 선택합니다.

기본 카테고리:

- morning
- night
- gratitude
- stress
- school
- work
- travel
- relationship
- random

Question Engine은 아래를 지원해야 합니다.

- 오늘의 질문
- 다른 질문 보기
- 질문 새로고침
- 최근 질문 반복 최소화
- 시간대 고려
- 카테고리 기반 선택
- 향후 수천 개 질문까지 확장 가능한 구조

## AI Architecture

OpenAI 의존 코드는 앱 전체에 퍼지면 안 됩니다.

AI 기능은 아래처럼 분리합니다.

- `services/ai/rewrite.ts`
- `services/ai/translate.ts`
- `services/ai/feedback.ts`
- `services/ai/summary.ts`

모델 변경, 비용 최적화, mock 모드 전환이 쉬운 구조를 유지합니다.

API 키는 절대 클라이언트 코드나 Git에 저장하지 않습니다. 실제 OpenAI 연동은 Firebase Functions Secret을 통해 처리합니다.

## Firebase Principles

Firestore 기본 journal 모델:

- `id`
- `date`
- `questionId`
- `question`
- `korean`
- `english`
- `createdAt`
- `updatedAt`

추후 확장 필드:

- `favorite`
- `tag`
- `mood`

데이터 모델은 확장 가능하게 두되, 화면에 기능을 성급히 노출하지 않습니다.

## Design System

### Colors

- Background: `#F7F7F5`
- Primary Text: `#111111`
- Secondary Text: `#6B6B6B`
- Divider: `#E6E6E6`
- Primary Button: `#111111`
- Primary Button Text: `#FFFFFF`
- Accent: `#3A7AFE`
- Error: `#E5484D`
- Success: `#2E8B57`

### Typography

- Title: 34px Bold
- Large Section: 28px Semibold
- Question: 24px Medium
- Body: 17px Regular
- Caption: 13px Regular
- Button: 17px Semibold

Line height는 넉넉하게 유지합니다.

### Spacing

허용 간격:

- 8
- 16
- 24
- 32
- 48
- 64

임의 간격을 늘리지 않습니다.

### Radius

- Button: 18
- Card: 20
- Input: 20
- Dialog: 28

### Icons

- Lucide Icon 사용
- 크기는 18, 20, 24만 사용
- 같은 의미의 아이콘은 하나로 통일

### Motion

허용:

- Fade
- Slide
- Scale 0.98 to 1.0
- Duration 180ms to 250ms

과한 애니메이션은 금지합니다.

### Shadows And Effects

- 큰 그림자 금지
- 필요하면 `shadow-sm` 정도만 사용
- Blur, Gradient, Neumorphism, Glassmorphism 금지
- 카드 남발 금지

## Code Structure

권장 구조:

- `src/components`
- `src/features`
- `src/services`
- `src/hooks`
- `src/lib`
- `src/types`
- `src/utils`
- `src/constants`
- `src/questions`
- `src/styles`

중복 코드는 제거하고, 기존 프로젝트와 자연스럽게 연결되는 구조를 우선합니다.

## Code Quality

- 타입 안정성을 강화합니다.
- `any` 사용을 피합니다.
- API 호출, Firebase 접근, AI 호출을 명확히 분리합니다.
- 불필요한 렌더링을 줄입니다.
- import와 코드 스타일을 일관되게 유지합니다.
- Lazy loading, memoization, Firebase 호출 최소화는 체감 성능에 도움이 되는 범위에서 적용합니다.

## Required Sprint Artifacts

중요한 Sprint 후에는 반드시 문서를 업데이트합니다.

- `TODO.md`
- `REPORT.md`
- 필요 시 이 `PRODUCT_GUIDELINES.md`

REPORT에는 완료한 작업, 변경 이유, 구조 개선, 성능 개선, 발견한 문제, 추천 리팩토링, 다음 Sprint 제안, PM에게 제안, 위험 요소를 기록합니다.

## Current Deployment Notes

- GitHub repository: `https://github.com/kimjjyun/oneline.git`
- Firebase project: `oneline-de54a`
- Hosting URL: `https://oneline-de54a.web.app`
- Current AI mode: `mock`

실제 OpenAI 연동은 Firebase Blaze 전환 후 `OPENAI_API_KEY`를 Secret으로 등록하고 Functions를 배포합니다.
