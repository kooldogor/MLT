# OnClass (온클)

수업 중 교사와 학생이 실시간으로 주고받는 **쌍방향 수업 웹앱**입니다.
교사는 노트북을 전자칠판에 연결해 프레젠테이션처럼 수업을 넘기고, 학생은 태블릿에서 활동하며, 학생의 응답은 바로 칠판에 모입니다.

첫 번째 수업으로 **통합과학2 「과학 기술 사회에서 빅데이터 활용」(2차시)**이 들어 있습니다.

- 배포: https://hyun-sem-classroom.web.app
- 미리보기(로그인 없이, 저장 안 됨): https://hyun-sem-classroom.web.app/preview

## 주요 기능

| 대상 | 기능 |
|---|---|
| 교사 | **발표자 모드**: 노트북에는 현재·다음 슬라이드, 발표자 노트, 타이머, 모둠별 응답이 보이고, 칠판 창에는 슬라이드만 보입니다. 두 창은 BroadcastChannel로 동기화되며 키보드와 프레젠터 리모컨으로 조작합니다 |
| 교사 | 학생 응답 **칠판에 띄우기**, 모둠 대표 지정, 의사결정 과제의 **학급 결정 집계**(실시간 막대) |
| 교사 | 응답 모아보기(모둠별 열), 인쇄, CSV 내보내기 |
| 학생 | QR이나 수업 코드로 참여, 교사 화면 따라가기(혼자 넘기지 않음), 자동 저장, 끝난 수업은 처음부터 끝까지 넘겨 보며 복습 |
| 학생 | 터치로 쓰는 분석 도구: 데이터 표, 요약 통계, 그래프 만들기, 산점도·상관계수, 교내 센서(요일별 그래프·히트맵) |
| 학생 | 과제 유형: 서술형, 선택형, 순서 맞추기, 상관계수 기록표, 관계 분류, 의사결정, 역할 미션, 여러 칸 서술, **모든 슬라이드 메모** |
| 관리 | 전체 시스템 관리자 고정, 교사 권한 **요청 → 관리자 승인** |
| 교사 | **캔바식 수업 자료 편집기**: 자유 배치(끌기·크기·회전·정렬선), 글·도형·그림·결과 위젯·QR, 레이아웃, 실행 취소, 자료실(복사·공유) |
| 교사 | **멘티미터·카훗 활동**: 투표, 단어 구름, 의견 보드, 척도, 시간 점수·순위가 있는 퀴즈 |
| 교사 | **반별 누가기록**: 학생별 활동 타임라인, 엑셀(학생별 요약·활동 상세·수업 목록) |

## 빅데이터 수업 구성

| 차시 | 흐름 |
|---|---|
| 1 | 빅데이터란? → 과학 기술 사회와 빅데이터 → 실시간 생활 데이터·피지컬 컴퓨팅 → **공공데이터포털에서 데이터를 찾아 해결할 문제와 결정 쓰기** → 모둠 토론 |
| 2 | 가상 빅데이터 정제 → 요약 통계 → 시각화 → **선유고 교내 센서 탐구와 의사결정** → 상관·인과 → 원인 추론 → **역할 미션(결정)** → 발표 → 정리 |

가상 데이터는 시드가 고정된 생성기로 만듭니다. 그래서 언제나 같은 데이터가 나옵니다.
- **가온시 데이터** (`src/data/generateDataset.js`): 5개 구 × 365일 × 20개 변수
  - 일부러 심어 둔 패턴: 계절, 풍향, 비, 지역 차이
  - 상관 ≠ 인과 함정: 아이스크림 판매량 ↔ 미세먼지
  - 정제 활동용 센서 오류값: -999, 9999
- **선유고등학교 교내 센서 데이터** (`src/data/schoolData.js`): 4곳 × 1주일 × 30분 간격
  - 등교 시간 현관, 청소 시간 교실, 조리 시간 급식실, 체육 시간 운동장에서 농도가 오르도록 만들었습니다.

## 기술 스택

- React 18, Vite 5, Tailwind CSS 3, react-router 6
- Chart.js 4 (react-chartjs-2), qrcode
- Firebase: Authentication(Google), Cloud Firestore, Hosting
- 테스트: Vitest, @firebase/rules-unit-testing (Firestore 에뮬레이터)

## 폴더 구조

```
src/
  data/        가상 데이터 생성기, 변수 사전
  lesson/      수업 내용 — slides.js(슬라이드·발표자 노트), tasks.js(과제), roles.js(역할 카드)
  lib/         통계 함수, 차트 설정 → Chart.js 변환
  components/
    analysis/  학생용 분석 도구
    slides/    칠판 무대(1600×900), 슬라이드 블록, 학생 슬라이드
    tasks/     과제 입력·보기
  pages/       학생(참여·수업), 교사(홈·발표자·칠판·모아보기), 관리자, 미리보기
  services/    Firestore 읽기·쓰기
tests/         데이터 패턴 테스트, 보안 규칙 테스트
```

수업 내용(슬라이드 문구, 발표자 노트, 과제)은 `src/lesson/`에서 고칩니다.

## 시작하기

```bash
npm install          # 의존성 설치 + 커밋 전 비밀 검사 훅 연결
npm run dev          # http://localhost:5180
npm test             # 통계·가상 데이터 패턴 테스트
npm run test:rules   # Firestore 보안 규칙 테스트 (Java 필요)
npm run deploy       # 빌드 후 Firebase에 배포
```

## Firebase 설정 메모

- **호스팅 사이트 2개**에 같은 앱을 배포합니다(`firebase.json`의 hosting target `bigdata`, `live`).
- **로그인 창 주소(`authDomain`)는 지금 접속한 호스팅 주소(`*.web.app`)를 씁니다.** 학교망이 `*.firebaseapp.com`을 막는 경우가 있어서입니다. 목록은 `src/firebase.js`의 `HOSTING_DOMAINS`에 있습니다.
- **새 호스팅 주소를 추가할 때** 해야 할 일
  1. Google Cloud 콘솔의 OAuth 클라이언트 'Web client (auto created by Google Service)'에 승인된 JavaScript 원본 `https://<주소>`와 승인된 리디렉션 URI `https://<주소>/__/auth/handler`를 등록
  2. Firebase Authentication의 허용 도메인에 추가
  3. 웹 API 키의 허용 주소(HTTP 리퍼러)에 `https://<주소>/*` 추가 — API 키는 등록된 주소에서만 쓸 수 있게 제한되어 있습니다
  4. `HOSTING_DOMAINS`에 추가하고 배포
- **권한 구조** (`users/{uid}.role`)
  - 사용자 역할은 student → teacher_pending(본인 요청) → teacher(관리자 승인) 순서로 바뀝니다.
  - 전체 시스템 관리자는 `firestore.rules`의 `isAdmin()`과 `src/firebase.js`의 `SUPER_ADMIN_EMAIL`에 같은 이메일로 고정되어 있습니다. 바꿀 때는 두 곳을 함께 고칩니다.
- **데이터 구조**: `sessions/{id}` 아래에 `members/{uid}`(참여 학생)와 `responses/{uid}`(답, 메모)가 있습니다.

## 보안

이 저장소는 공개되어 있습니다. 다음 원칙을 지킵니다.

- **올라가도 되는 것**
  - `src/firebase.js`의 Firebase 웹 설정(apiKey 포함)은 브라우저에 공개되는 값입니다.
  - 데이터 접근은 `firestore.rules`가 막습니다. 학생은 자기 문서만, 교사는 자기 수업만, 관리자는 전체를 다룹니다.
- **절대 올리면 안 되는 것**
  - 서비스 계정 키(`*-firebase-adminsdk-*.json`)
  - `.env` 파일
  - Cloud Functions의 비밀 값
  - OAuth 클라이언트 보안 비밀
  - 학생 데이터 내보내기(CSV, 에뮬레이터 데이터)
- **비밀 값을 두는 곳**
  - 앞으로 Cloud Functions를 추가하면 비밀 값은 `firebase functions:secrets:set`(Secret Manager)으로 넣습니다.
  - 로컬에서만 쓰는 값은 `.env.local`에 둡니다. 모두 `.gitignore`에 들어 있습니다.
- **커밋 전 자동 검사**
  - `.githooks/pre-commit`이 `scripts/check-secrets.mjs`를 실행합니다.
  - 개인 키, 서비스 계정, 토큰, API 키 패턴이 보이면 커밋을 막습니다.
  - `npm install` 때 훅이 자동으로 연결되고, 직접 검사하려면 `npm run check:secrets`를 실행합니다.

## 문서

- `수업운영안내.md`: 교사용 운영 안내(전자칠판 연결, 단축키, 발표시키기, 교사 승인)
- `CLAUDE.md`: 개발 규칙과 구조 요약
