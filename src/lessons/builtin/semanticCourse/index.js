// 「시멘틱웹시스템구축론연구 · 2026-2」 한 학기(1~14주차) 기본 내장 수업 모음
import { WEEK_01, WEEK_02, WEEK_03, WEEK_04 } from './weeks01_04.js'
import { WEEK_05, WEEK_06, WEEK_07 } from './weeks05_07.js'
import { WEEK_08, WEEK_09, WEEK_10 } from './weeks08_10.js'
import { WEEK_11, WEEK_12, WEEK_13, WEEK_14 } from './weeks11_14.js'

export const SEMANTIC_COURSE_LESSONS = [
  WEEK_01,
  WEEK_02,
  WEEK_03,
  WEEK_04,
  WEEK_05,
  WEEK_06,
  WEEK_07,
  WEEK_08,
  WEEK_09,
  WEEK_10,
  WEEK_11,
  WEEK_12,
  WEEK_13,
  WEEK_14,
]

export const SEMANTIC_COURSE_MAP = Object.fromEntries(
  SEMANTIC_COURSE_LESSONS.map((lesson) => [lesson.id, lesson]),
)
