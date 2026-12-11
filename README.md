# 시큐엔진 홈페이지

React + TypeScript + Vite 기반의 시큐엔진 제품·회사 홈페이지입니다. 제품 상담은 브라우저에서 Telegram으로 직접 보내지 않고 Express API를 거쳐 관리자에게 전달합니다.

## 로컬 실행

```powershell
npm install
Copy-Item .env.example .env
npm run dev
```

다른 터미널에서 상담 API 서버를 실행합니다.

```powershell
npm run dev:server
```

- 홈페이지: `http://localhost:3001`
- API 상태: `http://localhost:8787/api/health`

Telegram 설정 전에는 `.env`의 `TELEGRAM_DRY_RUN=true`로 폼 동작을 확인할 수 있습니다. 실제 운영에서는 반드시 `false`로 바꾸고 아래 값을 설정합니다.

## Telegram 문의 알림 설정

1. Telegram의 `@BotFather`에서 봇을 만들고 토큰을 발급합니다.
2. 알림을 받을 개인 채팅에서 봇에게 먼저 메시지를 보내거나, 그룹에 봇을 초대합니다.
3. `https://api.telegram.org/bot<토큰>/getUpdates`에서 `chat.id`를 확인합니다.
4. 서버의 `.env`에 `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`를 설정합니다.
5. 토큰은 절대 Vite의 `VITE_` 환경변수나 프론트엔드 코드에 넣지 않습니다.

## 빌드 및 운영

```powershell
npm run test
npm run build
npm start
```

`npm start`는 빌드된 `dist`와 `/api/inquiries`를 같은 Express 서버에서 제공합니다. 운영 환경에서는 HTTPS 리버스 프록시 뒤에 배치하고 `ALLOWED_ORIGINS`를 실제 도메인으로 제한하세요.

## 48시간 자산 노출 무료 점검

- 화면: `/exposure-assessment`
- 신청 API: `POST /api/exposure-assessments`
- 상태 API: `GET /api/exposure-assessments/:id` (`X-Assessment-Token` 필수)
- 소유권 확인 요청: `POST /api/exposure-assessments/:id/verification-request`
- 신청만으로 능동 점검을 시작하지 않으며 DNS TXT 소유권과 승인 범위를 먼저 검토합니다.
- 현재 신청 상태는 개발용 메모리 저장소를 사용합니다. 운영 전 PostgreSQL 영속화, 관리자 승인 화면, 작업 큐와 격리된 점검 Worker를 연결해야 합니다.

## 공개 전 확인사항

- 실제 도메인에 맞게 `index.html`, `robots.txt`, `sitemap.xml` URL 변경
- 실제 회사 주소, 대표전화, 사업자 정보와 공식 문의 이메일 반영
- 법무 검토를 거친 개인정보처리방침 및 Telegram 국외 이전/처리 고지 반영
- 운영 서버에 HTTPS, 로그 접근 통제, 비밀정보 관리 적용
