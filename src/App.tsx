import { useState } from 'react'
import { BookOpen, Languages } from 'lucide-react'
import { detectLanguage } from '@/lib/detectLanguage'

const LANGUAGE_LABEL = { en: 'Tiếng Anh', zh: 'Tiếng Trung', unknown: 'Chưa nhận diện' } as const

export default function App() {
  const [text, setText] = useState('')
  const lang = detectLanguage(text)

  return (
    <main className="mx-auto flex min-h-dvh max-w-xl flex-col items-center justify-center gap-8 px-4 py-12">
      <div className="flex items-center gap-3">
        <span className="grid size-12 place-items-center rounded-2xl bg-indigo-500 text-white shadow-lg shadow-indigo-500/30">
          <BookOpen aria-hidden />
        </span>
        <h1 className="text-3xl font-bold tracking-tight">VocaMaster</h1>
      </div>

      <p className="text-center text-slate-600 dark:text-slate-400">
        Môi trường Docker đã sẵn sàng. Giao diện học sẽ được xây dựng ở các giai đoạn tiếp theo.
      </p>

      <label className="w-full rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800">
        <span className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-500">
          <Languages className="size-4" aria-hidden /> Thử nhận diện ngôn ngữ
        </span>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Gõ afford hoặc 经验…"
          className="w-full rounded-xl border border-slate-200 bg-transparent px-4 py-3 text-lg outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 dark:border-slate-700"
        />
        <span className="mt-3 block text-sm" aria-live="polite">
          Ngôn ngữ: <strong className="text-indigo-600 dark:text-indigo-400">{LANGUAGE_LABEL[lang]}</strong>
        </span>
      </label>
    </main>
  )
}
