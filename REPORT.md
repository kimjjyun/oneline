# Sprint Report

## 완료한 작업

- 프로젝트 전체 구조를 검토하고 `record` 중심 구조를 `journal` 중심 구조로 리팩터링했습니다.
- 사람이 만든 JSON 질문 라이브러리와 `QuestionEngine`을 추가했습니다.
- AI 관련 placeholder를 `services/ai/rewrite.ts`, `translate.ts`, `feedback.ts`, `summary.ts`로 분리했습니다.
- Firestore 모델을 `users/{uid}/journal/{journalId}` 구조로 개선했습니다.
- 공통 디자인 토큰과 `Card` 컴포넌트를 추가해 Tailwind 중복을 줄였습니다.
- route 단위 lazy loading을 적용해 초기 번들을 분리했습니다.
- `TODO.md`를 생성해 다음 작업 우선순위를 정리했습니다.

## 변경된 파일 목록

- `src/App.tsx`
- `src/components/EmptyState.tsx`
- `src/components/Layout/AppShell.tsx`
- `src/components/ui/card.tsx`
- `src/constants/design.ts`
- `src/features/journal/components/HistoryCard.tsx`
- `src/features/journal/components/JournalEditor.tsx`
- `src/features/journal/components/QuestionCard.tsx`
- `src/features/journal/components/ResultCard.tsx`
- `src/features/questions/hooks/useQuestion.ts`
- `src/features/questions/lib/questionEngine.ts`
- `src/features/questions/lib/questionLibrary.ts`
- `src/hooks/useJournalEntries.ts`
- `src/hooks/useJournalEntry.ts`
- `src/lib/storage.ts`
- `src/pages/Detail.tsx`
- `src/pages/History.tsx`
- `src/pages/Home.tsx`
- `src/pages/Result.tsx`
- `src/questions/*.json`
- `src/services/ai/*.ts`
- `src/services/firestore.ts`
- `src/services/journalService.ts`
- `src/types/journal.ts`
- `src/types/question.ts`
- `firestore.rules`
- `TODO.md`

## 구조 개선 내용

- `components`는 공통 UI와 레이아웃 중심으로 남기고, 도메인 컴포넌트는 `features/journal`로 이동했습니다.
- 질문 관련 로직은 `features/questions`와 `questions`로 분리했습니다.
- localStorage JSON 파싱은 `lib/storage.ts`로 모아 타입 경계를 명확히 했습니다.
- Firebase 접근은 `services/journalService.ts`로 모아 페이지와 Firestore 구현을 분리했습니다.

## 성능 개선 내용

- `React.lazy`와 `Suspense`를 적용해 Home, History, Detail, Result 화면을 route 단위로 코드 분할했습니다.
- 초기 번들이 `index` 중심 하나에서 화면별 chunk로 나뉘었습니다.
- Firebase 호출은 필요한 페이지 hook에서만 발생하도록 유지했습니다.
- 질문 선택은 `useMemo`로 한 화면 렌더 중 안정적으로 유지합니다.

## 발견한 문제점

- Firebase 익명 인증이 콘솔에서 꺼져 있으면 실제 저장이 실패할 수 있습니다.
- Firestore rules는 새 `journal` 구조로 바뀌었기 때문에 배포 전 실제 프로젝트 검증이 필요합니다.
- 질문 데이터는 구조만 준비된 상태이며 콘텐츠 양은 아직 MVP 샘플 수준입니다.
- 저장 실패 UI가 아직 없어 네트워크/Firebase 오류 대응이 부족합니다.

## 추천 리팩토링

- AI 연결 전 `EnglishResult` 스키마를 확정하고 실패/재시도 정책을 정리하세요.
- 질문 JSON이 커지면 카테고리별 dynamic import를 적용해 Home chunk를 더 줄일 수 있습니다.
- Firestore update 정책이 필요해지면 `favorite`, `tags`, `mood`만 허용하는 제한적 update rule을 추가하세요.
- 오래된 `records` localStorage 호환 코드는 실제 사용자 데이터 정책 확정 후 제거할 수 있습니다.

## 다음 Sprint 추천

- Firebase 콘솔 설정 확인과 Firestore rules 배포
- 질문 라이브러리 콘텐츠 확장
- 저장 실패/재시도 UX 추가
- 실제 AI 연동 전 서비스 계약과 테스트 케이스 작성

## PM에게 제안

- 질문 카테고리 선택은 바로 노출하지 말고, 사용 기록이 쌓인 뒤 최소한의 선택 방식으로 검토하는 편이 좋습니다.
- MVP에서는 영어 학습 기능보다 기록 저장 안정성과 질문 품질을 우선순위로 두는 것이 맞습니다.
- `favorite`, `tag`, `mood`는 모델에만 여지를 두고 UI에는 아직 넣지 않는 방향을 추천합니다.

## 위험 요소

- Wordday Firebase 프로젝트를 공유해 쓰는 경우 rules 배포가 기존 서비스에 영향을 줄 수 있습니다.
- 질문 데이터가 빠르게 늘어나면 JSON 관리 기준과 검수 프로세스가 필요합니다.
- OpenAI 연동 시 결과 생성 지연과 실패 처리 UX가 앱의 조용한 경험을 해칠 수 있습니다.

## 검증

- `npm run lint` 통과
- `npm run build` 통과

# Firebase Project Separation Update

## 완료한 작업

- 새 Firebase 프로젝트 ID를 `oneline-de54a`로 설정했습니다.
- `.firebaserc` 기본 프로젝트와 Hosting target을 `oneline-de54a` 기준으로 변경했습니다.
- 프로덕션 빌드용 공개 Firebase 웹 설정을 `.env.production`에 추가했습니다.
- 기존 `wordday-fire` Hosting 주소와 프로젝트 설정에서 분리하는 방향으로 정리했습니다.

## 현재 상태

- 빌드는 정상 통과했습니다.
- Firebase Hosting 배포를 완료했습니다.
- 새 배포 주소는 `https://oneline-de54a.web.app`입니다.
- 배포 후 HTTP 200 응답을 확인했습니다.

## 다음 조치

- OpenAI 실연동은 Firebase Blaze 요금제 전환 후 `OPENAI_API_KEY` secret 설정과 Functions 배포가 필요합니다.
- 현재 배포본은 `VITE_AI_MODE=mock` 안전 모드로 동작합니다.

# OpenAI GPT-4o Mini Integration Update

## 완료한 작업

- Firebase Functions의 OpenAI 기본 모델을 `gpt-4o-mini`로 변경했습니다.
- 프로덕션 AI 모드를 `functions`로 전환할 수 있도록 `.env.production`을 업데이트했습니다.
- 로컬 빌드와 Functions TypeScript 빌드를 통과했습니다.

## 현재 차단 사항

- `oneline-de54a` 프로젝트가 아직 Firebase Blaze 요금제가 아니라 Secret Manager를 사용할 수 없습니다.
- 따라서 `OPENAI_API_KEY` Secret 등록과 Functions 배포가 아직 불가능합니다.
- API 키를 클라이언트 코드에 직접 넣는 방식은 키가 노출되므로 적용하지 않습니다.

## 다음 조치

- Firebase Console에서 `oneline-de54a`를 Blaze 요금제로 전환합니다.
- 새 OpenAI API 키를 발급하거나 기존 노출 키를 폐기 후 재발급합니다.
- `OPENAI_API_KEY`를 Firebase Secret으로 등록합니다.
- Functions와 Hosting을 함께 배포한 뒤 실제 AI 변환을 테스트합니다.

# AI Latency And Feedback Polish

## 완료한 작업

- OpenAI 응답 길이를 줄이기 위해 `max_output_tokens`를 650으로 제한했습니다.
- AI 프롬프트에 속도와 간결함을 우선하도록 명시했습니다.
- 교정 설명이 더 친절하게 느껴지도록 “무엇을 왜 바꿨는지”를 한국어로 짧고 다정하게 설명하도록 조정했습니다.
- Vocabulary 결과를 1-2개로 줄여 응답량을 줄였습니다.
- 결과 화면의 설명 섹션명을 `What changed?`로 바꿔 수정 이유가 더 잘 보이게 했습니다.
- 생성 중 버튼 문구를 `자연스럽게 다듬는 중`으로 바꿨습니다.

## 성능 메모

- 이번 개선은 OpenAI 출력 토큰 수를 줄여 평균 응답 시간을 낮추는 방향입니다.
- 3-4초 응답을 안정적으로 보장하려면 다음 Sprint에서 결과 페이지 선진입 후 비동기 생성, 콜드스타트 완화, 응답 캐싱을 검토해야 합니다.

## 검증

- `npm run lint` 통과
- `npm run build:all` 통과
- Firebase Functions 업데이트 배포 완료
- Firebase Hosting 배포 완료
- `https://oneline-de54a.web.app` HTTP 200 확인

## 연결 오류 수정

- 실제 배포 환경의 `OPENAI_MODEL`이 `gpt-5-mini`로 남아 있어 `gpt-4o-mini`로 수정했습니다.
- `gpt-4o-mini`가 거절하는 `max_tokens`, `temperature` 파라미터를 제거/교체했습니다.
- Chat Completions JSON object 모드로 변경하고, 프롬프트에 앱이 요구하는 JSON 키를 명확히 적었습니다.
- Firebase callable 직접 호출 테스트에서 HTTP 200 응답과 실제 영어 결과를 확인했습니다.
- 직접 호출 기준 응답 시간은 약 3.6초였습니다.

# Product Design Specification v1.0 Update

## Screenshots

- 현재 자동 스크린샷 캡처는 수행하지 않았습니다.
- 로컬 확인 주소: `http://127.0.0.1:5173/`

## Design Decisions

- `Content is the interface` 원칙에 맞춰 글로벌 상단 네비게이션을 제거했습니다.
- Home은 작성 화면이 아니라 시작 화면으로 정의하고, 날짜, 인사, 오늘 질문, 답변 시작, 최근 기록만 남겼습니다.
- Write를 `/write`로 분리해 질문과 사용자의 글이 화면의 주인공이 되도록 했습니다.
- Result는 영어 문장을 최우선으로 두고, Feedback, Expression, Idiom, Original Korean 순서로 재배치했습니다.
- 전체 폭을 560px로 줄이고, 색상은 `#FAFAF8`, `#111111`, `#757575`, `#ECECEC`, `#3B82F6` 기준으로 맞췄습니다.
- 아이콘은 Lucide 20px 기준으로 정리했습니다.

## Remaining Inconsistencies

- Write 화면의 질문 카테고리 select는 기능 유지 때문에 남아 있지만, 완전히 사라지는 인터페이스라고 보기에는 아직 조금 UI답습니다.
- Expression과 Idiom은 기존 결과 기능이라 유지했지만, English와 Feedback 중심의 경험에서는 향후 접거나 축소할 수 있습니다.
- 실제 모바일 키보드 환경에서 60vh 입력 영역과 sticky Continue의 체감은 실기기 확인이 필요합니다.

## Removed UI Elements

- Home의 큰 입력창을 제거했습니다.
- Home의 질문 카테고리 컨트롤을 제거했습니다.
- 글로벌 상단 네비게이션과 아이콘 버튼을 제거했습니다.
- Result 상단의 한국어 우선 배치를 제거하고 원문은 하단 보조 정보로 이동했습니다.
- 큰 그림자, 베이지/초록 컬러, 카드 중심 표면 스타일을 제거했습니다.

## Design Review Answers

- 첫 시선은 Home에서는 오늘 질문, Write에서는 질문과 글쓰기 영역, Result에서는 영어 문장으로 향합니다.
- 각 화면은 하나의 primary action만 갖도록 유지했습니다.
- 스펙 검색으로 큰 shadow, gradient, blur, glass, 18px 이하 아이콘 흔적을 제거했습니다.
- Apple이 제거할 만한 장식성 UI는 대부분 제거하고, 남은 요소는 기능 유지에 필요한 것만 남겼습니다.

## 검증

- `npm run lint` 통과
- `npm run build` 통과
- 디자인 스펙 위반 검색 통과

# Sprint 07/08 - Learning + OpenAI Architecture

## Learning UX Improvements

- Result를 단순 영어 결과가 아니라 `English`, `Korean Meaning`, `Why this translation?`, `Better Expression`, `Today’s Expression`, `Today’s Vocabulary` 구조로 확장했습니다.
- Detail은 저장된 결과를 다시 생성하지 않고, 저장된 학습 결과를 `Today's Lesson`처럼 읽는 구조로 유지합니다.
- 설명은 접을 수 있는 형태를 사용해 영어 문장이 계속 화면의 중심에 남도록 했습니다.

## New AI Response Schema

- `english`
- `koreanMeaning`
- `grammarExplanation`
- `betterExpression`
- `betterExplanation`
- `dailyExpression`
- `vocabulary[{ word, meaning, example }]`

## OpenAI Architecture

- UI는 OpenAI API를 직접 호출하지 않습니다.
- Frontend는 `src/services/ai/summary.ts`만 호출합니다.
- 실제 API 호출은 Firebase Callable Function `generateJournalLesson`에서만 수행하도록 설계했습니다.
- API key는 코드나 Vite 환경변수에 넣지 않고 Firebase Secret Manager의 `OPENAI_API_KEY`로만 읽도록 구현했습니다.
- 모델은 `OPENAI_MODEL` 값 하나로 변경할 수 있으며 현재 기본값은 `gpt-4o-mini`입니다.

## Prompt Structure

- Prompt는 `functions/src/ai/prompts.ts`에 분리했습니다.
- 자연스러운 일상 영어, 짧은 한국어 설명, 초보자 친화적 피드백, 2~3개 생활 어휘를 우선합니다.
- 한 journal당 OpenAI 요청은 1회만 발생하도록 설계했습니다.

## AI Service Design

- `functions/src/ai/openai.ts`: Responses API 호출
- `functions/src/ai/prompts.ts`: prompt와 JSON schema
- `functions/src/ai/parser.ts`: structured JSON 검증
- `functions/src/ai/types.ts`: AI 결과 타입
- `src/services/ai/summary.ts`: 프론트의 AI 진입점

## Error Handling

- Invalid key, rate limit, network, malformed JSON은 raw error를 사용자에게 노출하지 않고 friendly message로 변환합니다.
- 현재 Firebase Functions가 배포되지 않은 상태에서도 제품이 깨지지 않도록 `VITE_AI_MODE=mock` 안전 모드를 적용했습니다.

## Cost Optimization Strategy

- journal 1개당 OpenAI 요청 1회만 사용합니다.
- 하나의 structured JSON 응답에 영어, 해석, 설명, 표현, 어휘를 모두 담습니다.
- 모델 교체는 `OPENAI_MODEL` 하나만 바꾸면 되도록 분리했습니다.

## Firebase Deployment Status

- 새 Hosting site 생성 완료: `https://english-memory-journal.web.app`
- Hosting 배포 완료: `english-memory-journal`
- Functions 배포는 현재 보류입니다. `wordday-fire` 프로젝트가 Blaze 요금제가 아니라 Secret Manager와 Cloud Functions를 사용할 수 없습니다.
- Firestore rules는 이번 배포에서 제외했습니다. Wordday 기존 서비스에 영향을 줄 수 있기 때문입니다.

## Future Model Strategy

- `gpt-4o-mini`: 영어 변환, 설명, 표현, 어휘 생성
- 새 모델로 교체할 때 UI 변경 없이 Functions 환경값만 교체합니다.

## Remaining Limitations

- 실제 OpenAI 호출을 활성화하려면 Firebase Blaze 전환과 `OPENAI_API_KEY` secret 설정이 필요합니다.
- 사용자가 채팅에 붙여 넣은 API key는 노출된 것으로 보고 새 키로 회전하는 것을 추천합니다.
- GitHub 원격 repo 생성/푸시는 현재 `gh` 또는 GitHub 인증 도구가 없어 로컬 커밋까지만 완료했습니다.

## Verification

- `npm run lint` 통과
- `npm run build:all` 통과
- Firebase Hosting deploy 통과

# Product Polish Report

## UX Audit 결과

- Home은 이전보다 단순해졌지만, 입력창이 첫 화면에 있어 시작 화면과 작성 화면의 역할이 섞여 있었습니다.
- 사용자는 첫 진입 후 바로 무엇을 해야 하는지 이해할 수 있었지만, 글쓰기 전부터 입력 UI가 크게 보여 약간의 부담이 있었습니다.
- Result는 영어 결과가 보이지만 한국어, 피드백, 표현 정보가 같은 강도로 보여 시선의 우선순위가 약했습니다.
- History는 카드가 제거되어 Notes에 가까워졌고, 빠르게 훑어보기 좋은 방향으로 개선된 상태였습니다.
- Detail은 읽기 중심에 가까웠지만, 제품 전체 흐름에서는 Home과 Write 분리가 가장 큰 개선 지점이었습니다.

## 개선한 화면

- Home: 입력창을 제거하고 날짜, 인사말, 오늘의 질문, 답변 시작, 최근 기록 이동만 남겼습니다.
- Write: 새 `/write` 화면을 추가해 실제 글쓰기와 영어 변환을 집중해서 처리하도록 분리했습니다.
- Result: AI Feedback을 접을 수 있는 형태로 바꾸고 영어 문장의 우선순위를 높였습니다.
- History: 기존 날짜 그룹 리스트 구조를 유지하면서 제품 전체 흐름에 맞게 진입점을 정리했습니다.
- App Shell: 네비게이션 터치 영역을 44px 이상으로 조정했습니다.

## 개선 이유

- Home의 목적은 글쓰기 시작이어야 하므로 입력 부담을 첫 화면에서 제거했습니다.
- 작성 화면은 UI보다 사용자의 글이 먼저 보여야 해서 별도 화면으로 분리했습니다.
- Result는 사용자가 기다린 보상이 영어 문장이므로, 피드백과 부가 표현은 덜 방해되게 낮췄습니다.
- 버튼은 하나만 강하게 보이도록 하고 보조 이동은 텍스트 링크로 유지했습니다.

## 사용자가 체감하는 변화

- 앱을 열면 “답변 시작” 하나만 자연스럽게 보입니다.
- 글쓰기 화면에서는 입력 영역이 크고, Continue 버튼 하나만 강조됩니다.
- 결과 화면에서는 영어 문장이 먼저 눈에 들어오고 피드백은 필요할 때 열어볼 수 있습니다.
- 기록장은 계속 리스트 중심이라 빠르게 훑기 쉽습니다.

## 아직 부족한 부분

- `/write`에서 수정 중 이탈한 draft를 복원하는 UX는 아직 없습니다.
- 질문 카테고리 선택은 기능상 유지했지만, 더 조용한 Apple식 컨트롤로 개선할 여지가 있습니다.
- 실제 모바일 키보드 환경에서 sticky CTA 위치를 눈으로 한 번 더 확인해야 합니다.
- AI 생성이 실제 API로 바뀌면 대기 상태의 문구와 시간감 조정이 필요합니다.

## 다음 Sprint 추천

- 모바일 실기기 기준 Home, Write, Result 터치 테스트
- Write draft 복원 UX 추가 여부 결정
- 질문 카테고리 UI를 더 숨기거나 간소화하는 A/B 검토
- 실제 Firebase 저장 실패 케이스별 메시지 정리

## 제품 완성도 점수(100점)

- 86 / 100

## 가장 만족스러운 화면

- Home입니다. 입력창을 걷어내고 시작 화면으로 역할을 좁히면서 제품의 첫인상이 훨씬 분명해졌습니다.

## 가장 부족한 화면

- Write입니다. 핵심 경험으로 분리된 것은 좋지만, 실제 키보드와 긴 글 입력 상황에서 한 번 더 다듬어야 합니다.

## 검증

- `npm run lint` 통과
- `npm run build` 통과

# Sprint 03 Update

## UX 개선 내용

- Home CTA를 `저장하기`에서 `영어로 보기`로 바꿔 작성 후 바로 결과를 확인하는 흐름으로 정리했습니다.
- Result 화면에서 결과 확인 후 저장하도록 변경해, 사용자가 마음에 드는 결과만 기록장에 남길 수 있게 했습니다.
- 질문 영역에 `오늘의 질문`, 카테고리 선택, 다른 질문 보기를 추가했습니다.
- History 화면을 날짜별로 그룹화해 기록 목록을 더 읽기 쉽게 만들었습니다.
- Detail 화면을 한국어, 영어 결과, AI 피드백 순서로 재구성했습니다.
- Loading skeleton, generating, saving, error 상태를 구분했습니다.
- fade, button feedback 수준의 작은 애니메이션만 추가했습니다.

## 변경 이유

- 기존 흐름은 작성과 동시에 저장되어 결과 확인 전 사용자의 부담이 있었습니다.
- 첫 화면에서 사용자가 해야 할 일이 더 명확해야 매일 쓰는 습관으로 이어질 수 있습니다.
- 질문 새로고침과 카테고리 선택은 기능을 크게 늘리지 않으면서 기록 시작 장벽을 낮춥니다.
- 저장 실패나 로딩 상태를 명확히 보여줘 사용자가 기술적 오류를 직접 마주하지 않게 했습니다.

## 앞으로 개선할 UX

- Result에서 `수정하기`를 누를 때 기존 한국어 draft를 Home으로 복원하는 흐름이 필요합니다.
- 카테고리 선택 UI는 실제 사용 후 더 숨기거나 더 부드러운 표현으로 바꿀 수 있습니다.
- 저장 완료 후 짧은 완료 피드백을 추가하면 사용자가 안심할 수 있습니다.
- Firebase 오류 유형별로 더 섬세한 사용자 메시지를 만들 수 있습니다.

## PM에게 제안

- MVP에서는 `결과 확인 후 저장` 흐름을 유지하는 것을 추천합니다. 기록 앱에서 저장은 사용자의 선택으로 느껴지는 편이 좋습니다.
- 질문 카테고리는 당장 전면 기능으로 키우기보다, 질문이 막힐 때만 쓰는 보조 장치로 두는 편이 철학에 맞습니다.
- AI 연결 전에도 Mock 결과의 문장 톤을 충분히 다듬어야 실제 앱의 감정 품질을 검증할 수 있습니다.

# Design Sprint 01 Update

## 변경한 화면

- Home: 베이지/초록 감성을 제거하고 날짜, 인사, 질문, 큰 입력창, Continue 중심으로 재구성했습니다.
- Result: 한국어를 먼저 보여준 뒤 영어 결과를 가장 크게 배치하고, 저장과 수정 액션을 하단에 단순하게 정리했습니다.
- History: 카드형 목록을 제거하고 Apple Notes에 가까운 날짜 그룹 리스트로 변경했습니다.
- Detail: 불필요한 액션 버튼을 제거하고 읽기 중심 화면으로 정리했습니다.
- 공통 UI: Button, Card, Divider, Section, Typography 토큰을 새 디자인 시스템에 맞게 정리했습니다.

## 변경 이유

- 장기 사용 앱은 강한 색과 그림자보다 중립 배경, 선명한 타이포그래피, 충분한 여백이 더 오래 갑니다.
- 카드가 많으면 콘텐츠보다 UI가 먼저 보이기 때문에 기록과 영어 문장을 화면의 중심으로 옮겼습니다.
- 첫 화면의 선택지를 줄여 사용자가 바로 쓰기 시작하도록 했습니다.

## Apple 스타일에 맞춘 요소

- 배경 `#F7F7F5`, 텍스트 `#111111`, 보조 텍스트 `#6B6B6B` 중심의 중립 컬러 시스템을 적용했습니다.
- 큰 제목 34px, 섹션 28px, 질문 24px, 본문 17px 기준으로 타이포그래피를 정리했습니다.
- 큰 그림자를 제거하고 필요한 구분은 얇은 divider와 여백으로 처리했습니다.
- 아이콘은 Lucide 18px 기준으로 통일했습니다.
- 애니메이션은 220ms fade와 0.98 scale 피드백 정도로 제한했습니다.

## 남은 디자인 개선점

- 실제 iPhone 화면에서 입력창 높이와 sticky CTA 간격을 한 번 더 눈으로 확인해야 합니다.
- 질문 카테고리 select는 기능적으로 단순하지만, 더 Apple다운 inline control로 다듬을 여지가 있습니다.
- Result의 `Expression`, `Idiom` 정보량이 여전히 조금 많아 보일 수 있어 실제 사용 후 축소 여부를 판단해야 합니다.

## 디자인 점수

- 8.4 / 10

## 가장 만족스러운 화면

- History 화면입니다. 카드 제거 후 날짜 그룹 리스트가 훨씬 조용하고, 기록 앱의 장기 사용감에 더 가까워졌습니다.

## 가장 아쉬운 화면

- Question Controls입니다. 기능은 유지하면서 단순하게 만들었지만, Apple Journal 수준으로 완전히 자연스러운 컨트롤은 아직 아닙니다.

## 검증

- `npm run lint` 통과
- `npm run build` 통과
