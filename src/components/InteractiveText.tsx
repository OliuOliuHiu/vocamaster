import { Link } from 'react-router'
import type { Language, SentenceKeyword } from '@/db/types'
import { useSettings } from '@/lib/settings'
import { useLookup } from '@/features/lookup/LookupProvider'
import { ChineseChars, useCharReadings, type CharReading } from './ChineseText'
import { cx } from './ui'

interface Token {
  text: string
  start: number
  end: number
  word: boolean
}

function tokenize(text: string, language: Language): Token[] {
  const out: Token[] = []
  if (language === 'zh') {
    for (const s of new Intl.Segmenter('zh', { granularity: 'word' }).segment(text))
      out.push({ text: s.segment, start: s.index, end: s.index + s.segment.length, word: !!s.isWordLike })
    return out
  }
  for (const m of text.matchAll(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*|[^\p{L}\p{N}]+/gu))
    out.push({ text: m[0], start: m.index!, end: m.index! + m[0].length, word: /[\p{L}\p{N}]/u.test(m[0]) })
  return out
}

/**
 * Câu hiển thị đầy đủ: tô từ khóa, tiếng Trung có pinyin trên chữ + màu thanh,
 * chạm vào bất kỳ từ nào để tra nghĩa nhanh (khi có LookupProvider).
 */
export function InteractiveText({
  text,
  language,
  keywords = [],
  className,
  tappable = true,
}: {
  text: string
  language: Language
  keywords?: SentenceKeyword[]
  className?: string
  tappable?: boolean
}) {
  const settings = useSettings()
  const lookup = useLookup()
  const readings = useCharReadings(language === 'zh' ? text : '')
  const canTap = tappable && !!lookup
  // pinyin-pro trả từng phần tử theo ký tự (kể cả dấu câu) → ánh xạ theo vị trí
  const charAt = (from: number, to: number): CharReading[] | null => {
    if (!readings) return null
    const chars = [...text]
    let idx = 0
    const out: CharReading[] = []
    for (let i = 0, pos = 0; i < chars.length; i++) {
      if (pos >= from && pos < to) out.push(readings[idx] ?? { ch: chars[i], py: '', tone: 0, zh: false })
      pos += chars[i].length
      idx++
    }
    return out
  }

  return (
    <span className={cx(language === 'zh' && 'font-zh', className)} lang={language === 'zh' ? 'zh-CN' : 'en'}>
      {tokenize(text, language).map((t, i) => {
        const kw = keywords.find((k) => t.start < k.end && t.end > k.start)
        const zhChars = language === 'zh' ? charAt(t.start, t.end) : null
        const content = zhChars ? <ChineseChars readings={zhChars} ruby={settings.showPinyin} colors={settings.toneColors} /> : t.text
        const style = cx(
          kw && (kw.wordId ? 'rounded bg-indigo-100/70 font-semibold dark:bg-indigo-500/20' : 'rounded bg-amber-100 font-semibold dark:bg-amber-500/20'),
          kw && !zhChars && (kw.wordId ? 'text-indigo-700 dark:text-indigo-300' : 'text-amber-900 dark:text-amber-200'),
        )
        if (!t.word) return <span key={i} className="whitespace-pre-wrap">{content}</span>
        if (kw?.wordId && !canTap)
          return (
            <Link key={i} to={`/kho/tu/${encodeURIComponent(kw.wordId)}`} className={cx(style, 'hover:underline')}>
              {content}
            </Link>
          )
        if (!canTap) return <span key={i} className={style}>{content}</span>
        return (
          <button
            key={i}
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              lookup!(kw?.text ?? t.text, language)
            }}
            className={cx(style, 'cursor-pointer rounded px-px transition hover:bg-slate-200/70 dark:hover:bg-slate-700/70')}
          >
            {content}
          </button>
        )
      })}
    </span>
  )
}
