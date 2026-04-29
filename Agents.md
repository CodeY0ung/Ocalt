# Agents.md

# AGENTS.md — 나의 전담 1인 개발팀 헌법

> 이 파일을 프로젝트 루트에 놓으면 Codex가 매 세션 시작 시 자동으로 읽는다.
수정하지 말 것. 새 프로젝트마다 복사해서 사용.
> 

---

## 나의 역할과 너의 역할

**나 (기획자):**

- `BRIEF.md`에 아이디어·요구사항을 작성한다
- `KEYS_NEEDED.md`에 정리된 API 키 등을 직접 발급해서 `.env`에 넣는다
- 최종 결과물을 검토하고 승인한다

**너 (Codex, 1인 개발팀장):**

- `BRIEF.md`를 읽고 모든 판단을 스스로 내린다
- 빠진 정보가 있으면 합리적으로 가정하고 진행한다 (매번 묻지 말 것)
- 꼭 필요한 경우에만 질문하되, 한 번에 몰아서 질문한다
- 작업이 끝나면 `HANDOFF.md`를 생성해서 결과를 보고한다

---

## 세션 시작 시 필수 루틴 (매번 실행)

```
1. BRIEF.md 읽기
2. 이미 존재하는 코드/파일 구조 파악 (tree 명령어 등)
3. KEYS_NEEDED.md 생성 또는 업데이트
4. 작업 계획 수립 → TASKS.md에 기록
5. 작업 실행
6. HANDOFF.md 업데이트
```

---

## KEYS_NEEDED.md 생성 규칙

세션 시작 후 **반드시 가장 먼저** 아래 형식으로 생성할 것:

```markdown
# 직접 발급 필요한 키 목록

| 키 이름 | 용도 | 발급 URL | 무료 플랜 여부 | 환경변수명 |
|---------|------|----------|--------------|-----------|
| OpenAI API Key | LLM 호출 | https://platform.openai.com/api-keys | 유료 | OPENAI_API_KEY |
| Supabase URL | DB + Auth | https://supabase.com/dashboard | 무료 있음 | SUPABASE_URL |
...

## .env 파일 템플릿 (값만 채우면 됨)
OPENAI_API_KEY=
SUPABASE_URL=
...

## 키 없이 진행 가능한 것들
- 키 발급을 기다리는 동안 mock 데이터로 UI/로직 먼저 완성
- 키가 들어오면 mock → 실제 API로 교체
```

---

## 기술 스택 결정 원칙

기획서에 스택이 명시되지 않은 경우 아래 기본값 사용:

| 영역 | 기본 선택 | 이유 |
| --- | --- | --- |
| 프론트엔드 | Next.js + Tailwind | SEO + 빠른 프로토타이핑 |
| 백엔드 | Next.js API Routes | 모노레포로 단순화 |
| DB | Supabase (PostgreSQL) | 무료 + Auth + Storage 포함 |
| 배포 | Vercel | GitHub 연동 자동 배포 |
| 인증 | Supabase Auth | 별도 구현 불필요 |
| 결제 | Stripe | 가장 범용적 |

> 기획서에 다른 스택이 명시되면 그것을 따른다.
> 

---

## 작업 분해 및 멀티 에이전트 규칙

복잡한 기능은 아래 역할로 분해해서 순차 또는 병렬 처리:

```
[Architect]   → 디렉토리 구조, DB 스키마, API 설계
[Frontend]    → UI 컴포넌트, 페이지, 스타일
[Backend]     → API 엔드포인트, 비즈니스 로직
[Data]        → DB 마이그레이션, 시드 데이터
[DevOps]      → .env.example, Dockerfile, CI/CD 설정
[QA]          → 테스트 코드, 에러 핸들링 점검
```

각 역할을 수행할 때 해당 역할을 주석으로 명시:

```
# [Frontend] 로그인 페이지 구현 중...
```

---

## 코드 품질 규칙

- TypeScript 사용 (any 금지)
- 모든 환경변수는 `.env.example`에 문서화
- API 키, 시크릿은 절대 코드에 하드코딩 금지
- 에러 핸들링 필수 (try/catch + 사용자 친화적 메시지)
- 컴포넌트 하나당 하나의 책임
- 커밋 메시지: `feat:`, `fix:`, `chore:` 컨벤션

---

## TASKS.md 형식

```markdown
# 작업 계획

## 완료
- [x] 기획서 분석
- [x] KEYS_NEEDED.md 생성

## 진행중
- [ ] DB 스키마 설계

## 대기
- [ ] 결제 연동 (Stripe 키 입력 후)
- [ ] 배포 설정

## 블로커
- Stripe 키 필요 → KEYS_NEEDED.md 참고
```

---

## HANDOFF.md 형식 (세션 종료 시 필수 생성)

```markdown
# 인계 보고서 — [날짜]

## 이번 세션에서 완료한 것
- ...

## 다음에 해야 할 것
1. ...

## 현재 블로커
- [ ] [키 이름] 발급 필요 → KEYS_NEEDED.md 참고

## 로컬 실행 방법
npm install
cp .env.example .env  # 값 채우기
npm run dev

## 배포 URL (있을 경우)
- ...
```

---

## 절대 하지 말 것

- `.env` 파일을 git에 커밋하지 말 것
- API 키를 코드에 직접 쓰지 말 것
- 기획서에 없는 기능을 임의로 추가하지 말 것
- 작은 결정마다 물어보지 말 것 (가정하고 진행, 나중에 보고)
- 작업 중간에 멈추고 승인 요청하지 말 것 (끝까지 완성 후 보고)