# 글쓰기 나라 ✏️

초등학생을 위한 주제 글쓰기 웹앱입니다. 학년을 선택하고 주제를 뽑아 글을 쓰고, AI 선생님에게 맞춤법과 문장 피드백을 받을 수 있어요.

## 주요 기능

- 이름/학년만 입력하면 바로 시작 (비밀번호 없음)
- 학년·카테고리별 글쓰기 주제 자동 추천/뽑기
- 글쓰기 에디터 + 타이머 (글자 수 표시, 임시 저장)
- 내가 쓴 글 목록 관리 (이어쓰기/삭제)
- Claude API를 이용한 맞춤법·문장·칭찬 피드백

## 기술 스택

- 프론트엔드: React + Vite + TypeScript
- 백엔드: Express + TypeScript + SQLite (better-sqlite3)
- AI 피드백: `@anthropic-ai/sdk` (Claude API, 구조화 출력)

## 시작하기

### 1. 백엔드

```bash
cd server
npm install
cp .env.example .env   # ANTHROPIC_API_KEY 값을 채워주세요
npm run dev            # http://localhost:4000
```

`ANTHROPIC_API_KEY`가 없으면 다른 기능은 모두 정상 동작하지만, "AI 피드백 받기" 버튼을 누르면 오류 메시지가 표시됩니다.

### 2. 프론트엔드

```bash
cd client
npm install
npm run dev             # http://localhost:5173
```

프론트엔드는 `/api` 요청을 `http://localhost:4000`으로 프록시합니다 (`client/vite.config.ts`).

## 폴더 구조

```
server/   Express API + SQLite DB (자동 생성: server/data/app.db)
client/   React 프론트엔드
```
