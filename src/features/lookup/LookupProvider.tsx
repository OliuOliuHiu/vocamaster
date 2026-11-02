import { createContext, useCallback, useContext, useState, type ReactNode } from 'react'
import { Link } from 'react-router'
import { BookPlus, Check, Loader2, Volume2, X } from 'lucide-react'
import type { Language } from '@/db/types'
import { useSettings } from '@/lib/settings'
import { aiWordInfo } from '@/lib/ai'
import { useSpeak } from '@/hooks/useSpeak'
import { saveUserWord } from '@/features/add/store'
import { prefillWord } from '@/features/add/prefill'
import { ChineseText } from '@/components/ChineseText'
import { Badge, Button } from '@/components/ui'
import { lookupWord, type LookupResult } from './lookup'

type Open = (text: string, language: Language) => void
const LookupContext = createContext<Open | null>(null)

/** Gọi để mở bảng tra nhanh; null khi không có provider (vd. trong bài tập). */
export function useLookup(): Open | null {
  return useContext(LookupContext)
}

export function LookupProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<{ loading: boolean; result?: LookupResult; added?: string; error?: string } | null>(null)
  const settings = useSettings()
  const { say } = useSpeak()

  const open = useCallback<Open>((text, language) => {
    setState({ loading: true })
    lookupWord(text, language)
      .then((result) => setState({ loading: false, result }))
      .catch((e: Error) => setState({ loading: false, error: e.message }))
  }, [])

  const add = async () => {
    const r = state?.result
    if (!r) return
    setState((s) => s && { ...s, loading: true })
    try {
      const { draft } = await prefillWord(r.word, r.language)
      if (!draft.meaningVi && settings.apiKeys.claude) {
        const info = await aiWordInfo(settings.apiKeys.claude, settings.aiModel, { word: r.word, language: r.language, pinyin: draft.pinyin })
        Object.assign(draft, { meaningVi: info.meaningVi, ipa: draft.ipa || info.ipa || undefined, usageNote: info.usageNote, emoji: info.emoji, isAbstract: info.isAbstract, pos: draft.pos.length ? draft.pos : [info.pos], enriched: true })
      }
      const id = await saveUserWord(draft, [])
      setState((s) => s && { ...s, loading: false, added: id })
    } catch (e) {
      setState((s) => s && { ...s, loading: false, error: (e as Error).message })
    }
  }

  const r = state?.result
  return (
    <LookupContext.Provider value={open}>
      {children}
      {state && (
        <div className="fixed inset-x-0 bottom-16 z-40 p-3 md:bottom-4 md:left-auto md:right-4 md:w-96" role="dialog" aria-label="Tra nhanh">
          <div className="rounded-3xl bg-white p-4 shadow-2xl ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700">
            <div className="flex items-start gap-2">
              <div className="min-w-0 flex-1">
                {state.loading && !r && (
                  <p className="flex items-center gap-2 text-slate-500">
                    <Loader2 className="size-4 animate-spin" /> Đang tra…
                  </p>
                )}
                {r && (
                  <>
                    <p className="flex flex-wrap items-baseline gap-2">
                      {r.language === 'zh' ? <ChineseText text={r.word} className="text-2xl font-bold" ruby={false} /> : <span className="text-2xl font-bold">{r.word}</span>}
                      <span className="text-slate-500">{r.pinyin ?? r.ipa}</span>
                      {r.level && <Badge tone="slate">{r.level}</Badge>}
                    </p>
                    <p className="mt-1">{r.meaningVi ?? (r.meaningEn?.length ? r.meaningEn.join('; ') : <span className="text-slate-400">Không có trong từ điển offline</span>)}</p>
                  </>
                )}
                {state.error && <p className="text-sm text-rose-600">{state.error}</p>}
              </div>
              <button onClick={() => setState(null)} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800" aria-label="Đóng">
                <X className="size-5" />
              </button>
            </div>
            {r && (
              <div className="mt-3 flex flex-wrap gap-2">
                <Button variant="ghost" className="px-3 py-1.5 text-sm" onClick={() => say(r.word, r.language)}>
                  <Volume2 className="size-4" /> Nghe
                </Button>
                {r.card || state.added ? (
                  <Link to={`/kho/tu/${encodeURIComponent(r.card?.id ?? state.added!)}`} onClick={() => setState(null)}>
                    <Button variant="secondary" className="px-3 py-1.5 text-sm">
                      {state.added && <Check className="size-4" />} {state.added ? 'Đã thêm — mở thẻ' : 'Mở thẻ'}
                    </Button>
                  </Link>
                ) : (
                  <Button className="px-3 py-1.5 text-sm" onClick={add} disabled={state.loading}>
                    {state.loading ? <Loader2 className="size-4 animate-spin" /> : <BookPlus className="size-4" />} Thêm vào học
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </LookupContext.Provider>
  )
}
