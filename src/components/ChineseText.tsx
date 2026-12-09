import { useEffect, useState } from 'react'
import { splitTone } from '@/lib/chinese'
import { useSettings } from '@/lib/settings'
import { viReading } from '@/lib/viReading'
import type { RadicalBreakdown } from '@/lib/data-schema'
import { cx } from './ui'

/**
 * Phiên âm kiểu Việt cạnh pinyin (bật/tắt trong Cài đặt → Tiếng Trung).
 * Không có sẵn pinyin (vd. cụm từ hay dùng) thì đưa `text` chữ Hán, pinyin tính bằng pinyin-pro.
 */
export function ViReading({ pinyin, text, className }: { pinyin?: string; text?: string; className?: string }) {
  const settings = useSettings()
  const readings = useCharReadings(!pinyin && text ? text : '')
  const py = pinyin || readings?.map((r) => r.py).join(' ')
  if (!settings.showViReading || !py?.trim()) return null
  return (
    <span className={cx('text-ink-500 italic', className)} title="Đọc gần đúng kiểu Việt">
      {viReading(py)}
    </span>
  )
}

/** Màu thanh điệu: 1 đỏ, 2 cam, 3 xanh lá, 4 xanh dương, nhẹ xám. */
export const TONE_CLASS: Record<number, string> = {
  1: 'text-red-600 dark:text-red-400',
  2: 'text-orange-500 dark:text-orange-400',
  3: 'text-green-600 dark:text-green-400',
  4: 'text-blue-600 dark:text-blue-400',
  5: 'text-ink-500 dark:text-ink-400',
}

export interface CharReading {
  ch: string
  py: string
  tone: number
  zh: boolean
}

type PinyinFn = (text: string) => CharReading[]
let pinyinFn: PinyinFn | undefined
let loading: Promise<PinyinFn> | undefined

function loadPinyin(): Promise<PinyinFn> {
  loading ??= import('pinyin-pro').then(({ pinyin }) => {
    pinyinFn = (text) =>
      pinyin(text, { type: 'all' }).map((x) => ({ ch: x.origin, py: x.pinyin, tone: x.isZh ? splitTone(x.pinyin).tone : 0, zh: x.isZh }))
    return pinyinFn
  })
  return loading
}

/** Pinyin theo từng chữ (theo ngữ cảnh câu). null khi chưa tải xong pinyin-pro. */
export function useCharReadings(text: string): CharReading[] | null {
  const [fn, setFn] = useState<PinyinFn | undefined>(() => pinyinFn)
  useEffect(() => {
    if (!fn) loadPinyin().then((f) => setFn(() => f))
  }, [fn])
  return fn ? fn(text) : null
}

/** Một đoạn chữ Hán: pinyin trên chữ (<ruby>) và màu thanh điệu theo cài đặt. */
export function ChineseChars({ readings, ruby, colors }: { readings: CharReading[]; ruby: boolean; colors: boolean }) {
  return (
    <>
      {readings.map((r, i) =>
        r.zh ? (
          ruby ? (
            <ruby key={i} className={cx(colors && TONE_CLASS[r.tone])}>
              {r.ch}
              <rt className="text-[0.45em] font-normal tracking-normal opacity-90">{r.py}</rt>
            </ruby>
          ) : (
            <span key={i} className={cx(colors && TONE_CLASS[r.tone])}>
              {r.ch}
            </span>
          )
        ) : (
          <span key={i}>{r.ch}</span>
        ),
      )}
    </>
  )
}

/** Văn bản tiếng Trung tự áp dụng cài đặt hiển thị (pinyin trên chữ, màu thanh). */
export function ChineseText({ text, className, ruby, colors }: { text: string; className?: string; ruby?: boolean; colors?: boolean }) {
  const settings = useSettings()
  const readings = useCharReadings(text)
  if (!readings) return <span className={cx('font-zh', className)}>{text}</span>
  return (
    <span className={cx('font-zh', className)} lang="zh-CN">
      <ChineseChars readings={readings} ruby={ruby ?? settings.showPinyin} colors={colors ?? settings.toneColors} />
    </span>
  )
}

/** Hán Việt từng âm, có tooltip nghĩa của từng chữ. */
export function HanVietLine({ word, hanViet, radicals, className }: { word: string; hanViet?: string; radicals?: RadicalBreakdown[]; className?: string }) {
  const settings = useSettings()
  if (!settings.showHanViet || !hanViet) return null
  const syllables = hanViet.trim().split(/\s+/)
  const chars = [...word].filter((c) => /\p{Script=Han}/u.test(c))
  return (
    <p className={cx('flex flex-wrap justify-center gap-x-2 font-medium tracking-wide text-amber-700 uppercase dark:text-amber-400', className)} aria-label={`Hán Việt: ${hanViet}`}>
      {syllables.map((s, i) => {
        const r = radicals?.find((x) => x.char === chars[i])
        return (
          <span key={i} title={r ? `${r.char} (${r.hanViet}): ${r.meaningVi}` : undefined} className={cx(r && 'cursor-help underline decoration-dotted underline-offset-4')}>
            {s}
          </span>
        )
      })}
    </p>
  )
}

/** Tách bộ thủ: 好 = 女 (phụ nữ) + 子 (con). */
export function RadicalChips({ radicals }: { radicals?: RadicalBreakdown[] }) {
  if (!radicals?.length) return null
  return (
    <ul className="flex flex-wrap justify-center gap-2 text-sm">
      {radicals.map((r) => (
        <li key={r.char} className="rounded-xl bg-ink-50 px-3 py-1.5 dark:bg-ink-800" title={r.meaningVi}>
          <span className="font-zh text-lg">{r.char}</span>
          <span className="text-ink-500"> = </span>
          {r.parts.map((p, i) => (
            <span key={i}>
              {i > 0 && <span className="text-ink-400"> + </span>}
              <span className="font-zh">{p.part}</span> <span className="text-ink-500">({p.meaningVi})</span>
            </span>
          ))}
        </li>
      ))}
    </ul>
  )
}
