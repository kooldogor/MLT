// 코드에 들어 있는 기본 샘플 수업 목록 (Firestore에 없는 수업)
import { DEFAULT_DEMO_ID, SEMANTIC_WEB_LESSON } from './semanticWeb.js'

export const BUILTIN_LESSONS = { [DEFAULT_DEMO_ID]: SEMANTIC_WEB_LESSON }
export const DEFAULT_LESSON_ID = DEFAULT_DEMO_ID
export const isBuiltinId = (id) => typeof id === 'string' && id.startsWith('builtin:')
