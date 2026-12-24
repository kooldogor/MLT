// 5~7주차: 카테고리와 함자, 기술논리·RDF·OWL, 열린 세계와 닫힌 세계(OWA/CWA)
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
  formula,
  poll,
  quiz,
  summarySlide,
  table,
} from './helpers.js'

// ── 5주차: 카테고리와 함자 ──
export const WEEK_05 = buildWeekLesson({
  id: 'categories-functors',
  week: 5,
  shortTitle: '카테고리와 함자: 인스턴스는 함자',
  phase: '이론 · Spivak 5장',
  slides: [
    coverSlide({
      id: 'w05_cover',
      week: 5,
      phase: '이론',
      mainTitle: '카테고리와 함자\n스키마 → Set',
      subtitle: '네 칸(대상·사상·합성·항등)을 하나로 묶는 이름표.\n"데이터 무결성 위반은 아예 함자가 아닌 것이다."',
      reading: 'Spivak, Category Theory for the Sciences, 5장 핵심 · 프로그래머를 위한 카테고리 이론 1장',
      notes: '4주차의 그래프·순서·DB 스키마가 모두 같은 4요소 표에 들어감을 보여주며 시작합니다. (2분)',
    }),
    contentSlide({
      id: 'w05_cat_def',
      step: '핵심 개념 1',
      heading: '세 예시의 공통 구조 = 카테고리 (5.1.1.1)',
      notes: '카테고리는 재료 4개(Ob, Hom, id, ∘)와 법칙 2개(단위법칙, 결합법칙)입니다. 코드 4줄 비유로 친숙하게 전달하세요. (8분)',
      elements: [
        ...table(80, 196, [240, 290, 310, 310, 290], 84, [
          ['예시', '대상 (Object)', '사상 (Morphism)', '합성 (Composition)', '항등 (Identity)'],
          ['그래프 Free(G)', '정점 (vertex)', '화살표 / 경로', '++ (끝점 일치 시)', '자명한 경로 [ ]ᵥ'],
          ['순서', '원소 (element)', 's ≲ s′ (유무만)', '추이성', '반사성'],
          ['DB 스키마', '테이블 (table)', '외래키 (FK)', '경로 + 합동 ≃', '기본키 (자기 지목)'],
          ['Set', '집합들 (sets)', '함수 (function)', 'g ∘ f (함수 합성)', '항등함수 id(a)=a'],
        ], { size: 22 }),
        ...callout(638, 130, '⚖️ 카테고리의 2법칙: ① 단위법칙 (f ∘ id = f = id ∘ f)   ② 결합법칙 ((h ∘ g) ∘ f = h ∘ (g ∘ f))  — 층위 주의: Set은 집합이 아니라 카테고리다!', { tone: 'sky' }),
      ],
    }),
    contentSlide({
      id: 'w05_functor',
      step: '핵심 개념 2',
      heading: '함자(Functor)와 주인공 정리: I : C → Set',
      notes: '함자는 구조를 깨지 않고 카테고리 사이를 옮기는 번역기입니다. KOS 크로스워크와 DB 인스턴스가 모두 함자입니다! (9분)',
      elements: [
        ...card(80, 196, 690, 390, '🔄 함자 F : C → C′ (구조 보존 번역기)', '재료: 대상 보내기 + 사상 보내기\n법칙:\n• F(idₓ) = id_F(x)  (항등 보존)\n• F(g ∘ f) = F(g) ∘ F(f)  (합성 보존)\n\n문헌정보학 예: KOS 크로스워크\n우리 분류표(공예품 ≤ 도자기) → 위키데이터\n(craft Q2207288 ≤ pottery Q11642)', { color: NAVY, size: 25 }),
        ...card(810, 196, 710, 390, '⭐ 주인공 정리: 인스턴스 = I : C → Set', '• 대상(테이블)마다 → 집합 하나(행 row들)\n• 사상(외래키)마다 → 함수 하나\n• PK = 대상 보내기, FK = 사상 보내기\n\n스키마(구문, 압축파일) vs 카테고리(의미, 압축 푼 전체)\n※ 정점 1개 + 루프 1개 스키마도 무한 카테고리로 풀림!', { color: ACCENT, size: 25 }),
        ...callout(616, 150, '🛡️ 무결성의 수학적 정체: 스키마에서 p ≃ q(PED)를 선언했다면, 인스턴스에서도 반드시 I(p) = I(q)여야 합니다. 하나라도 어긋나면 "나쁜 데이터"가 아니라 "아예 함자가 아님"입니다!', { tone: 'amber' }),
      ],
    }),
    contentSlide({
      id: 'w05_nat',
      step: '심화 개념 (맛보기)',
      heading: '자연변환(Natural Transformation)과 인스턴스 검산',
      notes: '옛 DB 인스턴스 I에서 새 DB 인스턴스 J로 옮길 때 외래키가 하나도 안 깨지는 대응이 자연변환 α: I → J입니다. (6분)',
      elements: [
        ...codeBox(80, 196, 700, 360, 'PED:  worksIn ∘ manager  ≃  worksIn\n\n인스턴스 검산 (원소 e1 단위):\n  I(worksIn)(I(manager)(e1))  =?  I(worksIn)(e1)\n\n• 같으면 → "e1의 매니저 부서 = e1의 부서" (함자 O)\n• 다르면 → 함자 아님, 자격 미달!\n\n※ 14주차 SHACL sh:equals로 자동 검사합니다.', { label: '인스턴스 함자 법칙 검산', size: 23 }),
        ...card(810, 196, 710, 360, '🌉 자연변환 α : I → J (C–Set)', '같은 스키마 C를 채운 두 인스턴스 I, J 사이의\n"구조를 지키는 대응".\n\n• 실무 의미: 데이터 이식 · 정제 · 뷰(View)\n• 사각형이 가환 = 행을 옮겨도 참조가 안 깨짐\n\n대상 → 사상 → 함자 → 자연변환\n(계속 한 층씩 올라가는 카테고리론의 사고)', { color: NAVY, size: 26 }),
        ...callout(590, 170, '💡 5주차 과제 연결 ("인스턴스는 함자"): 위키데이터에서 영화·감독 데이터를 수집해 표를 채울 때, 없는 값은 "없음"으로 기록해 두세요. 7주차 OWA/CWA에서 그 의미를 해부합니다!'),
      ],
    }),
    activitySlide({
      id: 'w05_quiz',
      step: '개념 확인',
      heading: '⚡ 퀴즈: 함자 법칙과 무결성',
      activity: quiz(
        'w05_quiz',
        '스키마 C에 "Emp.manager.worksIn ≃ Emp.worksIn"이라는 경로 동치(PED)가 선언되어 있는데, 어떤 직원의 매니저 부서와 본인 부서가 다르다면 수학적으로 어떻게 판정하나요?',
        ['유효한 함자이지만 단사 함수가 아니다', '경로 동치를 보존하지 못하므로 함자(functor)가 아니다', '항등사상(id)이 누락된 것이다', '쌍대곱(coproduct) 조건을 어긴 것이다'],
        2,
        25,
      ),
      notes: '2주차 가환도표 → 4주차 PED → 5주차 함자 법칙 → 14주차 SHACL sh:equals로 이어지는 한 학기 관통 라인을 강조합니다. (3분)',
    }),
    activitySlide({
      id: 'w05_short',
      step: '실습 점검',
      heading: '✍️ 내 도메인의 함자 법칙 1줄 쓰기',
      activity: {
        id: 'w05_short',
        type: 'short',
        prompt: '본인 관심 도메인(또는 영화 스키마)에서 PED 하나를 고르고, 원소 하나를 대입해 검산하는 문장을 적어 보세요.',
        placeholder: '예) I(소속기관)(I(담당큐레이터)(작품1)) = I(소장기관)(작품1) 인가?',
      },
      notes: '학생들이 제출한 문장 중 2~3개를 띄워 경로 등식이 "대상 간"이 아니라 "경로 간" 등식임을 점검합니다. (6분)',
    }),
    summarySlide({
      id: 'w05_summary',
      week: 5,
      points: [
        '카테고리는 대상·사상·항등·합성(단위법칙·결합법칙)으로 이루어진 구조다.',
        '함자는 구조를 보존하는 번역기이며, 인스턴스(데이터)는 I : C → Set 함자다.',
        'PED 위반 데이터는 함자 법칙을 어긴 것이며, 이는 무결성의 수학적 정체다.',
      ],
      nextWeek: '6주차 · 표기의 세계: 기술논리(DL), RDF, RDFS, OWL\n지금까지 배운 우리말 개념들이 시멘틱웹 표준 기호로 번역됩니다.',
      assignment: 'W05 과제("인스턴스는 함자") 제출 · W3C RDF 1.1 Primer & OWL 2 Primer 읽기',
      notes: '마무리 및 과제 제출 기한 안내 (2분)',
    }),
  ],
})

// ── 6주차: 표기의 세계 — 기술논리 계보와 RDF · OWL ──
export const WEEK_06 = buildWeekLesson({
  id: 'dl-rdf-owl',
  week: 6,
  shortTitle: '기술논리(DL) · RDF · RDFS · OWL',
  phase: '이론 · 표기의 세계',
  slides: [
    coverSlide({
      id: 'w06_cover',
      week: 6,
      phase: '이론',
      mainTitle: '표기의 세계:\nDL · RDF · OWL',
      subtitle: '새 개념이 아니라 새 철자법이다.\n카테고리론의 2층 구조(스키마·인스턴스)가 TBox·ABox와 만나는 시간',
      reading: 'KL-ONE 훑어보기 · DL Handbook 서론 · W3C RDF 1.1 Primer · W3C OWL 2 Primer',
      notes: '첫 슬라이드 다음의 용어 대응표 덕분에 기호에 대한 두려움을 확 낮출 수 있습니다. (2분)',
    }),
    contentSlide({
      id: 'w06_mapping',
      step: '용어 번역표',
      heading: '카테고리론(우리말) ↔ 시멘틱웹 표기 대응',
      notes: 'Brachman(1979)의 의미망 층위 혼란 진단과 KL-ONE(1985) 계보가 DL과 OWL로 이어졌음을 함께 짚어 줍니다. (7분)',
      elements: [
        ...table(80, 196, [440, 480, 520], 84, [
          ['카테고리론 (1–5주차)', '시멘틱웹 / DL 표기', '예시'],
          ['대상 (object)', '클래스 (class) / 개념 C', ':Director, :Film'],
          ['사상 (morphism)', '속성 (property) / 역할 R', ':hasDirector, :releaseYear'],
          ['인스턴스의 행 (row)', '개체 (individual) / 자원', ':Parasite, :BongJoonHo'],
          ['사실 하나 (x, a, y)', '트리플 (triple: s, p, o)', '(:Parasite, :hasDirector, :BongJoonHo)'],
          ['스키마 / 인스턴스', 'TBox (온톨로지) / ABox (데이터)', '감독 ⊑ 영화인 / 봉준호 : 감독'],
        ], { size: 23 }),
        ...callout(638, 130, '📜 계보: 1970s 의미망(IS-A 혼란) → 1985 KL-ONE(인식론적 원초 요소·분류기) → 1990s DL 가족(추론 가능 조각) → 2004/09 OWL / OWL 2', { tone: 'sky' }),
      ],
    }),
    contentSlide({
      id: 'w06_dl',
      step: '핵심 개념 1 · 기술논리(DL)',
      heading: 'DL 표기 다섯 개면 충분하다',
      notes: '표현력과 추론 가능성의 거래(tradeoff)가 핵심입니다. OWL 2 프로파일(EL/QL/RL)도 같은 거래의 산물입니다. (7분)',
      elements: [
        ...table(80, 196, [180, 320, 940], 86, [
          ['기호', '이름', '뜻과 예시'],
          ['⊑', '포섭 (subsumption)', '감독 ⊑ 영화인 — "모든 감독은 영화인이다"'],
          ['⊓', '교집합 (and)', '영화 ⊓ 한국작품 — "영화이면서 한국작품"'],
          ['∃R.C', '존재 제약 (some)', '∃hasDirector.한국인 — "한국인 감독이 있는 것들"'],
          ['∀R.C', '전칭 제약 (only)', '∀hasDirector.사람 — "감독이 있다면 전부 사람"'],
          ['≡', '정의 (equivalence)', '한국영화 ≡ 영화 ⊓ ∃hasDirector.한국인 (필요충분)'],
        ], { size: 25 }),
        ...callout(648, 125, '⚖️ DL의 핵심 거래: 표현력이 높을수록 추론은 느려지거나 불가능해집니다. DL은 1차논리에서 "추론이 보장되는(decidable) 조각"만 잘라낸 언어입니다.', { tone: 'amber' }),
      ],
    }),
    contentSlide({
      id: 'w06_rdf_owl',
      step: '핵심 개념 2 · Turtle · RDFS · OWL',
      heading: 'Turtle 손글씨와 RDFS · OWL 핵심 어휘',
      notes: 'rdfs:domain / range는 "위반 검사"가 아니라 "타입 추론"을 일으킨다는 함정을 꼭 강조하세요! (9분)',
      elements: [
        ...codeBox(80, 196, 680, 420, '@prefix : <http://ex.org/film/> .\n\n:Parasite a :Film ;\n    :hasDirector :BongJoonHo ;\n    :releaseYear "2019" .\n\n:BongJoonHo a :Director .\n\n# "a" = rdf:type\n# ";" = 같은 주어 계속\n# "." = 문장 끝', { label: 'Turtle 문법 (한 줄 = 트리플 하나)', size: 23 }),
        ...card(790, 196, 730, 420, '🧱 RDFS (최소 TBox) + OWL (DL 표현력)', 'RDFS 핵심 4개:\n• rdfs:Class · rdf:type (소속, 점선)\n• rdfs:subClassOf (포섭 ⊑, 실선)\n• rdfs:domain / rdfs:range (⚠️ 검사 아닌 추론!)\n\nOWL 핵심 어휘:\n• owl:equivalentClass (≡) · owl:disjointWith\n• owl:someValuesFrom (∃) · owl:inverseOf\n• owl:TransitiveProperty\n• owl:FunctionalProperty (함수의 귀환!)', { color: NAVY, size: 25 }),
        ...callout(646, 125, '💡 owl:FunctionalProperty = "개체마다 값이 최대 하나". 2주차부터 쓰던 olog의 함수 조건이 OWL 표기로 돌아왔습니다.'),
      ],
    }),
    activitySlide({
      id: 'w06_quiz',
      step: '개념 확인',
      heading: '⚡ 퀴즈: TBox vs ABox, 그리고 DL 기호',
      activity: quiz(
        'w06_quiz',
        'DL 문법에서 "한국인 감독이 최소 한 명 있는 영화"라는 정의된 개념(필요충분)을 나타낼 때 올바른 표현은?',
        ['한국영화 ⊑ 영화 ⊓ ∀hasDirector.한국인', '한국영화 ≡ 영화 ⊓ ∃hasDirector.한국인', '한국영화 : 영화 ⊓ ∃hasDirector.한국인', '한국영화 owl:disjointWith 한국인'],
        2,
        25,
      ),
      notes: '≡(필요충분 정의)와 ∃(존재 제약)의 결합이 자동 분류(추론)의 핵심 패턴임을 확인합니다. (3분)',
    }),
    activitySlide({
      id: 'w06_form',
      step: '실습 연습',
      heading: '🧾 문장을 Turtle 트리플로 번역해 보기',
      activity: {
        id: 'w06_form',
        type: 'form',
        prompt: '한국 영화나 문화유산 예시 1건을 골라 Turtle 트리플 2~3줄로 작성해 보세요.',
        fields: [
          { key: 'prefix', label: '접두어(@prefix) 또는 대상 개체', placeholder: '예) @prefix ex: <http://ex.org/heritage/> . ex:Sungnyemun' },
          { key: 'triples', label: 'Turtle 문장 (a, ;, . 활용)', placeholder: '예) ex:Sungnyemun a ex:NationalTreasure ; ex:locatedIn ex:Seoul .' },
        ],
      },
      notes: '학생들이 제출한 Turtle의 세미콜론·마침표·IRI·리터럴 따옴표 규칙을 실시간으로 첨삭합니다. (7분)',
    }),
    summarySlide({
      id: 'w06_summary',
      week: 6,
      points: [
        'DL의 TBox/ABox는 카테고리론의 스키마(클래스·공리)/인스턴스(개체·사실)와 대응한다.',
        'RDF는 트리플(s, p, o)의 집합(그래프)이며 Turtle은 이를 읽기 쉽게 적은 표기법이다.',
        'RDFS는 계층(subClassOf)을, OWL은 DL 표현력(≡, ∃, ∀, FunctionalProperty)을 더한다.',
      ],
      nextWeek: '7주차 · 열린 세계와 닫힌 세계 (OWA / CWA) + 이론 종합시험(20%)!\n"없음"이 거짓인지 미지인지, OWL의 추론이 어떻게 달라지는지 다룹니다.',
      assignment: '2~6주차 총복습 (함수 여부, 가환 여부, TBox/ABox, DL 기호·Turtle 판정 연습)',
      notes: '7주차 이론 종합시험 범위와 유형(판정형)을 명확히 안내합니다. (2분)',
    }),
  ],
})

// ── 7주차: 열린 세계와 닫힌 세계 (OWA / CWA) ──
export const WEEK_07 = buildWeekLesson({
  id: 'owa-cwa',
  week: 7,
  shortTitle: '열린 세계(OWA)와 닫힌 세계(CWA)',
  phase: '이론 · 종합시험 주간',
  slides: [
    coverSlide({
      id: 'w07_cover',
      week: 7,
      phase: '이론',
      mainTitle: '열린 세계(OWA)와\n닫힌 세계(CWA)',
      subtitle: '같은 데이터, 같은 질의 — "없음"은 거짓인가, 미지인가?\n이번 주: 핵심 강의 + 이론 종합시험(20%)',
      reading: '5주차 과제 안내 복습 · W3C OWL 2 Primer (OWA / UNA 절)',
      notes: '이론 구간(1~7주)의 마지막 개념이자 13주차 SHACL로 이어지는 핵심 다리입니다. (2분)',
    }),
    activitySlide({
      id: 'w07_open',
      step: '출발 질문',
      heading: '📊 기생충의 배급사는 없는가?',
      activity: poll(
        'w07_open',
        '그래프에 (:Parasite, :hasDirector, :BongJoonHo)만 있고 배급사 트리플이 없다면, "기생충의 배급사는 없는가?"의 답은?',
        ['예, 배급사가 없다 (거짓/부재 확정)', '판정 불가 — 아직 기록되지 않았을 뿐 (미지)', '질의 오류다'],
      ),
      notes: 'DB(CWA) 직관과 시멘틱웹(OWA) 직관이 정확히 갈리는 지점을 투표로 확인합니다. (4분)',
    }),
    contentSlide({
      id: 'w07_compare',
      step: '핵심 개념 1',
      heading: '닫힌 세계 가정(CWA) vs 열린 세계 가정(OWA)',
      notes: '전제 하나의 차이가 시스템 전체 성격을 결정합니다. 웹·위키데이터 같은 분산 불완전 데이터에는 OWA가 필수적입니다. (7분)',
      elements: [
        ...table(80, 196, [300, 560, 580], 98, [
          ['구분', '닫힌 세계 가정 (CWA)', '열린 세계 가정 (OWA)'],
          ['전제', '기록 = 세계 전체', '기록 = 세계의 일부'],
          ['부재의 해석', '부재 = 거짓 (없음)', '부재 = 미지 (모름)'],
          ['대표 체계', '관계형 DB (SQL), Prolog, SHACL', 'RDF, OWL, 기술논리 (DL)'],
          ['적합 상황', '학적부, 재고, 좌석 예약 (완결 내부 데이터)', '웹, 위키데이터, 연계 데이터 (분산·불완전)'],
          ['질의 결과', '예 / 아니오', '예 / 아니오 / 미지'],
        ], { size: 24 }),
        ...callout(696, 100, '💡 5주차 과제에서 위키데이터에 없는 값을 "없음"으로 적은 것은 OWA적으로 "미지(미기록)"입니다.'),
      ],
    }),
    contentSlide({
      id: 'w07_consequences',
      step: '핵심 개념 2',
      heading: 'OWA의 두 가지 놀라운 귀결',
      notes: '① ∃는 결론 가능하지만 ∀는 결론 불가 ② UNA(고유 이름 가정) 부재로 인해 FunctionalProperty 위반이 오류가 아니라 sameAs 추론이 됩니다! (8분)',
      elements: [
        ...card(80, 196, 700, 410, '귀결 1 · ∃는 결론 가능, ∀는 불가', '데이터:\n:Parasite :hasDirector :BongJoonHo .\n:BongJoonHo a :KoreanPerson .\n\n• ∃hasDirector.KoreanPerson → ✅ 결론 가능!\n  (증거 하나로 충분)\n• ∀hasDirector.KoreanPerson → ❓ 판정 불가!\n  (미기록 감독이 더 있을 수 있음)', { color: NAVY, size: 25 }),
        ...card(810, 196, 710, 410, '귀결 2 · UNA 부재 (이름 다름 ≠ 개체 다름)', ':bornIn a owl:FunctionalProperty .\n:BongJoonHo :bornIn :Daegu .\n:BongJoonHo :bornIn :DaeguCity .\n\n• CWA 직관: 제약 위반, 오류!\n• OWA 추론기: 오류 아님! 새 사실 도출:\n  :Daegu owl:sameAs :DaeguCity\n  (모순 내려면 owl:differentFrom 선언 필요)', { color: ACCENT, size: 25 }),
        ...callout(636, 140, '🛠️ 실무 대응 ("필요한 곳만 닫기"): 모델링(OWL)은 열어두고 → 검증(SHACL)에서 닫힌 세계로 점검 → 질의(SPARQL FILTER NOT EXISTS)에서 현재 그래프 기준으로 닫는다!', { tone: 'sky' }),
      ],
    }),
    activitySlide({
      id: 'w07_quiz',
      step: '개념 확인',
      heading: '⚡ 퀴즈: OWA와 UNA 부재 추론',
      activity: quiz(
        'w07_quiz',
        'OWL에서 :hasCapital이 FunctionalProperty인데 (:Korea, :hasCapital, :Seoul)과 (:Korea, :hasCapital, :Hanseong)이 함께 들어 있다면 추론기는 어떻게 처리하나요?',
        ['데이터 입력 오류(모순)로 거부한다', '먼저 입력된 :Seoul만 남기고 :Hanseong을 삭제한다', ':Seoul owl:sameAs :Hanseong 으로 추론한다', ':hasCapital을 TransitiveProperty로 바꾼다'],
        3,
        25,
      ),
      notes: '이 문제가 바로 7주차 이론 종합시험의 대표 판정형 유형입니다! (3분)',
    }),
    summarySlide({
      id: 'w07_summary',
      week: 7,
      points: [
        'CWA는 부재=거짓, OWA는 부재=미지다.',
        'OWA에서는 ∀(전부) 결론이 불가능하고, UNA 부재로 FunctionalProperty가 sameAs를 추론한다.',
        '실무에서는 모델(OWL)을 열어두고 검증(SHACL)·질의(SPARQL)에서 의식적으로 닫는다.',
      ],
      nextWeek: '8주차 · 기말 프로젝트 착수!\n공개 온톨로지(ArCo·Polifonia·Odeuropa·CODO·FATO)에서 출발해 한국 데이터로 확장합니다.',
      assignment: '이론 종합시험 (2~6주차: 함수 여부, 가환 여부, TBox/ABox, DL·OWL 추론 결과 판정)',
      notes: '이론 구간을 멋지게 마쳤음을 격려하고, 다음 주 팀 구성을 위해 토픽 5개를 미리 훑어 오게 안내합니다. (2분)',
    }),
  ],
})
