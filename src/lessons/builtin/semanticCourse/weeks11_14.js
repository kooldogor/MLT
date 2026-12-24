// 11~14주차: 평가·OOPS!, 지식그래프·위키데이터, SHACL 1부(DCTAP), SHACL 2부(PED)·발행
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

// ── 11주차: 온톨로지 요구사항과 평가 · OOPS! ──
export const WEEK_11 = buildWeekLesson({
  id: 'evaluation-oops',
  week: 11,
  shortTitle: '온톨로지 평가 · OOPS! · 두 홉 질의',
  phase: '평가 · 대면 실습',
  slides: [
    coverSlide({
      id: 'w11_cover',
      week: 11,
      phase: '평가',
      mainTitle: '온톨로지 평가와\nOOPS! · 두 홉 질의',
      subtitle: '검증(Verification) vs 확인(Validation).\n구조 결함 스캔(OOPS!)과 이벤트 모델링의 힘',
      reading: 'Gómez-Pérez (2001) · Poveda-Villalón et al. (2014, OOPS!) · SW_W11_질의모음.txt',
      notes: '이번 주부터 설계 결과물을 "평가라는 근거"로 입증하기 시작합니다. OOPS!는 오탐도 나오므로 수용/반박 근거 기록이 핵심입니다. (2분)',
    }),
    contentSlide({
      id: 'w11_eval',
      step: '핵심 개념 1',
      heading: '평가란 무엇인가: 검증 vs 확인, 5가지 접근',
      notes: 'UPM MOOC과 openHPI(Harald Sack) 핵심 내용을 한 장에 요약합니다. 이 틀이 그대로 평가 리포트의 목차가 됩니다. (7분)',
      elements: [
        ...card(80, 196, 700, 260, '🔍 검증 (Verification)', '"올바르게 만들었는가?" — 명세에 비추어\n• CQ 재현 SPARQL (과업 기반)\n• OOPS! 스캔 (구조 기반)', { color: NAVY, size: 26 }),
        ...card(810, 196, 710, 260, '🌍 확인 (Validation)', '"올바른 것을 만들었는가?" — 현실에 비추어\n• OntoClean 메타속성표 (전문가 기반)\n• 한국 데이터 대조 (데이터 기반)', { color: ACCENT, size: 26 }),
        ...table(80, 488, [310, 560, 570], 78, [
          ['공통 평가 기준', '확인할 질문', '우리 수업 도구'],
          ['일관성 (Consistency)', '모순·의미 비일관이 없는가?', '추론기 + OntoClean'],
          ['완전성 (Completeness)', 'CQ에 답할 개념·속성이 다 있는가?', 'CQ 재현 SPARQL'],
          ['간결성 (Conciseness)', '중복·누락·불필요한 선언이 없는가?', 'OOPS! (수용 / 오탐 반박)'],
        ], { size: 23 }),
      ],
    }),
    contentSlide({
      id: 'w11_twohop',
      step: '핵심 개념 2 · SW_W11_질의모음.txt',
      heading: '이벤트·관계 모델링이 여는 두 홉(2-hop) SPARQL 질의',
      notes: '역할·지위를 하위 클래스가 아니라 관계·이벤트로 뺐기 때문에, 숭례문 지정 이력·박록주 계보·샌드위치 숨은 알레르겐 질의가 가능해집니다! (9분)',
      elements: [
        ...codeBox(80, 196, 700, 410, 'SELECT ?스승 ?스승의스승 WHERE {\n  ?t1 ex:hasStudent ex:ParkNokJu .\n  ?t1 ex:hasTeacher ?a .\n  ?t2 ex:hasStudent ?a .\n  ?t2 ex:hasTeacher ?b .\n  ?a rdfs:label ?스승 .\n  ?b rdfs:label ?스승의스승 .\n}\n# 결과: 김정문 | 송만갑', { label: '예시 1 · 판소리 전승 계보 (2-hop)', size: 22 }),
        ...codeBox(810, 196, 710, 410, 'SELECT ?간접원재료 ?알레르겐 WHERE {\n  ?x ex:usedAsIngredientIn ?y .\n  ?y ex:usedAsIngredientIn ex:Sandwich .\n  ?x ex:hasLabelling ?l .\n  ?l ex:declaresAllergen ?a .\n  ?x rdfs:label ?간접원재료 .\n  ?a rdfs:label ?알레르겐 .\n}\n# 결과: 밀가루 | 글루텐 함유 곡류', { label: '예시 2 · 숨은 알레르겐 추적 (2-hop)', size: 22 }),
        ...callout(636, 130, '💡 공통 교훈: 두 홉 질의(계보, 숨은 알레르겐)가 가능한 것은 역할·지위를 하위 클래스가 아니라 관계·이벤트로 뺐기 때문입니다!'),
      ],
    }),
    activitySlide({
      id: 'w11_quiz',
      step: '개념 확인',
      heading: '⚡ 퀴즈: OOPS! 평가 결과 다루기',
      activity: quiz(
        'w11_quiz',
        'OOPS!(https://oops.linkeddata.es/) 스캔 결과로 경고가 떴을 때, 평가 리포트에서 요구하는 올바른 태도는?',
        ['경고 개수가 0개가 될 때까지 무조건 모두 삭제한다', '모든 경고를 오탐이라고 적고 넘어간다', '수용한 결함과 오탐으로 반박한 결함을 구분하고 근거를 적는다', 'OOPS! 결과는 OntoClean 검사를 대체한다'],
        3,
        25,
      ),
      notes: 'OOPS!는 구조 기반 자동 도구라 subClassOf의 존재론적 오용(OntoClean 영역)을 거의 못 잡으며, 일부 경고는 오탐입니다. (3분)',
    }),
    boardSlide({
      id: 'w11_board',
      step: '대면 실습 · OOPS! 스캔 공유',
      heading: '👥 팀 보드: OOPS! 경고 수용 vs 반박',
      cols: ['수용한 결함 (수정 완료)', '오탐으로 반박 (근거)', 'OntoClean으로만 잡은 문제'],
      prompt: '팀 확장 모듈을 OOPS!에 돌린 뒤, 주요 경고 코드(예: P04, P08, P13 등)와 판단 근거를 공유해 주세요.',
      notes: 'OOPS!에 접속이 안 될 경우 https://askwol.net 도 대안으로 사용할 수 있습니다. (12분)',
    }),
    summarySlide({
      id: 'w11_summary',
      week: 11,
      points: [
        '검증(Verification)은 명세 대비(CQ·OOPS!), 확인(Validation)은 현실 대비(OntoClean·데이터)다.',
        '역할·지위를 관계·이벤트로 모델링하면 두 홉 SPARQL 질의가 가능해진다.',
        'OOPS! 결과는 결함 나열이 아니라 "수용 vs 오탐 반박과 근거"의 기록이다.',
      ],
      nextWeek: '12주차 · 지식그래프와 위키데이터 연결\nTBox(스키마) 위에 실제 개체(ABox)를 채우고 위키데이터 QID로 외부와 연결합니다.',
      assignment: '온톨로지 설계 + CQ (10점) 제출 · SW_W11_워크시트_확장모듈_v3.docx 완료',
      notes: '11주차 마일스톤(10점) 제출 확인 안내 (2분)',
    }),
  ],
})

// ── 12주차: 지식그래프와 위키데이터 연결 ──
export const WEEK_12 = buildWeekLesson({
  id: 'kg-wikidata',
  week: 12,
  shortTitle: '지식그래프와 위키데이터 연결',
  phase: '구축 · 인스턴스 & 연계',
  slides: [
    coverSlide({
      id: 'w12_cover',
      week: 12,
      phase: '구축',
      mainTitle: '지식그래프(KG)와\n위키데이터 연결',
      subtitle: 'TBox + ABox + 외부 그래프 식별자.\n"내 그래프의 숭례문과 위키데이터의 Q465345는 같은가?"',
      reading: 'Hogan et al. (2021), Knowledge Graphs (§1, §3.2) · Vrandečić & Krötzsch (2014), Wikidata',
      notes: '스키마(TBox)는 완성되었습니다. 이번 주는 개체(ABox)를 채우고 외부 그래프와 연결하는 "동일성(Identity)"이 주인공입니다. (2분)',
    }),
    contentSlide({
      id: 'w12_iri_rules',
      step: '핵심 개념 1 · 인스턴스 작성 규칙',
      heading: '인스턴스 채우기 3가지 방법 & IRI 주의사항',
      notes: '특히 "개체는 만드는 시점의 온톨로지 IRI 밑에 생긴다"와 "한글 IRI 금지 → 영문 IRI + @ko/@en 레이블"을 강조하세요. (7분)',
      elements: [
        ...card(80, 196, 560, 390, '✍️ 인스턴스 작성 3가지 방법', 'A. Protégé Individuals 탭 (소수 건)\nB. Turtle 텍스트 직접 작성 (10건+)\nC. 표 → AI → Turtle 변환\n   (반드시 Protégé로 열어 지어낸\n    속성이 없는지 검증!)\n\n규모: CQ 답이 나올 만큼 (5~10건 → 확장)', { color: NAVY, size: 25 }),
        ...table(670, 196, [300, 550], 96, [
          ['규칙', '이유 / 예시'],
          ['IRI 먼저 고정', '나중에 바꿔도 이미 만든 개체는 안 바뀜'],
          ['영문 IRI + 레이블', 'ex:Sungnyemun rdfs:label "숭례문"@ko'],
          ['언어 태그 부착', '"Sungnyemun"@en, "숭례문"@ko'],
          ['사건도 IRI 부여', 'ex:Designation_Sungnyemun_1962'],
        ], { size: 23 }),
        ...callout(626, 135, '⚠️ 위키데이터 연결 시 주의 (최종 제출 안내): 반드시 Protégé의 Annotations → IRI Editor 탭에 http://www.wikidata.org/entity/Q... 형태로 입력하세요! (https://.../wiki/Q... 나 Literal 불가)', { tone: 'amber', size: 23 }),
      ],
    }),
    contentSlide({
      id: 'w12_wd_links',
      step: '핵심 개념 2 · 연결 강도',
      heading: '위키데이터 구조와 연결의 세 가지 강도',
      notes: '숭례문(Q465345)의 P571 inception이 1396과 2013 두 개인 것을 보여주며 10주차 동일성 질문을 다시 연결합니다! (9분)',
      elements: [
        ...table(80, 196, [310, 440, 690], 92, [
          ['연결 속성', '주장하는 것 / 추론 결과', '언제 쓰나'],
          ['owl:sameAs', '완전히 같은 개체 (진술 전부 합침!)', '동일성 기준이 정말 같을 때만 (무겁고 위험)'],
          ['skos:exactMatch / closeMatch', '같은/비슷한 개념 (진술 합치지 않음)', '개념·분류 항목의 대응 (KOS 크로스워크)'],
          ['rdfs:seeAlso', '더 볼 곳이 있음 (아무것도 합치지 않음)', '단순 관련 정보 연결 (가장 안전)'],
        ], { size: 23 }),
        ...codeBox(80, 512, 1440, 260, 'SELECT ?지정 ?지정Label ?시작 WHERE {\n  wd:Q465345 p:P1435 ?st .        # 숭례문(Q465345)의 지정 진술 노드\n  ?st ps:P1435 ?지정 .             # 진술의 값 (대한민국 국보)\n  OPTIONAL { ?st pq:P580 ?시작 }  # 한정자(qualifier): 시작 시점 (1962-12-20)\n  SERVICE wikibase:label { bd:serviceParam wikibase:language "ko,en" . }\n}', { label: 'Wikidata Query Service (query.wikidata.org) — p:/ps:/pq: 한정자 질의', size: 22 }),
      ],
    }),
    activitySlide({
      id: 'w12_quiz',
      step: '개념 확인',
      heading: '⚡ 퀴즈: 위키데이터 연결 속성 선택',
      activity: quiz(
        'w12_quiz',
        '위키데이터의 항목을 Turtle로 연결할 때 연합 질의가 정상 작동하는 올바른 표기는?',
        ['rdfs:seeAlso "https://www.wikidata.org/wiki/Q465345" .', 'rdfs:seeAlso "http://www.wikidata.org/entity/Q465345"^^xsd:anyURI .', 'rdfs:seeAlso <http://www.wikidata.org/entity/Q465345> .', 'owl:sameAs <https://ko.wikipedia.org/wiki/숭례문> .'],
        3,
        25,
      ),
      notes: '꺾쇠(<...>)로 감싼 entity IRI 형태가 아니면 SPARQL 연합 질의에서 조인이 되지 않습니다! (3분)',
    }),
    activitySlide({
      id: 'w12_short',
      step: '실습 점검',
      heading: '✍️ 내 팀 핵심 개체의 위키데이터 QID 찾기',
      activity: {
        id: 'w12_short',
        type: 'short',
        prompt: '팀 도메인의 개체 1개를 골라 ① 위키데이터 QID ② 선택한 연결 속성(sameAs/closeMatch/seeAlso) ③ 그 이유를 적어 보세요.',
        placeholder: '예) 숭례문 / Q465345 / rdfs:seeAlso — 위키데이터는 물리적 복원 연도(2013)를 함께 기록해 동일성 기준이 조금 다르기 때문.',
      },
      notes: 'sameAs를 관성적으로 남용하지 않고 동일성 기준을 점검하는 습관을 확인합니다. (6분)',
    }),
    summarySlide({
      id: 'w12_summary',
      week: 12,
      points: [
        '지식그래프 = TBox(스키마) + ABox(인스턴스) + 외부 그래프 식별자(연계).',
        'IRI는 영문으로 먼저 고정하고, 한글·영문 이름은 rdfs:label과 언어 태그로 단다.',
        '위키데이터 연결은 꺾쇠 IRI(<http://www.wikidata.org/entity/Q...>)로 하며, sameAs는 신중하게 쓴다.',
      ],
      nextWeek: '13주차 · SHACL 1부: 그래프의 빈칸을 검사하기\nOWL이 하지 못하는 "필수 값·개수·자료형 위반 검사"를 DCTAP 표에서 SHACL로 변환합니다.',
      assignment: '팀 모듈(팀명_ext.owl)에 핵심 인스턴스 5~10건 채워 오기',
      notes: '다음 주 대면 1부 위키데이터 연결 + 2부 DCTAP→SHACL 변환 실습을 예고합니다. (2분)',
    }),
  ],
})

// ── 13주차: SHACL 1부 — 그래프의 빈칸을 검사하기 ──
export const WEEK_13 = buildWeekLesson({
  id: 'shacl-part1',
  week: 13,
  shortTitle: 'SHACL 1부: DCTAP에서 셰이프로',
  phase: '검증 · 닫힌 세계 검증',
  slides: [
    coverSlide({
      id: 'w13_cover',
      week: 13,
      phase: '검증',
      mainTitle: 'SHACL 1부:\n그래프의 빈칸 검사',
      subtitle: 'OWL은 사실을 늘리고, SHACL은 사실을 검사한다.\nDCTAP 표 한 줄 → SHACL 속성 제약 하나',
      reading: 'DCMI DCTAP Primer · W3C SHACL (2017) §1–2 · AI-Trendy 4화 / openHPI KG 3.6',
      notes: '7주차에 던진 OWA 질문이 오늘 SHACL이라는 닫힌 세계 검증 도구로 돌아옵니다! (2분)',
    }),
    contentSlide({
      id: 'w13_owl_vs_shacl',
      step: '핵심 개념 1',
      heading: '같은 문장을 다르게 읽는 OWL vs SHACL',
      notes: '"OWL에 최소 개수만 잔뜩 선언하고 데이터 품질이 잡히길 기다리는 실수"를 우리 팀 모듈에서 직접 찾아보게 합니다. (7분)',
      elements: [
        ...table(80, 196, [360, 540, 540], 110, [
          ['선언 내용', 'OWL (추론 · 열린 세계 OWA)', 'SHACL (검증 · 닫힌 세계 CWA)'],
          ['전승 이벤트에는\n스승이 최소 1명', '스승이 안 적혀 있으면\n"어딘가 있을 것" → 오류 아님!', '스승이 안 적혀 있으면\n"위반!" → 보고서에 개체 지목'],
          ['핵심 역할', '새로운 사실을 추론·분류 (사실 늘리기)', '데이터 누락·형식·개수 점검 (품질 검사)'],
        ], { size: 24 }),
        ...callout(570, 175, '🧩 셰이프의 세 가지 필수 요소:\n1. 대상 지정 (sh:targetClass) — ⚠️ 대상이 없으면 검사 개체가 0개가 되어 아무것도 못 잡습니다!\n2. 속성 경로 (sh:path)\n3. 조건 제약 (sh:minCount, sh:maxCount, sh:datatype, sh:class)', { tone: 'sky', size: 25 }),
      ],
    }),
    contentSlide({
      id: 'w13_dctap',
      step: '핵심 개념 2 · DCTAP → SHACL',
      heading: 'Turtle 없이 표(DCTAP)에서 SHACL 만들기',
      notes: '응용 프로파일은 사람이 표로 쓰는 문서입니다. DCTAP의 열 이름과 SHACL 제약이 1:1로 대응됨을 보여줍니다. (7분)',
      elements: [
        ...table(80, 196, [340, 420, 680], 86, [
          ['DCTAP 열', 'SHACL 제약', '의미 (예: 전승 이벤트 셰이프)'],
          ['shapeID', 'sh:targetClass', '검사할 대상 클래스 (ex:Transmission)'],
          ['propertyID', 'sh:path', '검사할 속성 (ex:hasTeacher)'],
          ['mandatory (true/false)', 'sh:minCount 1', '필수 값인가? 없으면 위반!'],
          ['repeatable (true/false)', 'sh:maxCount 1', '값이 2개 이상이면 위반!'],
          ['valueDataType / NodeType', 'sh:datatype / sh:class', '자료형(xsd:integer 등) 또는 값의 클래스'],
        ], { size: 23 }),
        ...callout(648, 130, '🎯 오늘 실습 성공 기준: "우리가 만든 SHACL 셰이프 하나가 실제 우리 데이터(또는 의도적 위반 데이터)에서 위반을 잡아내는 것!"'),
      ],
    }),
    activitySlide({
      id: 'w13_quiz',
      step: '개념 확인',
      heading: '⚡ 퀴즈: "검사한 개체 0개" 함정',
      activity: quiz(
        'w13_quiz',
        'SHACL 검증을 돌렸는데 "위반 없음"이 나왔지만 자세히 보니 "검사한 개체 수 = 0개"였습니다. 가장 유력한 원인은?',
        ['데이터가 완벽해서 오류가 하나도 없다', 'sh:targetClass의 접두어(IRI)가 실제 데이터의 클래스 IRI와 맞지 않는다', 'OWL 파일에 owl:sameAs가 빠져 있다', 'sh:maxCount를 0으로 설정해야 한다'],
        2,
        25,
      ),
      notes: '최종 제출 전 확인 리스트의 핵심 항목("검사한 개체가 0개가 아닌가?")과 직결되는 질문입니다. (3분)',
    }),
    boardSlide({
      id: 'w13_board',
      step: '대면 2부 · DCTAP 표 작성',
      heading: '👥 팀 보드: 우리 데이터의 "없는 것" 규칙화',
      cols: ['대상 클래스 (targetClass)', '속성·필수·반복 조건', '의도적 위반 시나리오'],
      prompt: '위키데이터와 비교해 찾은 "없는 것" 하나를 DCTAP 규칙으로 적고, 어떻게 일부러 망가뜨려 검증할지 적어 보세요.',
      notes: '예: 필수 값 지우기, 값 하나 더 넣기, 자료형(문자열↔정수) 바꾸기! (12분)',
    }),
    summarySlide({
      id: 'w13_summary',
      week: 13,
      points: [
        'OWL은 열린 세계에서 사실을 추론하고, SHACL은 닫힌 세계에서 위반을 검사한다.',
        'DCTAP 표 한 줄(대상·속성·필수·반복·자료형)이 SHACL 속성 제약 하나로 변환된다.',
        '"위반 없음"을 믿기 전에 반드시 "검사한 개체 수가 0보다 큰지" 확인한다.',
      ],
      nextWeek: '14주차 · SHACL 2부 (PED) & 웹 발행\n5주차의 경로 등식(PED)을 sh:equals로 자동 검사하고 GitHub Pages 발행을 준비합니다.',
      assignment: '팀별 SHACL 셰이프 1개 이상 초안 + 의도적 위반 시험 데이터(test/팀명_violations.ttl) 구상',
      notes: '다음 주가 정규 강의의 마지막(발행 안내 포함)임을 알립니다. (2분)',
    }),
  ],
})

// ── 14주차: SHACL 2부 (PED) & 발행 안내 ──
export const WEEK_14 = buildWeekLesson({
  id: 'shacl-ped',
  week: 14,
  shortTitle: 'SHACL 2부(PED) & 최종 발행 안내',
  phase: '검증 · 웹 발행',
  slides: [
    coverSlide({
      id: 'w14_cover',
      week: 14,
      phase: '검증 · 발행',
      mainTitle: 'SHACL 2부 (PED)\n& 최종 발행 안내',
      subtitle: '5주차 경로 등식(PED)이 sh:equals 검증 규칙이 된다.\nTurtle 정합성 · GitHub Pages 공개 · 최종 제출 체크',
      reading: 'W3C SHACL §2.3.1, §2.4 · SW_W14_최종제출안내.pdf',
      notes: '한 학기 이론(2주차 가환도표 → 4주차 스키마 PED → 5주차 함자 법칙)이 오늘 SHACL sh:equals로 완벽히 수렴합니다! (3분)',
    }),
    contentSlide({
      id: 'w14_ped_shacl',
      step: '핵심 개념 1 · 경로 비교',
      heading: 'PED(Employee.manager.worksIn = Employee.worksIn)를 SHACL로',
      notes: 'sh:equals 오른쪽에는 경로 리스트를 쓸 수 없으므로 긴 쪽을 sh:path에 둡니다. 또한 경로 중간이 함수가 아니면 집합 비교 때문에 위반이 난다는 점을 짚어 줍니다! (8분)',
      elements: [
        ...codeBox(80, 196, 720, 390, 'ex:EmployeeShape a sh:NodeShape ;\n    sh:targetClass ex:Employee ;\n    sh:property [\n        sh:path ( ex:manager ex:worksIn ) ;\n        sh:equals ex:worksIn ;\n        sh:message "관리자의 부서가 직원의 부서와 다르다" ;\n    ] .', { label: 'SHACL Property Path + sh:equals', size: 23 }),
        ...table(830, 196, [120, 220, 160, 190], 78, [
          ['직원', '관리자→부서', '본인 부서', '결과'],
          ['김', '이→영업', '영업', '✅ 통과'],
          ['박', '이→영업', '인사', '❌ 위반(다름)'],
          ['최', '(관리자 없음)', '인사', '❌ 위반(빈값)'],
          ['정', '영업, 인사', '영업', '❌ 위반(집합)'],
        ], { size: 22 }),
        ...callout(616, 150, '🔍 함께 알아 둘 비교 제약: sh:disjoint (두 경로가 안 겹침 — 스승≠제자) · sh:lessThan / sh:lessThanOrEquals (지정연도 < 해제연도).\n※ 관리자가 없는 직원을 건너뛰려면 대상을 sh:targetSubjectsOf ex:manager 로 바꿉니다.', { tone: 'sky', size: 24 }),
      ],
    }),
    contentSlide({
      id: 'w14_publish',
      step: '핵심 개념 2 · SW_W14_최종제출안내.pdf',
      heading: '최종 제출 저장소 구조와 배점 (통합 25점 + 발표 10점)',
      notes: 'Git 명령은 쓰지 않고 GitHub 웹 UI에 끌어다 올린 뒤 Settings → Pages를 켜면 됩니다. 커밋 기록은 기여도 평가에 쓰지 않습니다. (8분)',
      elements: [
        ...codeBox(80, 196, 630, 420, '팀저장소/\n├── README.md        # 역할, AI 기록, 비영구 주소 안내\n├── ontology/\n│   └── 팀명_ext.ttl # 확장 모듈 (인스턴스 포함 가능)\n├── data/            # (선택) 인스턴스 분리 시에만\n├── shapes/\n│   ├── 팀명_shapes.ttl\n│   └── test/팀명_violations.ttl  # 의도적 위반\n├── report/          # 평가 리포트 + .rq 질의 + 캡처\n└── docs/            # GitHub Pages 발행용 페이지', { label: '최종 제출 폴더 구조', size: 21 }),
        ...table(740, 196, [440, 340], 78, [
          ['최종 평가 항목', '배점'],
          ['평가 리포트 · OntoClean 메타속성표', '2점'],
          ['평가 리포트 · OOPS! (수용/오탐 반박)', '4점'],
          ['평가 리포트 · SHACL (위반 시연·캡처)', '4점'],
          ['KG · 인스턴스·확장 모듈 활용', '4점'],
          ['KG · 위키데이터 QID + 연합 질의', '4점'],
          ['KG · Turtle 정합성 / Pages + README', '3점 / 4점'],
        ], { size: 22 }),
        ...callout(650, 130, '✅ 제출 전 5대 체크: ① Turtle 재파싱 통과 ② 접두어=개체 IRI 일치 ③ 검사한 개체 > 0개 ④ 연합 질의 결과 캡처 포함 ⑤ Pages가 로그인 없이 열림!', { tone: 'emerald', size: 23 }),
      ],
    }),
    activitySlide({
      id: 'w14_quiz',
      step: '개념 확인',
      heading: '⚡ 퀴즈: 최종 제출 전 체크포인트',
      activity: quiz(
        'w14_quiz',
        'SHACL의 sh:equals 검사에서 "관리자가 없는 직원 최씨"를 위반으로 처리하지 않고 건너뛰고 싶다면 대상을 어떻게 바꿔야 하나요?',
        ['sh:targetClass ex:Department', 'sh:targetSubjectsOf ex:manager', 'sh:minCount 0', 'owl:sameAs ex:Employee'],
        2,
        25,
      ),
      notes: '관리자 값이 있는 직원만 대상으로 잡는 sh:targetSubjectsOf 패턴을 확인합니다. (3분)',
    }),
    activitySlide({
      id: 'w14_scale',
      step: '최종 점검',
      heading: '📏 우리 팀 최종 발표·제출 준비도 점검',
      activity: {
        id: 'w14_scale',
        type: 'scale',
        prompt: '현재 우리 팀의 최종 제출(KG + SHACL + 위키데이터 연합 질의 + GitHub Pages) 준비 정도는?',
        min: 1,
        max: 5,
        minLabel: '1 · 아직 초기 단계',
        maxLabel: '5 · 제출 준비 완료',
      },
      notes: '점수가 낮은 팀을 확인해 수업 후반 오피스아워에서 바로 막힌 지점(IRI, SHACL, 연합 질의)을 해결해 줍니다. (4분)',
    }),
    summarySlide({
      id: 'w14_summary',
      week: 14,
      points: [
        '5주차의 경로 등식(PED)은 SHACL의 sh:path 리스트 + sh:equals로 자동 검사한다.',
        '최종 제출물은 Turtle(.ttl)로 통일하고 평가 리포트(10) + KG·연계·발행(15)을 함께 낸다.',
        'GitHub Pages는 웹 업로드로 공개하며, README에 역할·AI 사용 기록·비영구 주소 안내를 적는다.',
      ],
      nextWeek: '15주차 · 최종 발표 (10점) & 시연!\n역량질문(CQ) 충족을 실제 질의/추론으로 직접 시연하고, 평가로 바꾼 설계 결정을 공유합니다.',
      assignment: '팀 Google Drive 업로드 + GitHub Pages 공개 + 평가 리포트 최종 점검',
      notes: '한 학기 동안 이론부터 구축·평가·발행까지 완주한 학생들을 격려합니다! (3분)',
    }),
  ],
})
