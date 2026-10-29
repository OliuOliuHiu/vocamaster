import { useState, type FormEvent } from 'react'
import { BookOpen, Search } from 'lucide-react'
import { detectLanguage } from '@/lib/detectLanguage'
import type { WordEntry } from '@/lib/data-schema'

const LANGUAGE_LABEL = { en: 'Tiếng Anh', zh: 'Tiếng Trung', unknown: 'Chưa nhận diện' } as const
const DECKS = {
  en: ['en/A2.json', 'en/B1.json', 'en/B2.json', 'en/C1.json'],
  zh: ['zh/hsk1.json', 'zh/hsk2.json', 'zh/hsk3.json', 'zh/hsk4.json', 'zh/hsk-extra.json'],
}

// Tra thử trong bộ dữ liệu đóng gói — trang tạm, sẽ thay bằng tra từ thật ở giai đoạn 7
const cache: Partial<Record<'en' | 'zh', Promise<WordEntry[]>>> = {}
function loadDecks(lang: 'en' | 'zh') {
  cache[lang] ??= Promise.all(
    DECKS[lang].map((f) => fetch(`/data/${f}`).then((r) => (r.ok ? (r.json() as Promise<WordEntry[]>) : []))),
  ).then((lists) => lists.flat())
  return cache[lang]
}

export default function App() {
  const [text, setText] = useState('')
  const [results, setResults] = useState<WordEntry[] | null>(null)
  const [loading, setLoading] = useState(false)
  const lang = detectLanguage(text)

  async function search(e: FormEvent) {
    e.preventDefault()
    if (lang === 'unknown') return
    setLoading(true)
    const q = text.trim().toLowerCase()
    const all = await loadDecks(lang)
    setResults(all.filter((w) => w.word.toLowerCase() === q || w.variants?.some((v) => v.toLowerCase() === q)))
    setLoading(false)
  }

  return (
    <main className="mx-auto flex min-h-dvh max-w-xl flex-col items-center gap-8 px-4 py-12">
      <div className="flex items-center gap-3">
        <span className="grid size-12 place-items-center rounded-2xl bg-indigo-500 text-white shadow-lg shadow-indigo-500/30">
          <BookOpen aria-hidden />
        </span>
        <h1 className="text-3xl font-bold tracking-tight">VocaMaster</h1>
      </div>

      <p className="text-center text-slate-600 dark:text-slate-400">
        Trang thử dữ liệu. Giao diện học sẽ có ở các giai đoạn tiếp theo.
      </p>

      <form
        onSubmit={search}
        className="w-full rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800"
      >
        <label htmlFor="q" className="mb-2 block text-sm font-medium text-slate-500">
          Tra từ trong bộ dữ liệu (gõ rồi ấn Enter)
        </label>
        <div className="flex gap-2">
          <input
            id="q"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="afford hoặc 经验…"
            className="w-full rounded-xl border border-slate-200 bg-transparent px-4 py-3 text-lg outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 dark:border-slate-700"
          />
          <button
            type="submit"
            disabled={lang === 'unknown' || loading}
            className="grid place-items-center rounded-xl bg-indigo-500 px-4 text-white hover:bg-indigo-600 disabled:opacity-40"
            aria-label="Tra từ"
          >
            <Search className="size-5" aria-hidden />
          </button>
        </div>
        <span className="mt-3 block text-sm" aria-live="polite">
          Ngôn ngữ: <strong className="text-indigo-600 dark:text-indigo-400">{LANGUAGE_LABEL[lang]}</strong>
          {loading && ' · đang tải dữ liệu…'}
        </span>
      </form>

      {results && (
        <section className="w-full space-y-4" aria-live="polite">
          {results.length === 0 && (
            <p className="text-center text-slate-500">Không có từ này trong bộ dữ liệu A2–C1 / HSK1–4.</p>
          )}
          {results.map((w) => (
            <article
              key={w.id}
              className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800"
            >
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h2 className="text-2xl font-bold">{w.word}</h2>
                {w.pinyin && <span className="text-lg text-slate-500">{w.pinyin}</span>}
                <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-sm font-medium text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300">
                  {w.level}
                  {w.oldHskLevel ? ` · HSK 2.0: ${w.oldHskLevel}` : ''}
                </span>
                <span className="text-sm text-slate-500">{w.pos.join(', ')}</span>
              </div>
              {w.senseNote && <p className="mt-1 text-sm text-slate-500">Nghĩa: {w.senseNote}</p>}
              <p className="mt-2">
                {w.meaningVi ?? (
                  <span className="text-slate-500">
                    {w.meaningEn.length ? w.meaningEn.slice(0, 4).join('; ') : '(chưa có nghĩa — cần làm giàu bằng AI)'}
                  </span>
                )}
              </p>
              {w.examples.length > 0 && (
                <ul className="mt-3 space-y-2 border-t border-slate-100 pt-3 dark:border-slate-800">
                  {w.examples.map((ex) => (
                    <li key={ex.text}>
                      <p>{ex.text}</p>
                      {ex.pinyin && <p className="text-sm text-slate-500">{ex.pinyin}</p>}
                      <p className="text-sm text-slate-600 dark:text-slate-400">{ex.vi || ex.en}</p>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </section>
      )}
    </main>
  )
}
