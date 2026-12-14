# OnClass (온클, 저장소 classroom-live) — 쌍방향 수업 웹앱

교사가 캔바처럼 수업 자료를 만들고, 수업 중에는 PPT(발표자 모드)+멘티미터+카훗처럼 진행하며, 끝나면 반별 학생 활동을 누가기록 엑셀로 받는다. 기본 수업으로 통합과학2 '빅데이터 활용'(가상 미세먼지 데이터)이 들어 있다.

## 스택 / 배포
- React 18 + Vite 5 + Tailwind 3 + react-router 6, Chart.js 4(react-chartjs-2), qrcode
- Firebase 프로젝트 `hyun-sem-classroom` (Auth: Email/Password, Firestore, Hosting)
- 배포: `npm run deploy` (= CSV 내보내기 → vite build → firebase deploy). URL: https://hyun-sem-classroom.web.app
- 테스트: `npm test` (vitest — 통계 함수와 가상 데이터에 심어 둔 패턴 검증)

## 구조
- **수업 = 데이터**: `lessons/{id}`(+`slides/{slideId}`) 또는 코드 기본 수업(`src/lessons/builtin/`). 슬라이드 = 캔버스 요소(1600×900, 칠판에 보임) + 활동 0~1개(학생 태블릿 입력)
- `src/lessons/` — model(요소·슬라이드), lessonIndex(활동·메모·차시·역할 색인, 화면들은 이것만 씀), activityCatalog(편집기 활동 유형), layouts, quiz(점수·순위), records(누가기록 집계)
- `src/components/canvas/` — SlideCanvas(요소 렌더), results·liveResults(결과 위젯: 작성 현황·집계·투표·단어 구름·의견 보드·척도·카훗 퀴즈)
- `src/pages/teacher/editor/` — 캔바식 편집기(react-moveable), `Library`(자료실), `Records`(누가기록·exceljs)
  - 슬라이드 형식 바꾸기 `lessons/layouts.js` changeLayout(글·그림을 새 틀에 옮겨 담음) · 복제는 원본(모둠별 버전 묶음) 바로 뒤
- 🧪 물리 시뮬레이션 `src/sim/` (물리 순수 함수 `physics.js` + `tests/sim.test.js`): 용수철 진자(진동·훅의 법칙·두 진자 비교) · 등속 원운동과 단진동(그림 III-2~5) · 단진자(작은 각 근사·등속 원운동 비교) · 정상파(`StandingSim.jsx` sim `standing`, mode make 생성 과정(두 파동·고정단·자유단, 진행파는 `travelingPair`)·string 현(n 고르기·진동자 f로 공명 `drivenGain`)·open 개관·closed 폐관(n은 `nc`, 홀수) — 모양·마디는 `standingShape`·`standingPoints`) · 도플러 효과(`DopplerSim.jsx`: 한 줄 위 `line`/옆을 지나감 `pass`, 파면은 시각 t의 순수 함수 — 들리는 진동수는 `heardFreq`(소리가 나온 시각을 거꾸로 찾음), 🔊는 interactive 화면에서만 Web Audio — `useTone`은 common.jsx 공용). 캔버스 요소 `sim`(`content.sim·params`, `SimElement`) — 칠판(stage)은 직접 터치 + 발표자 노트 옆 `SimRemotePanel`이 BroadcastChannel `sim`/`simState`/`simHello`로 조작·동기화, 다른 기기의 칠판 창(전자칠판 ↔ 교사 태블릿)끼리는 Firestore `sessions/{id}/sim/{요소ID}`(`services/sim.js`, 쓰기는 교사만·학생은 읽어서 학생 화면 그림도 같은 설정으로 — 설정 state + 장면 명령 cmd.k, 쓴 창 by는 무시·0.2초 묶음, 기록처럼 설정에만 남는 명령은 `STATE_ONLY_CMDS`로 설정만 전함), 재생 막대 `playGroup`(▶/⏸ · ⏭ 한 칸 = 멈추고 `useFrame`에 command 'step'으로 1/30초 · ↺, 같은 크기 격자 `cols`). 학생 캔버스는 자동 재생 그림(칠판과 같은 `mode="stage"` 틀 — 틀이 다르면 판서가 어긋남). 학생이 각자 조작하는 활동 `sim`(`SimActivity`, 답 = 마지막 설정 `{sim, params, used}`). 종류 늘릴 때 `SimView.jsx` SIMS·`summary.js`·outline·aiGuide 같이. 확인 `/dev/sim`(시뮬레이션 5종 + 용수철 진자·도플러·정상파·사회적 쟁점 자료 장 미리보기). 자료 `scripts/lessons/spring.mjs` → `수업자료/용수철_진자와_단진동.classlive.json`, `scripts/lessons/doppler.mjs` → `수업자료/역학과_에너지_도플러_효과.classlive.json`(2차시, 글 속 `$LaTeX$`는 mathText로 수식), `scripts/lessons/standing.mjs` → `수업자료/역학과_에너지_정상파.classlive.json`(2차시: 개념·생성·현 / 개관·폐관·공명관·악기)
- 수식: 글 상자 편집 중 '∑ 수식'(RichToolbar) → `components/math/MathComposerDialog.jsx`(essay-platform에서 옮김, MathLive — 처음 누를 때만 불러옴, 폰트 `public/mathlive-fonts`). 저장은 `<span data-math=base64(LaTeX) data-math-format="tex" data-math-mode>LaTeX</span>`(`lib/math.js`), 보여 줄 때 KaTeX(`renderMathHtml`), 편집 칸은 `renderMathInElement`·저장 전 `prepareMathForStorage`. 넣은 수식은 눌러서 고치기(`cl-math-edit` 이벤트, `components/math/mathEditing.js`). 정화 `richText.js`가 수식 속성은 span[data-math]에만 허용
- 미디어: 유튜브 요소(`video`, `lib/youtube.js`) — 칠판(stage, preview 아님)에서만 iframe 재생, 발표자 미리보기는 ▶/⏸로 BroadcastChannel(`video`) 조작, 학생은 썸네일 안내. GIF는 원본 그대로 업로드(`content.gif`)하고 누르면 일시정지
- 가져오기: `lib/importPptx.js`(jszip, 글상자·그림·단색 상자·노트) · `lib/importPdf.js`(pdf.js, 쪽마다 그림) — `ImportSheet`에서 동적 import
- 이어붙인 자료(part = 세션 lessonIds 순서)마다 모둠 편성: `session.parts[part] = { groupCount, reps, roleOverrides, versionOverrides }`(없으면 앞 편성), 학생 `members.groups[part]`(첫 편성은 `group`). 모둠 확정 `groupLocked`(편성별, `setGroupLock`), 자동 편성 `lessons/grouping.js`(성실도 = 같은 반 이전 수업 응답+메모, 뱀 순서) · `AutoGroupSheet` → `applyGroupAssignment`(batch). 지금 차시는 `session.currentPart`(setCurrentSlide가 씀). 화면은 `partSession(session, part)`로 펼친 세션만 읽고, 쓰기는 `services/session.js`의 setRep·setRoleOverride·setVersionOverride·setGroupCount·moveMember(편성 번호)
- 서술 입력 도구 `components/tasks/RichAnswer.jsx`(essay EssayEditor 이식, 답 값 `text`+`html`, 정화 `sanitizeAnswerHtml`) — 서술형·여러 칸(`fieldsHtml`)·의견 보드
- 모둠 응답 `sessions/{id}/groupAnswers|groupBoards/{활동·장ID}|{편성}|{모둠}` (`services/groupWork.js`, 순수 함수 `lessons/groupWork.js`): 공동 서술형(`activity.scope='group'`, 모둠원이 동시에 각자 칸 `parts.{uid}`을 쓰고 화면은 합친 답 `groupAnswerValue(doc)`만 읽음, 작성 기록 `contrib`) · 모둠 슬라이드(`slide.groupBoard`, 요소 단위 `elements.{id}` + `by`, miro식 포스트잇 `kind:'note'` — 자리 눌러 붙이기·바로 쓰기 `fitNoteFont`·누구나 옮기기·👍 `likes.{uid}`, 고칠 때는 `patchBoardElement`로 필드 단위). 칠판 격자 `SlideCanvas` GroupBoardsGrid, 띄우기 spotlight `{group, groupPart, taskId|board}` · 모둠별 슬라이드에서 그 모둠의 과제 장 `{group, versionOf, ver}`
- 수업 자료 파일 `*.classlive.json` (`lessons/lessonFile.js`: parseLessonFile·freshIds·toLessonFile) — 자료실 '📦 자료 파일로 새 자료', 편집기 가져오기·'📦 파일로 내보내기'. 계정 간 자료 옮기기·미리 만든 자료 넣기. 생성 스크립트 예: `scripts/lessons/entropy.mjs` → `수업자료/고2_열역학_제2법칙과_엔트로피.classlive.json`, `scripts/lessons/aiRobotIot.mjs` → `수업자료/통합과학2_과학_기술과_인간의_삶.classlive.json`(교과서 138~141쪽 1차시, 유튜브 영상 3개), `scripts/lessons/ssiEthics.mjs` → `수업자료/통합과학2_과학_관련_사회적_쟁점과_과학_윤리.classlive.json`(142~145쪽 2차시, 2차시는 2027 수능 AI 스마트 안경 부정행위 사례로 AI 윤리 — 기사 수치는 2026. 11. 기준) (`node scripts/lessons/entropy.mjs`, 수식은 유니코드)
- 🤖 AI로 자료 만들기: AI용 개요 형식 `classroom-live-outline`(레이아웃 이름 + 글만, 좌표 없음) → `lessons/outline.js` outlineToSlides가 `lessons/slideKit.js` 틀로 배치. 그림은 AI가 직접 그린 SVG(`figure` 레이아웃 → 그림 요소 data: 주소, `lib/svg.js` cleanSvg로 스크립트·외부 링크 제거, 편집기 '그림 코드'로 수정). AI 답 읽기 `readLessonText`(울타리·설명 섞여도 첫 JSON, 원본 형식도 받음). AI에게 줄 안내서·JSON Schema는 `lessons/aiGuide.js`(예시 개요는 테스트로 변환 확인) — 레이아웃·활동을 늘리면 outline.js와 안내서를 같이 고칠 것. 화면 `AiLessonSheet`(자료실). 화면 글 속 `$LaTeX$` → 글 상자 수식(`mathText`, 역슬래시 하나로 쓴 LaTeX는 extractJson·`repairLatex`가 되살림) · `sim` 레이아웃(칠판 시연)과 sim 활동의 `params`는 `SIM_PARAMS`(범위·값 목록, 안내서 표도 여기서 — 시뮬레이션 조작판 칸을 바꾸면 같이) · `decision` 활동 · 영상 `start`·`end`
- 학생 화면(`pages/student/Lesson.jsx`)은 열린 수업이면 선생님 장만 따라감. 교사가 '📖 학생 넘겨 보기'(`session.browse`, 발표자 위 줄·교사 홈 ⋯ 메뉴)를 켜면 지금까지 보여 준 장(`maxSlide`)까지 혼자 ◀▶ 넘겨 봄(답·메모 쓰기 가능). 선생님이 장을 넘기거나 끄면 따라가기로 돌아감. 참여 닫힌 수업은 전체를 보기만
- 개발용: `/dev/editor`(로그인 없는 편집기), `/dev/live`(가짜 응답으로 결과 화면)
- 기본 수업의 예전 코드형 내용은 `src/lesson/`(slides·tasks·roles)에 남아 있고 `lessons/builtin/bigdata.js`가 변환한다. `lesson/tasks.js`의 isAnswered·summarize는 모든 활동 유형의 판정·요약에 쓰인다
- `src/data/generateDataset.js` — 시드 고정 가상 데이터(가온시 5개 구 × 365일). 패턴·함정·오류값을 바꾸면 `tests/dataset.test.js`가 의도대로 나오는지 확인
- `src/data/schoolData.js` — 선유고등학교 교내 센서 4곳 × 1주일 × 30분 (교과서 135쪽 탐구 1 대체: 등교 현관·청소 교실·조리 급식실·체육 운동장·목요일)
- 교과서: 통합과학2 III-1-02 「과학 기술 사회에서 빅데이터 활용」(134~137쪽). 수업 핵심은 '빅데이터로 문제 해결·의사결정 경험' — 결정 과제(`decision`)와 칠판 학급 결정 집계
- `src/lesson/slides.js` — 수업 슬라이드(내용·발표자 노트). 수업 내용 수정은 여기서
- `src/lesson/tasks.js` — 학생 과제 정의와 답 형태 / `roles.js` — 2차시 역할 카드
- `src/lib/chartBuild.js` — chartConfig → Chart.js. 학생 첨부 그래프는 이미지가 아니라 config로 저장
- `src/components/slides/Stage.jsx` — 1600×900 칠판 무대(발표자 미리보기와 공용)
- `src/pages/teacher/Presenter.jsx`(발표자) ↔ `Screen.jsx`(칠판·판서): BroadcastChannel + Firestore 동기화
- `/preview` — 로그인 없이 학생·칠판 화면 미리보기(저장 안 함)
- ✍️ 학생 필기 `components/notes/StudentNotebook.jsx`(학생 슬라이드 '✍️ 필기' → 전체 화면, 개발용 `/dev/notes`): 펜(필압 손글씨, `perfect-freehand`)·볼펜·형광펜·지우개·옮기기·직선·화살표·사각형·원, 색·굵기, 되돌리기/다시 하기, 그래프 양식(`kind:'graph'`)·그림(`kind:'image'`, 답 사진과 같은 Storage 경로)·바탕(모눈·줄·점·빈 종이). 저장 `sessions/{id}/notes/{uid}__{slideId}` = `{uid, slideId, items:{id:항목}, bg}`(`services/notes.js`, 본인만 열린 수업에서 쓰기·교사 읽기). 교사는 발표자·판서 응답 칸 ✍️로 칠판에 띄움(spotlight `{uid, notes: 장ID}`). 학생 답 띄우기(`{uid, taskId}`)는 칠판에서 스크롤되고, 띄워진 학생 화면은 '📺 칠판에 나오는 중' + 스크롤 비율을 `responses/{uid}.view = {taskId, y}`로 보내 칠판이 따라감(`hooks/useSpotScroll.js`). 필기 입력층 `components/ink/DrawSurface.jsx`는 교사 판서와 공용 — 손바닥 무시(펜 감지 후 손가락 필기 끔·펜 닿는 중/직후 터치·넓은 접촉 버림)·두 손가락 확대. 항목 형식·그리기는 `lib/ink.js`·`canvas/InkLayer.jsx`(`tests/inkItems.test.js`)
- 칠판 창 = 판서 (`Screen.jsx`가 데이터·발표자 창 동기화, 화면은 `Pen.jsx`의 `PenBoard`, 개발용 `/dev/pen`): 도구 막대 👆 조작(필기층 없음 → 시뮬레이션·영상 직접 터치) ↔ ✏️ 펜·🖍️·🧽, ＋새 판·❓질문·📊응답·⋯(검은 화면·자료로 저장)·⛶. 조작 중 6초 가만히 두면 막대가 숨고 누르면 다시 나옴. 막대는 반투명·큰 아이콘만(이름은 title), 굵기는 `WidthSlider`(연속 + `INK_WIDTHS` 자석, `snapWidth`, localStorage `cl-ink-width`, 학생 필기도 같은 것), 펜 옆 버튼·지우개 끝은 그동안 지우개(DrawSurface), ⠿로 끌어 옮기고(위·아래 가장자리에 붙음, 두 번 누르면 원래 자리) ◂로 접기 — 자리·접힘은 localStorage `cl-board-bar`. 예전 `/t/:id/pen`은 `/t/:id/screen?pen=1`(펜 든 채로)로 넘김. 즉석 슬라이드 `sessions/{id}/live/{slideId}`(afterId 뒤에 끼움, `lessons/liveSlides.js`의 mergeLiveSlides)와 장별 필기 `sessions/{id}/ink/{slideId}`(`lib/ink.js`). 수업 중 화면은 `useSessionLesson`으로 수업 자료 + 즉석 슬라이드를 합친 색인을 쓰고 `ctx.ink`로 필기를 그린다

## Firestore
- `users/{uid}.role`: student → teacher_pending(본인 요청) → teacher(관리자 승인). essay-platform(equipotential-surface) 방식
- 전체 시스템 관리자 = kooldogor@gmail.com, `firestore.rules`의 `isAdmin()`과 `src/firebase.js`의 `SUPER_ADMIN_EMAIL`에 고정 (둘 다 같이 바꿀 것)
- `lessons/{id}`(+slides) · `classes/{id}` · `sessions/{id}`(lessonId·classId·currentSlideId·quiz·quizRuns·spotlightLog) · `members/{uid}` · `responses/{uid}`(answers[활동ID], 메모는 answers['memo_'+슬라이드ID])
- Storage `lessons/{lessonId}/*.webp` 수업 자료 그림 (`storage.rules`, Blaze 필요)
- Storage `sessions/{sessionId}/answers/{uid}/*.webp` 서술형 답 사진(활동 `allowMedia`, 답 값 `photos`·`links` — `components/tasks/AnswerMedia.jsx`). 참여 학생 본인·열린 수업·사진만. 영상은 링크로만
- 규칙: `firestore.rules` — 학생은 자기 문서만, 교사는 자기 세션 전체, 관리자는 전체 읽기
- 규칙 테스트: `npm run test:rules` (Firestore 에뮬레이터, Java 필요)

## 규칙
- 한국어 UI, 터치 버튼 최소 48px, 안드로이드 태블릿 우선
- 평가용이 아니므로 감시 기능(이탈 감지 등)은 넣지 않는다
- Firebase 웹 키는 커밋해도 됨(보안은 rules)
- 기능을 바꾸거나 고치면 `src/lib/changelog.js`(교사 첫 화면 '🆕 업데이트 소식')에 그날 날짜로 한 일(done)·앞으로 할 일(planned)을 선생님이 알아듣는 말로 적는다
