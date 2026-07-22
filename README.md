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

## 인터넷에 배포하기 (Render)

저장소에 포함된 `render.yaml` 설정으로 [Render](https://render.com)에 바로 배포할 수 있습니다.

1. https://render.com 에서 GitHub 계정으로 가입/로그인
2. 대시보드에서 **New + → Blueprint** 선택
3. `bigfish815/khkh` 저장소 연결 → `render.yaml`이 자동 인식됨
4. `ANTHROPIC_API_KEY` 환경변수 값 입력 → **Apply/Deploy**
5. 몇 분 뒤 발급되는 `https://writing-app-xxxx.onrender.com` 주소로 접속

배포 후에는 태블릿·휴대폰 등 어떤 기기에서든 해당 주소로 바로 사용할 수 있습니다.

### 무료 플랜 주의사항

- 15분 동안 접속이 없으면 서버가 잠들어서, 첫 접속 시 1분 정도 걸릴 수 있습니다.
- **무료 플랜은 재배포/재시작 시 저장된 글(SQLite DB)이 초기화될 수 있습니다.**
  학생들이 실제로 사용할 예정이라면 유료 플랜(Starter) + 영구 디스크를 권장합니다:
  1. 서비스 플랜을 Starter로 변경
  2. **Disks** 메뉴에서 디스크 추가 (Mount Path: `/var/data`, 1GB면 충분)
  3. 환경변수 `DATA_DIR=/var/data` 추가 → 재배포

이렇게 하면 서버가 재시작돼도 학생들의 글이 안전하게 보존됩니다.
