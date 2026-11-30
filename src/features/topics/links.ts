import type { TopicScope } from '@/features/study/store'
import { isThemeId } from './themes'

/** Đường dẫn phiên học theo chủ đề; `extra`: học thêm ngoài số từ mới tối đa hôm nay. */
export function topicSessionHref(scope: TopicScope, extra = false): string {
  const p = new URLSearchParams({ 'theme': scope.theme, 'lang': scope.language })
  if (scope.level) p.set('level', scope.level)
  if (extra) p.set('extra', '1')
  return `/learn/session?${p}`
}

export function topicDetailHref(scope: TopicScope): string {
  const p = new URLSearchParams({ 'lang': scope.language })
  if (scope.level) p.set('level', scope.level)
  return `/learn/topics/${scope.theme}?${p}`
}

/** Đọc phạm vi chủ đề từ tham số URL của phiên học; sai/thiếu thì không phải phiên chủ đề. */
export function parseTopicScope(params: URLSearchParams): TopicScope | undefined {
  const theme = params.get('theme')
  const language = params.get('lang')
  if (!isThemeId(theme) || (language !== 'en' && language !== 'zh')) return undefined
  return { theme, language, level: params.get('level') || undefined }
}
