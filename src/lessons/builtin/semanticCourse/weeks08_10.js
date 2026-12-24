// 8~10주차: 기말 프로젝트 착수, 역량질문(CQ)과 Protégé, OntoClean
import {
  ACCENT,
  NAVY,
  activitySlide,
  boardSlide,
  buildWeekLesson,
  callout,
  card,
  codeBox,
  contentSlide,
  coverSlide,
  poll,
  quiz,
  summarySlide,
  table,
} from './helpers.js'

// ── 8주차: 기말 프로젝트 착수 ──
export const WEEK_08 = buildWeekLesson({
  id: 'project-launch',
  week: 8,
  shortTitle: '기말 프로젝트 착수 & 5개 토픽',
  phase: '구축 · 프로젝트 온보딩',
  slides: [
    coverSlide({
      id: 'w08_cover',
      week: 8,
      phase: '설계 착수',
      mainTitle: '기말 프로젝트 착수:\n공개 온톨로지 확장',
      subtitle: 'DSRM 6단계 · 공통 작업 순서 4단계 · 5개 토픽 선택.\n팀 구성(2–4인)과 1·2지망 제출',
      reading: 'SW_Project_Guide.pdf (기말 프로젝트 안내문, 부록 A 토픽 5개)',
      notes: '이제 이론에서 실전 구축으로 넘어갑니다. 핵심 원칙은 "타당성은 설득이 아니라 시스템적 평가로 입증"입니다. (3분)',
    }),
    contentSlide({
      id: 'w08_dsrm',
      step: '방법론 프레임',
      heading: 'DSRM 6단계와 산출물·배점 로드맵',
      notes: 'Hevner et al.(2004) 설계과학 연구방법론(DSRM)과 우리 프로젝트 단계의 대응을 설명합니다. (7분)',
      elements: [
        ...table(80, 196, [280, 560, 380, 220], 78, [
          ['DSRM 단계', '프로젝트 활동', '핵심 산출물', '배점/일정'],
          ['1. 문제 정의', '토픽·서브도메인 선정, 동기 시나리오', '저장소 README', '8주차'],
          ['2. 목표 정의', '기존 공개 CQ 5개 분석 + 새 CQ 작성', 'CQ 문서', '11주차 (10점)'],
          ['3. 설계·개발', 'Protégé 확장 모듈 (클래스 10–20개)', 'OWL + 설계 노트', '11주차 포함'],
          ['4. 시연', '인스턴스 수십 건 · 위키데이터 QID 연계', 'Turtle KG + 연합 질의', '15주차 (15점)'],
          ['5. 평가', 'OntoClean · OOPS! · SHACL 검증', '평가 리포트', '15주차 (10점)'],
          ['6. 커뮤니케이션', 'GitHub Pages 웹 발행 + 최종 시연 발표', 'Pages + 발표', '15주차 (10점)'],
        ], { size: 22 }),
        ...callout(752, 90, '※ 최종 제출 안내 개정 반영: 평가 리포트(10점)와 KG+연계+발행(15점)은 15주차에 한 폴더로 통합 제출하며, 직렬화는 Turtle(.ttl)로 통일합니다.', { size: 22 }),
      ],
    }),
    contentSlide({
      id: 'w08_topics',
      step: '부록 A · 토픽 목록',
      heading: '다섯 개 공개 온톨로지 토픽과 한국 데이터',
      notes: '토픽당 최대 2팀 허용, 희망이 겹치면 대면에서 사다리타기(가위바위보)로 결정합니다. (8분)',
      elements: [
        ...table(80, 196, [230, 250, 440, 520], 98, [
          ['토픽', '기반 온톨로지', '한국 데이터', '독창적 설계 포인트'],
          ['1. 국가유산', 'ArCo (CQ 33, EP O)', '국가유산포털 지정·해제·소재지', '지정 유형 변경(보물→국보)·해제 이력 모듈'],
          ['2. 판소리·국악', 'Polifonia (KG O)', '국립국악원·무형유산원 자료', '사승(師承)·유파·바디(version) 전승 계보'],
          ['3. 감각 유산', 'Odeuropa (CQ 74)', '실록·『음식디미방』·『규합총서』', '후각→미각·청각 일반화, 맛 어휘 모듈'],
          ['4. 감염병', 'CODO (CQ 8, 합성)', '질병관리청 법정감염병(1~4급)', '집계 수준 접촉자 추적(개인정보 최소화)'],
          ['5. 식품 알레르기', 'FATO (CQ 18, 합성)', '식약처 22종·나이스 학교급식', '공급망→소비자(학생) 관점 식단-원재료-대체식'],
        ], { size: 22 }),
        ...callout(702, 110, '⚠️ 헬스 토픽(4·5) 주의: 진단·치료가 아니라 지식조직 대상으로 한정! 개인 식별 인스턴스는 가상 데이터만 사용합니다.', { tone: 'amber', size: 24 }),
      ],
    }),
    activitySlide({
      id: 'w08_poll',
      step: '팀 빌딩 · 수요 조사',
      heading: '📊 우리 반 토픽 1지망 실시간 조사',
      activity: poll(
        'w08_poll',
        '현재 가장 마음이 가는 프로젝트 토픽(1지망)을 골라 주세요.',
        ['1. 국가유산 (ArCo)', '2. 판소리·국악 (Polifonia)', '3. 한국 감각 유산 (Odeuropa)', '4. 감염병 (CODO)', '5. 식품 알레르기·급식 (FATO)'],
      ),
      notes: '1지망 분포를 바로 확인해 토픽당 최대 2팀 배정과 서브도메인 분담을 조정합니다. (5분)',
    }),
    contentSlide({
      id: 'w08_tooling',
      step: '실습 과제 · 도구 설치',
      heading: '이번 주 환경 구축 체크리스트 (스크린샷 3장 제출)',
      notes: '다음 주 Protégé 대면 실습을 위해 이번 주 안에 3가지 도구 실행을 반드시 확인하고 오게 합니다. (5분)',
      elements: [
        ...card(80, 200, 460, 420, '1️⃣ Protégé (데스크탑)', 'https://protege.stanford.edu\n\n• 설치 및 실행 화면 캡처\n• Class / Object Property /\n  Individuals / SPARQL 탭 확인\n• 맥에서 안 열릴 경우 Q&A에 캡처!', { color: NAVY, size: 25 }),
        ...card(570, 200, 460, 420, '2️⃣ Google Colab', '배포된 노트북 링크 접속\n\n• 구글 계정 로그인 후\n  노트북 사본 생성\n• 셀 실행 성공 화면 캡처', { color: ACCENT, size: 25 }),
        ...card(1060, 200, 460, 420, '3️⃣ GitHub 계정', 'https://github.com\n\n• 계정 생성 또는 로그인 확인\n• 프로필 페이지 캡처\n• 추후 GitHub Pages 발행용\n  (웹 업로드로 진행, git 명령 불필요)', { color: NAVY, size: 25 }),
        ...callout(654, 120, '🤖 AI 도구 정책: 문법·prefix 선언·합성 트리플 생성·프록시 에이전트 운용에만 허용. 모델링·평가 판단은 팀의 것이며 AI 사용 내역을 README에 기록합니다.'),
      ],
    }),
    summarySlide({
      id: 'w08_summary',
      week: 8,
      points: [
        '공통 작업 순서: ① 기존 CQ 5개 분석 → ② 새 CQ 작성 → ③ 확장 모듈 설계 → ④ 적재·검증·발행.',
        '다섯 토픽 모두 공개 온톨로지를 재사용해 한국 데이터 요구에 맞게 확장한다.',
        '타당성은 주장이 아니라 OntoClean·OOPS!·SHACL의 근거로 입증한다.',
      ],
      nextWeek: '9주차 · 역량질문(CQ)과 Protégé (Ontology 101)\n대면 실습: 기반 온톨로지 CQ 분석표 + 합성 트리플 SPARQL 재현!',
      assignment: '도구 설치 스크린샷 3장(Protégé, Colab, GitHub) + 팀 1·2지망 확정',
      notes: '팀별 1·2지망을 확정하며 수업을 마칩니다. (3분)',
    }),
  ],
})

// ── 9주차: 역량질문(CQ)과 Protégé ──
export const WEEK_09 = buildWeekLesson({
  id: 'cq-protege',
  week: 9,
  shortTitle: '역량질문(CQ)과 Protégé · Ontology 101',
  phase: '설계 · 대면 워크숍',
  slides: [
    coverSlide({
      id: 'w09_cover',
      week: 9,
      phase: '설계 워크숍',
      mainTitle: '역량질문(CQ)과\nProtégé 실습',
      subtitle: 'Ontology 101의 일곱 단계.\n"판정은 관찰이 아니라 근거다."',
      reading: 'Noy & McGuinness, Ontology Development 101 (2001) · Gruninger & Fox (1995)',
      notes: '오늘 대면 실습의 핵심 규칙: "답 가능"이라고 쓰려면 실제/합성 재현 질의 결과가 있어야 하고, "불가"라면 무엇이 없어서 불가인지 지목해야 합니다. (2분)',
    }),
    contentSlide({
      id: 'w09_101',
      step: '핵심 개념 1',
      heading: 'Ontology 101의 7단계와 우리 프로젝트 대응',
      notes: '101에는 평가 단계가 없기 때문에 우리 수업은 10–11주차에 OntoClean·OOPS!를 끼워 넣습니다. (7분)',
      elements: [
        ...table(80, 196, [310, 470, 660], 78, [
          ['101 단계', '하는 일', '우리 프로젝트 대응'],
          ['1. 범위와 역량질문(CQ)', '온톨로지가 답할 질문 목록 확정', '기존 공개 CQ 5개 분석 + 새 CQ 작성'],
          ['2. 재사용 검토', '처음부터 짓지 말고 기존 온톨로지 import', '기반 온톨로지 확정 (ArCo·Polifonia 등)'],
          ['3. 용어 열거', '문장에서 명사·동사 추출 → 기존/신규 분류', '없는 용어 5–15개 = 확장 모듈 재료'],
          ['4–6. 클래스·속성·제약', 'is-a 검사, 객체/데이터 속성, 기수·∃·∀', 'Protégé 확장 모듈 (클래스 10–20개)'],
          ['7. 인스턴스', '개체 생성 및 속성값 채우기', '12–13주차 Turtle / rdflib 적재'],
        ], { size: 22 }),
        ...callout(696, 115, '🔄 101의 세 원칙: ① 정답은 하나가 아니다 ② 설계는 반드시 반복적이다 ③ 개념은 실제 대상·관계에 가깝게 (명사=클래스, 동사=속성).'),
      ],
    }),
    contentSlide({
      id: 'w09_cq_types',
      step: '핵심 개념 2 · CQ 작성법',
      heading: '좋은 CQ의 5가지 유형과 흔한 실수',
      notes: 'CQ가 곧 설계의 범위이자 마지막 검사 기준입니다. 질문 속 명사·동사가 클래스·속성으로 보여야 합니다. (7분)',
      elements: [
        ...table(80, 196, [240, 380, 820], 78, [
          ['CQ 유형', '질문 틀', '프로젝트 예시'],
          ['사실 조회', 'X의 Y는 무엇인가?', '기생충의 배급사는?'],
          ['분류 판정', 'X는 어떤 종류인가?', '이 국가유산은 국보인가 보물인가?'],
          ['관계 추적', 'X와 Y는 어떻게 연결되는가?', '이 소리꾼의 스승의 스승은?'],
          ['조건 검색', '조건 C를 만족하는 X는?', '해제 후 재지정된 유산은?'],
          ['집계·비교', 'X가 몇 개 / 더 많은가?', '유파별 전승자 수는?'],
        ], { size: 23 }),
        ...callout(696, 120, '⚠️ 흔한 실수: 너무 넓음("무엇을 알 수 있나?") · 예/아니오만 나열 · 데이터 양 의존("가장 유명한 것은?") · 명사/동사가 모델에 안 보임!', { tone: 'amber', size: 24 }),
      ],
    }),
    contentSlide({
      id: 'w09_pitfalls',
      step: '핵심 개념 3 · 101 함정 체크',
      heading: '클래스·속성 설계 시 자주 빠지는 6가지 함정',
      notes: '특히 "속성값을 클래스로 만들지 마라"(RedWine/WhiteWine)와 "이름에 정보 숨기지 마라"(RedWine_from_France)를 강조하세요. (6분)',
      elements: [
        ...card(80, 196, 700, 440, '❌ 피해야 할 모델링 함정', '1. 클래스 vs 인스턴스 혼동 (한국영화 vs 기생충)\n2. 속성값을 클래스로 만듦 (다른 속성이 안 붙을 때)\n3. 형제 중복·동의어 클래스 → rdfs:altLabel 사용\n4. 순환 계층 (A ⊑ B ⊑ A → 동치로 오판)\n5. 너무 깊거나 넓음 (형제 2–12개 경험칙)\n6. 이름에 정보 숨기기 (RedWine_from_France)', { color: '#b45309', fill: '#fffbeb', size: 25 }),
        ...card(810, 196, 710, 440, '🧪 오늘 대면 실습: CQ 판정 규칙', '워크시트: SW_W09_워크시트_CQ분석표.docx\n\n① Protégé에서 기반 온톨로지 구조 직접 확인\n   (CQ가 묻는 클래스·속성이 실제로 있는가?)\n② Colab 노트북에서 합성 트리플 생성 → SPARQL 실행\n③ 판정: 답 가능 / 부분 / 불가\n   (근거 쿼리 결과 또는 빠진 요소 정확히 지목!)', { color: NAVY, size: 25 }),
        ...callout(664, 110, '💡 오늘 수업 안에서는 팀당 CQ 2개까지 완성하면 충분합니다. 나머지는 11주차 제출 전까지 마저 채우세요.'),
      ],
    }),
    activitySlide({
      id: 'w09_quiz',
      step: '개념 확인',
      heading: '⚡ 퀴즈: is-a 검사와 101 함정',
      activity: quiz(
        'w09_quiz',
        'Ontology 101의 관점에서 다음 중 가장 문제가 있는 클래스 설계는?',
        ['문화유산 → 건축유산 → 목조건축', 'RedWine과 WhiteWine을 나누고 서로 다른 숙성·페어링 속성을 부여함', '프랑스산 레드와인을 클래스 "RedWine_from_France"로 명명함', '동의어 이름을 클래스 두 개 대신 rdfs:label / altLabel로 처리함'],
        3,
        25,
      ),
      notes: '속성값(산지)을 클래스 이름에 숨기면 질의와 재사용이 모두 망가집니다. (3분)',
    }),
    boardSlide({
      id: 'w09_board',
      step: '대면 워크숍 · 실시간 점검',
      heading: '👥 팀 보드: 기존 CQ 판정 중간 공유',
      cols: ['답 가능 (근거 확보)', '부분 / 불가 (빠진 요소)', '새 CQ 아이디어 (한국 데이터)'],
      prompt: '팀별 기반 온톨로지에서 확인한 CQ 판정 결과와 한국 데이터용 새 CQ 후보를 올려 주세요.',
      notes: '합성 트리플로 재현할 때 AI 도움을 받아도 되지만, 실제 어휘(IRI) 확인과 실행 검증은 반드시 팀이 직접 해야 합니다. (15분)',
    }),
    summarySlide({
      id: 'w09_summary',
      week: 9,
      points: [
        'CQ는 온톨로지의 범위 결정 도구이자 마지막 검증 기준이다.',
        'Ontology 101: 재사용 → 용어 열거 → 클래스·속성·제약 → 인스턴스 (반복!).',
        '판정은 관찰이 아니라 근거(SPARQL 실행 결과 또는 누락 요소 지목)다.',
      ],
      nextWeek: '10주차 · OntoClean: 분류 계층의 품질 검사\n"is-a 검사를 통과해도 틀리는 subClassOf"를 4가지 메타속성으로 잡아냅니다.',
      assignment: 'SW_W09_워크시트_CQ분석표.docx 제출 (기존 CQ 5개 초안)',
      notes: '마무리 및 워크시트 제출 안내 (2분)',
    }),
  ],
})

// ── 10주차: OntoClean ──
export const WEEK_10 = buildWeekLesson({
  id: 'ontoclean',
  week: 10,
  shortTitle: 'OntoClean: 분류 계층의 품질 검사',
  phase: '평가 · Guarino & Welty',
  slides: [
    coverSlide({
      id: 'w10_cover',
      week: 10,
      phase: '평가',
      mainTitle: 'OntoClean\n분류 계층 품질 검사',
      subtitle: 'is-a 검사를 통과해도 틀리는 subClassOf가 있다.\n경직성(R) · 동일성(I) · 단일성(U) · 의존성(D)',
      reading: 'Guarino & Welty, An Overview of OntoClean (2009)',
      notes: '"모든 사람은 법적 행위자다(사람 ⊑ 법적 행위자)"는 논리적 모순이 아니라 추론기가 못 잡는 의미 수준의 오류입니다! (2분)',
    }),
    activitySlide({
      id: 'w10_open',
      step: '진단 질문',
      heading: '📊 "숭례문(2008 화재→2013 복원)"은 같은 유산인가?',
      activity: poll(
        'w10_open',
        '2008년 화재로 소실 후 2013년 복원된 숭례문은, 2007년의 숭례문과 같은 개체일까요?',
        ['예 — 지정·역사적 연속성이 동일성 기준이다', '아니오 — 물리적 재료가 동일성 기준이다', '기준을 먼저 선언하기 전엔 답할 수 없다'],
      ),
      notes: '정답은 3번! 어느 쪽이 옳으냐가 아니라 "내 온톨로지가 어떤 동일성 기준(+O)을 쓰는지 선언하는 것"이 설계입니다. (4분)',
    }),
    contentSlide({
      id: 'w10_meta',
      step: '핵심 개념 1 · 4가지 메타속성',
      heading: 'OntoClean의 네 가지 꼬리표: R · I · U · D',
      notes: '각 메타속성의 판정 질문을 정확히 외우기보다, 예시(사람 vs 학생, 석탑 vs 석재)로 직관적으로 판정하게 합니다. (10분)',
      elements: [
        ...card(80, 196, 700, 270, 'R · 경직성 (Rigidity)', '그만두고도 같은 개체로 남을 수 있는가?\n• +R (rigid): 본질적 (사람, 영화, 석탑)\n• ~R (anti-rigid): 역할·단계 (학생, 감독, 보유자, 확진자)\n• -R (non-rigid): 일부만 본질 (붉은 것)', { color: NAVY, size: 24 }),
        ...card(810, 196, 710, 270, 'I · 동일성 (Identity)', '두 인스턴스가 같은지 무엇으로 판정하는가?\n• +I: 기준 있음 (상속 포함)\n• +O: 기준을 직접 공급 (예: 주민번호, 지정번호)\n• -I: 기준 없음  ※ 다른 기준은 같은 계층 불가!', { color: ACCENT, size: 24 }),
        ...card(80, 496, 700, 270, 'U · 단일성 (Unity)', '반으로 나누면 두 개인가, 반쪽 두 개인가?\n• +U (whole): 석탑, 사람, 공연 1회\n• ~U (anti-unity): 물, 점토, 석재 (양 amount)\n• -U (non-unity): 전체와 양이 섞임 (음악자료)', { color: ACCENT, size: 24 }),
        ...card(810, 496, 710, 270, 'D · 의존성 (Dependence)', '다른 개체 없이 홀로 존재할 수 있는가?\n• +D (dependent): 외부 개체 필요 (학생, 보유자)\n• -D (independent): 홀로 존재 가능 (사람, 건물)', { color: NAVY, size: 24 }),
      ],
    }),
    contentSlide({
      id: 'w10_rules',
      step: '핵심 개념 2 · 위반 패턴',
      heading: '꼬리표끼리 충돌하는 금지 연결 (p ⊑ q)',
      notes: '핵심 공식 한 줄: "역할·단계·양 위에 본질·전체를 세우지 말 것!" 그리고 역할(~R, +D)은 하위클래스 대신 관계·이벤트로 뺍니다. (8분)',
      elements: [
        ...table(80, 196, [250, 470, 720], 92, [
          ['금지 패턴', '전파 이유', '대표 위반 예시'],
          ['+R ⊑ ~R', '상위가 반경직이면 하위도 반경직이어야 함', '사람(+R) ⊑ 법적 행위자(~R)  (반대는 합법!)'],
          ['-I ⊑ +I', '동일성 기준은 상속되어 사라질 수 없음', '기준 없는 묶음을 +I 클래스 아래에 둠'],
          ['+U ⊑ ~U', '"전체"가 "양"의 한 종류일 수 없음', '석탑(+U) ⊑ 석재(~U) — 구성이지 포섭 아님'],
          ['-D ⊑ +D', '독립 개체를 의존 클래스 아래에 둘 수 없음', '사람(-D) ⊑ 보유자(+D)'],
        ], { size: 24 }),
        ...callout(664, 125, '⭐ 역할의 공식: 역할 = ~R(그만둘 수 있음) + +D(상대가 있어야 성립). 이 조합이 보이면 하위 클래스 대신 관계·이벤트(지정 이벤트, 전승 이벤트)로 모델링하세요!', { tone: 'amber' }),
      ],
    }),
    activitySlide({
      id: 'w10_quiz',
      step: '개념 확인',
      heading: '⚡ 퀴즈: OntoClean 메타속성 위반 찾기',
      activity: quiz(
        'w10_quiz',
        '다음 subClassOf 연결 중 OntoClean의 경직성 제약(+R ⊑ ~R)을 위반하는 것은?',
        ['국보지정이벤트 ⊑ 지정이벤트', '보유자(~R) ⊑ 사람(+R)', '사람(+R) ⊑ 확진자(~R)', '청자 ⊑ 도자기'],
        3,
        25,
      ),
      notes: '확진자(~R, 단계)는 그만둘 수 있으므로 사람(+R)을 그 아래 두면 +R ⊑ ~R 위반입니다. 반대로 확진자 ⊑ 사람은 합법(또는 이벤트로 빼기 권장)입니다. (3분)',
    }),
    boardSlide({
      id: 'w10_board',
      step: '워크시트 실습 · 메타속성표',
      heading: '👥 팀 보드: 내 모듈 클래스 태깅하기',
      cols: ['본질/종류 (+R, -D)', '역할/단계 (~R, +D)', '검토 필요 (기준·위반 의심)'],
      prompt: '팀 확장 모듈의 핵심 클래스 6~10개를 세 칸으로 분류하고, ~R·+D 클래스를 이벤트로 뺄지 논의해 보세요.',
      notes: 'SW_W10_워크시트_메타속성표.docx 작성의 바로 전 단계로 활용합니다. (10분)',
    }),
    summarySlide({
      id: 'w10_summary',
      week: 10,
      points: [
        '잘못된 subClassOf는 대개 논리 모순이 아니라 추론기가 못 잡는 의미 수준의 오류다.',
        'OntoClean 4속성: 경직성(R), 동일성(I/+O), 단일성(U), 의존성(D).',
        '역할·단계(~R, +D)는 하위 클래스가 아니라 관계·이벤트로 빼는 것을 먼저 검토한다.',
      ],
      nextWeek: '11주차 · 온톨로지 요구사항과 평가 (OOPS!)\n실제 예시 OWL(숭례문·판소리·알레르겐)과 두 홉 SPARQL 질의 실습!',
      assignment: 'SW_W10_워크시트_메타속성표.docx 작성 (11주차 설계 제출물에 포함)',
      notes: '마무리 및 11주차 제출물 일정 안내 (2분)',
    }),
  ],
})
