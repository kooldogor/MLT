// 「시멘틱웹시스템구축론연구」 14주차 공통 슬라이드 빌더 도우미
// 좌표는 LIS(SEM) 1600×900 무대 기준 (slideKit.js 래핑)
import { newElement } from '../../model.js'
import {
  ACCENT,
  BG,
  COLD,
  HOT,
  INK,
  MUTED,
  NAVY,
  activityBlock,
  box,
  card,
  fitText,
  footer,
  formula,
  kicker,
  poll,
  quiz,
  slide,
  table,
  text,
  title,
} from '../../slideKit.js'

export { ACCENT, BG, COLD, HOT, INK, MUTED, NAVY, activityBlock, box, card, fitText, footer, formula, kicker, poll, quiz, slide, table, text, title }

export const SUBJECT = '시멘틱웹시스템구축론연구'
export const GRADE = '대학원 · 문헌정보학'

// 하단 강조 콜아웃 박스 (기본 에메랄드 톤, tone='amber' | 'sky' 지원)
export function callout(y, h, content, { tone = 'emerald', size = 28 } = {}) {
  const palette = {
    emerald: { fill: '#ecfdf5', stroke: '#10b981', color: NAVY },
    sky: { fill: '#f0f9ff', stroke: '#0284c7', color: '#0c4a6e' },
    amber: { fill: '#fffbeb', stroke: '#d97706', color: '#78350f' },
    slate: { fill: '#f1f5f9', stroke: '#94a3b8', color: INK },
  }[tone] || { fill: '#ecfdf5', stroke: '#10b981', color: NAVY }
  return [
    box(80, y, 1440, h, palette.fill, palette.stroke),
    fitText(112, y + 18, 1376, h - 36, content, {
      fontSize: size,
      fontWeight: 600,
      color: palette.color,
      lineHeight: 1.42,
      valign: 'middle',
    }),
  ]
}

// 코드·Turtle·DL·SPARQL·SHACL 블록 (어두운 슬레이트 배경)
export function codeBox(x, y, w, h, code, { label = '', size = 24 } = {}) {
  const els = [
    box(x, y, w, h, '#0f172a', '#334155'),
  ]
  const topPad = label ? 52 : 24
  if (label) {
    els.push(
      text(x + 28, y + 16, w - 56, 30, label, {
        fontSize: 20,
        fontWeight: 700,
        color: '#34d399',
      }),
    )
  }
  els.push(
    fitText(x + 28, y + topPad, w - 56, h - topPad - 20, code, {
      fontSize: size,
      fontWeight: 500,
      color: '#e2e8f0',
      lineHeight: 1.45,
      fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
    }),
  )
  return els
}

// 주차별 표지 슬라이드 (QR + 참여 코드 포함)
export function coverSlide({ id, week, phase, mainTitle, subtitle, reading, notes }) {
  return slide({
    id,
    kind: 'cover',
    title: `${week}주차: ${mainTitle.replace(/\n/g, ' ')}`,
    notes,
    elements: [
      box(0, 0, 1600, 900, '#ecfdf5'),
      text(90, 86, 940, 44, `${SUBJECT} · ${week}주차 (${phase})`, {
        fontSize: 27,
        fontWeight: 700,
        color: ACCENT,
      }),
      fitText(90, 152, 980, 230, mainTitle, {
        fontSize: 72,
        fontWeight: 900,
        color: NAVY,
        lineHeight: 1.15,
      }),
      fitText(90, 410, 960, 130, subtitle, {
        fontSize: 31,
        color: INK,
        lineHeight: 1.48,
      }),
      ...(reading
        ? [
            box(90, 580, 940, 110, '#ffffff', '#a7f3d0'),
            fitText(118, 598, 884, 74, `📚 리딩 · ${reading}`, {
              fontSize: 24,
              fontWeight: 600,
              color: MUTED,
              lineHeight: 1.38,
              valign: 'middle',
            }),
          ]
        : []),
      newElement('qr', { x: 1120, y: 170, w: 380, h: 520, content: {} }),
      text(90, 774, 960, 44, '강좌: {classLabel}   ·   참여 코드 {code}', {
        fontSize: 28,
        fontWeight: 700,
        color: NAVY,
      }),
    ],
  })
}

// 일반 개념 설명 슬라이드
export function contentSlide({ id, step, heading, notes, elements }) {
  return slide({
    id,
    kind: 'content',
    title: heading,
    notes,
    elements: [
      kicker(step),
      title(heading),
      ...elements,
      footer(),
    ],
  })
}

// 실시간 활동 슬라이드 (퀴즈일 경우 quiz: true 자동 판별)
export function activitySlide({ id, step, heading, activity, notes, extra = [] }) {
  const isQuiz = activity?.type === 'quiz'
  return slide({
    id,
    kind: 'activity',
    title: heading,
    notes,
    activity,
    elements: [
      kicker(step),
      title(heading),
      ...activityBlock(196, { quiz: isQuiz }),
      ...extra,
      footer(),
    ],
  })
}

// 3열 팀 보드 슬라이드 (groupBoard: true)
export function boardSlide({ id, step, heading, cols, prompt, notes }) {
  const [c1, c2, c3] = cols
  return slide({
    id,
    kind: 'content',
    title: heading,
    groupBoard: true,
    notes,
    elements: [
      kicker(step),
      title(heading),
      box(80, 180, 460, 68, NAVY),
      fitText(80, 180, 460, 68, c1, { fontSize: 28, fontWeight: 800, color: '#ffffff', align: 'center', valign: 'middle' }),
      box(80, 256, 460, 514, '#ffffff', '#cbd5e1'),
      box(570, 180, 460, 68, ACCENT),
      fitText(570, 180, 460, 68, c2, { fontSize: 28, fontWeight: 800, color: '#ffffff', align: 'center', valign: 'middle' }),
      box(570, 256, 460, 514, '#ffffff', '#cbd5e1'),
      box(1060, 180, 460, 68, NAVY),
      fitText(1060, 180, 460, 68, c3, { fontSize: 28, fontWeight: 800, color: '#ffffff', align: 'center', valign: 'middle' }),
      box(1060, 256, 460, 514, '#ffffff', '#cbd5e1'),
      fitText(80, 792, 1440, 44, prompt, { fontSize: 22, color: MUTED }),
      footer(),
    ],
  })
}

// 주차 정리 + 다음 주 예고 슬라이드
export function summarySlide({ id, week, points, nextWeek, assignment, notes }) {
  const left = points.map((p, i) => `${i + 1}. ${p}`).join('\n\n')
  return contentSlide({
    id,
    step: `${week}주차 정리`,
    heading: '오늘의 핵심 정리 & 다음 주 예고',
    notes,
    elements: [
      ...card(80, 200, 820, 560, '✅ 오늘 꼭 가져갈 것', left, { fill: '#ffffff', color: NAVY, size: 28 }),
      ...card(930, 200, 590, 270, '➡️ 다음 주 예고', nextWeek, { fill: '#ecfdf5', color: ACCENT, size: 26 }),
      ...card(930, 494, 590, 266, '📝 과제 / 준비물', assignment, { fill: '#fffbeb', color: '#b45309', size: 26 }),
    ],
  })
}

// 1개 주차 수업 메타데이터 조립
export function buildWeekLesson({ id, week, shortTitle, phase, slides }) {
  const w = String(week).padStart(2, '0')
  return {
    id: `builtin:sw-w${w}-${id}`,
    builtin: true,
    week,
    title: `[${w}주차] ${shortTitle}`,
    subject: SUBJECT,
    grade: GRADE,
    unit: `${week}주차 · ${phase}`,
    slides,
  }
}
