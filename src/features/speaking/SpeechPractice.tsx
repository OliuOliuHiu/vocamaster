import { useEffect, useMemo, useRef, useState } from 'react'
import { Ear, Headphones, Keyboard, Lightbulb, Mic, MicOff, RotateCcw, ShieldCheck, SkipForward, Square, Volume2 } from 'lucide-react'
import type { Language } from '@/lib/data-schema'
import { useSpeechCapture } from '@/hooks/useSpeechCapture'
import { Button, Card, cx } from '@/components/ui'
import { useKeys } from '@/hooks/useKeys'
import { DiffView, zhFont } from '@/components/DiffView'
import type { Rating } from '../study/ladder'
import { applyHintCap, bestOfAlternatives, ratingFromSpeech, speechHint, type CharPinyin, type SpeechScore } from './score'

export interface SpeechOutcome {
  passed: boolean
  /** 0..1 — không có khi tự chấm */
  score?: number
  hintUsed: boolean
  attempts: number
  /** Người học tự nói "không nhớ" → gợi ý Quên */
  skipped?: boolean
  /** Tự nghe lại bản ghi và tự chấm (nhận dạng không ổn hoặc chế độ chỉ ghi âm) */
  selfRated?: boolean
  /**
   * Hôm nay không tiện nói: chưa có kết quả nói nào. Nơi gọi chuyển sang dạng bài khác (nếu có)
   * hoặc bỏ qua; KHÔNG được coi là "Quên" và không được tính là đã nói được.
   */
  unavailable?: boolean
  suggested: Rating
}

interface Props {
  language: Language
  expected: string
  expectedPinyin?: string
  /** Nội dung cần nói (tiếng Việt) */
  prompt?: string
  sub?: string
  note?: string
  threshold: number
  forceRetry: boolean
  maxAttempts?: number
  say: (text: string, rate?: number) => void
  onDone: (r: SpeechOutcome) => void
  /** Bật phím tắt (M mic, H gợi ý, Enter tiếp tục) */
  keyboard?: boolean
  compact?: boolean
}

const MIC_EXPLAINED_KEY = 'vm-mic-explained'

function micExplained(): boolean {
  try {
    return localStorage.getItem(MIC_EXPLAINED_KEY) === '1'
  } catch {
    return false
  }
}

let charPinyinFn: CharPinyin | undefined
async function loadCharPinyin(): Promise<CharPinyin> {
  if (!charPinyinFn) {
    const { pinyin } = await import('pinyin-pro')
    charPinyinFn = (text) => pinyin(text, { type: 'all', toneType: 'none' }).map((x) => ({ ch: x.origin, py: x.pinyin }))
  }
  return charPinyinFn
}

/**
 * Kết quả gửi cho nơi gọi. Chỉ "Tôi không nhớ" (skipped) mới gợi ý Quên; lỗi micro/nhận dạng
 * (tự chấm) và "không tiện nói" không bao giờ tự thành Quên, và không mang điểm nhận dạng.
 */
export function speechOutcome(
  o: Partial<SpeechOutcome>,
  st: { score?: number; passed: boolean; hintUsed: boolean; attempts: number },
): SpeechOutcome {
  const noScore = o.selfRated || o.unavailable
  return {
    passed: o.skipped || o.unavailable ? false : (o.selfRated ?? false) || st.passed,
    score: noScore ? undefined : st.score,
    hintUsed: st.hintUsed,
    attempts: st.attempts,
    suggested: o.skipped ? 1 : noScore ? 3 : ratingFromSpeech(st.score ?? 0, st.hintUsed || st.attempts > 1),
    ...o,
  }
}

export function SpeechPractice({
  language,
  expected,
  expectedPinyin,
  prompt,
  sub,
  note,
  threshold,
  forceRetry,
  maxAttempts = 3,
  say,
  onDone,
  keyboard = true,
  compact,
}: Props) {
  const cap = useSpeechCapture(language)
  const [attempt, setAttempt] = useState(1)
  const [hint, setHint] = useState(0)
  const [result, setResult] = useState<(SpeechScore & { transcript: string; capped: number }) | null>(null)
  const [explain, setExplain] = useState(false)
  const [finished, setFinished] = useState(false)
  /** Người học báo máy nghe sai: bỏ điểm nhận dạng, tự so bản ghi với giọng mẫu */
  const [selfCheck, setSelfCheck] = useState(false)
  const [charPinyin, setCharPinyin] = useState<CharPinyin | undefined>(charPinyinFn)
  const audioRef = useRef<HTMLAudioElement>(null)
  const usedHint = hint > 0

  useEffect(() => {
    if (language === 'zh' && !charPinyin) loadCharPinyin().then((f) => setCharPinyin(() => f))
  }, [language, charPinyin])

  // Có kết quả nhận dạng → chấm
  useEffect(() => {
    if (cap.status !== 'done' || cap.mode !== 'recognize' || !cap.alternatives.length) return
    const best = bestOfAlternatives(language, expected, cap.alternatives, charPinyin)
    setResult({ ...best, capped: applyHintCap(best.score, hint) })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cap.status, cap.alternatives])

  const passed = !!result && result.capped >= threshold
  const canRetry = !!result && !passed && forceRetry && attempt < maxAttempts
  const recordOnlyDone = (cap.mode === 'record-only' && cap.status === 'done') || (selfCheck && !!cap.audioUrl)

  const startMic = () => {
    if (!micExplained()) return setExplain(true)
    setResult(null)
    cap.start()
  }
  const toggleMic = () => (cap.status === 'listening' || cap.status === 'starting' ? cap.stop() : startMic())

  const finish = (o: Partial<SpeechOutcome> = {}) => {
    if (finished) return
    setFinished(true)
    onDone(speechOutcome(o, { score: result?.capped, passed, hintUsed: usedHint, attempts: attempt }))
  }
  const retry = () => {
    setAttempt((a) => a + 1)
    setResult(null)
    cap.reset()
  }
  /** Máy nghe sai / nhận dạng lỗi: tự chấm bằng bản ghi đã có, chưa có bản ghi thì chuyển sang chỉ ghi âm */
  const toSelfCheck = () => {
    if (cap.audioUrl && cap.status === 'done') {
      setResult(null)
      setSelfCheck(true)
      return
    }
    setResult(null)
    cap.reset()
    cap.setMode('record-only')
  }

  useKeys(keyboard && !finished && !explain, (e) => {
    const k = e.key.toLowerCase()
    if (k === 'm') toggleMic()
    else if (k === 'h' && !result) setHint((h) => Math.min(3, h + 1))
    else if ((k === 'enter' || k === ' ') && (result || recordOnlyDone)) {
      e.preventDefault()
      if (canRetry) retry()
      else finish(recordOnlyDone && !result ? { selfRated: true } : {})
    } else if (k === 'r') say(expected)
  })

  const hintText = useMemo(() => speechHint(language, expected, hint), [language, expected, hint])
  const listening = cap.status === 'listening' || cap.status === 'starting'
  const showAnswer = !!result || recordOnlyDone
  /** Các lối ra khi nói không được: luôn hiện rõ, không giấu sau một dòng chữ nhỏ */
  const escapes = !finished && !listening && (
    <div className="flex w-full flex-col items-center gap-2 border-t border-dashed border-ink-300 pt-3 dark:border-ink-700">
      <p className="text-xs font-semibold text-ink-500">{result ? 'Kết quả không đúng với điều bạn nói?' : 'Không nói được lúc này?'}</p>
      <div className="flex flex-wrap justify-center gap-2">
        {!recordOnlyDone && (cap.mode === 'recognize' || result) && (
          <Button variant="secondary" className="px-3 py-1.5 text-sm" onClick={toSelfCheck}>
            {result ? <Ear className="size-4" /> : <MicOff className="size-4" />} {result ? 'Máy nghe sai: tự so và tự chấm' : 'Chỉ ghi âm, tự chấm'}
          </Button>
        )}
        <Button variant="secondary" className="px-3 py-1.5 text-sm" onClick={() => finish({ unavailable: true })}>
          <Keyboard className="size-4" /> Hôm nay không tiện nói
        </Button>
        {!result && !recordOnlyDone && (
          <Button variant="ghost" className="px-3 py-1.5 text-sm" onClick={() => finish({ skipped: true })}>
            <SkipForward className="size-4" /> Tôi không nhớ câu này
          </Button>
        )}
      </div>
    </div>
  )

  return (
    <div className="flex flex-col items-center gap-4 text-center">
      {prompt && <p className={cx('font-semibold', compact ? 'text-xl' : 'text-2xl')}>{prompt}</p>}
      {sub && <p className="text-ink-500">{sub}</p>}
      {note && <p className="text-sm text-ink-500">💡 {note}</p>}
      {hintText && !showAnswer && <p className={cx('rounded-xl bg-amber-50 px-3 py-1.5 text-amber-900 dark:bg-amber-500/10 dark:text-amber-200', zhFont(language))}>💡 {hintText}</p>}

      {/* Nút micro */}
      {!finished && !result && !recordOnlyDone && (
        <div className="flex flex-col items-center gap-2">
          <button
            type="button"
            onClick={toggleMic}
            aria-label={listening ? 'Dừng thu âm' : 'Bấm để nói'}
            className={cx(
              'relative grid size-20 place-items-center rounded-full text-white shadow-lg transition',
              listening ? 'bg-rose-500 shadow-rose-500/40' : 'bg-brand-500 shadow-brand-500/40 hover:bg-brand-600',
            )}
          >
            {listening && (
              <>
                <span className="absolute inset-0 rounded-full bg-rose-400/50" style={{ transform: `scale(${1 + cap.level * 0.8})`, transition: 'transform 80ms' }} />
                <span className="absolute inset-0 animate-ping rounded-full bg-rose-400/30" />
              </>
            )}
            <span className="relative">{listening ? <Square className="size-7" /> : <Mic className="size-8" />}</span>
          </button>
          <p className="text-sm text-ink-500">
            {listening ? (cap.mode === 'recognize' ? 'Đang nghe… nói xong sẽ tự dừng' : 'Đang ghi âm… nói xong sẽ tự dừng') : 'Bấm micro (phím M) rồi nói'}
            {attempt > 1 && ` · lần ${attempt}/${maxAttempts}`}
          </p>
          {cap.interim && listening && <p className={cx('text-ink-500 italic', zhFont(language))}>{cap.interim}</p>}
          {!listening && !result && (
            <div className="flex flex-wrap justify-center gap-2">
              <Button variant="ghost" className="px-3 py-1.5 text-sm" onClick={() => setHint((h) => Math.min(3, h + 1))} disabled={hint >= 3}>
                <Lightbulb className="size-4" /> Gợi ý (H){hint ? ` ${hint}/3` : ''}
              </Button>
              <Button variant="ghost" className="px-3 py-1.5 text-sm" onClick={() => say(expected)}>
                <Volume2 className="size-4" /> Nghe mẫu trước
              </Button>
            </div>
          )}
        </div>
      )}

      {cap.error && (
        <p className="max-w-md rounded-xl bg-amber-50 px-3 py-2 text-sm text-amber-900 dark:bg-amber-500/10 dark:text-amber-200">
          {cap.error} Đây là lỗi micro/nhận dạng, không phải bạn trả lời sai.
        </p>
      )}

      {/* Kết quả */}
      {result && (
        <div className="flex w-full flex-col items-center gap-3">
          <p className={cx('text-5xl font-bold tabular-nums', passed ? 'text-emerald-600' : result.capped >= 0.5 ? 'text-amber-600' : 'text-rose-600')}>
            {Math.round(result.capped * 100)}%
          </p>
          {usedHint && result.capped < result.score && <p className="text-xs text-ink-500">Điểm tối đa giảm vì đã dùng gợi ý ({Math.round(result.score * 100)}% → {Math.round(result.capped * 100)}%)</p>}
          <DiffView ops={result.ops} language={language} />
          <p className={cx('text-sm text-ink-500', zhFont(language))}>
            Máy nghe được: “{result.transcript}”
          </p>
          {result.homophones.length > 0 && (
            <p className="text-sm text-brand-700 dark:text-brand-300">
              Đồng âm (vẫn tính đúng): {result.homophones.map((h) => `${h.actual} → ${h.expected}`).join(', ')}
            </p>
          )}
        </div>
      )}

      {/* Câu đúng: hiện khi đã chấm (hoặc chế độ ghi âm) */}
      {showAnswer && (
        <Card className="w-full bg-brand-50/60 p-4 dark:bg-brand-500/5">
          <p className={cx('text-xl font-semibold', zhFont(language))}>{expected}</p>
          {expectedPinyin && <p className="text-ink-500">{expectedPinyin}</p>}
        </Card>
      )}

      {/* Nghe giọng mẫu / giọng tôi — cạnh nhau */}
      {showAnswer && (
        <div className="flex flex-wrap justify-center gap-2">
          <Button variant="secondary" onClick={() => say(expected)}>
            <Volume2 className="size-4" /> Nghe giọng mẫu
          </Button>
          <Button variant="secondary" onClick={() => audioRef.current?.play()} disabled={!cap.audioUrl}>
            <Headphones className="size-4" /> Nghe giọng tôi
          </Button>
          <Button variant="ghost" onClick={() => say(expected, 0.6)}>
            🐢 Mẫu chậm
          </Button>
          {cap.audioUrl && <audio ref={audioRef} src={cap.audioUrl} className="hidden" />}
        </div>
      )}

      {/* Điều hướng */}
      {!finished && result && (
        <div className="flex flex-wrap justify-center gap-2">
          {canRetry ? (
            <>
              <p className="w-full text-sm text-rose-600 dark:text-rose-400">
                Chưa đạt {Math.round(threshold * 100)}%. Nghe lại câu đúng rồi nói lại nhé.
              </p>
              <Button onClick={retry}>
                <RotateCcw className="size-4" /> Nói lại (Enter)
              </Button>
              <Button variant="ghost" onClick={() => finish({ skipped: true })}>
                <SkipForward className="size-4" /> Tôi không nhớ câu này (tính là Quên)
              </Button>
            </>
          ) : (
            <Button onClick={() => finish()}>Tiếp tục (Enter)</Button>
          )}
        </div>
      )}
      {!finished && recordOnlyDone && !result && (
        <div className="flex flex-col items-center gap-2">
          <p className="text-sm text-ink-500">Nghe lại giọng mình, so với giọng mẫu rồi tự chấm.</p>
          <Button onClick={() => finish({ selfRated: true })}>Tôi đã so xong (Enter)</Button>
        </div>
      )}

      {escapes}
      <p className="max-w-md text-xs text-ink-400">
        Điểm % chỉ là độ khớp giữa chữ máy nghe được và câu đúng, không phải điểm phát âm hay thanh điệu: hãy luôn so giọng mình với giọng mẫu.
      </p>

      {explain && (
        <MicIntro
          onCancel={() => setExplain(false)}
          onAccept={() => {
            try {
              localStorage.setItem(MIC_EXPLAINED_KEY, '1')
            } catch {
              /* không lưu được cũng không sao */
            }
            setExplain(false)
            setResult(null)
            cap.start()
          }}
        />
      )}
    </div>
  )
}

export function MicIntro({ onAccept, onCancel }: { onAccept: () => void; onCancel: () => void }) {
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-ink-900/50 p-4" role="dialog" aria-modal="true" aria-labelledby="mic-title">
      <Card className="max-w-md text-left">
        <ShieldCheck className="mb-3 size-8 text-brand-500" />
        <h2 id="mic-title" className="text-lg font-semibold">
          Cho phép dùng micro
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-ink-600 dark:text-ink-300">
          <li>VocaMaster cần micro để <strong>nghe bạn nói và chấm điểm</strong> từng từ.</li>
          <li>Đồng thời <strong>ghi âm</strong> để bạn nghe lại giọng mình và so với giọng mẫu. Bản ghi chỉ nằm trên máy bạn, không lưu lại sau khi rời bài.</li>
          <li>
            Để chuyển giọng nói thành chữ, trình duyệt (Chrome, Edge…) gửi âm thanh tới dịch vụ nhận dạng của hãng trình duyệt. Không muốn vậy? Chọn
            “Chỉ ghi âm và tự chấm”.
          </li>
          <li>Sau khi bấm nút dưới đây, trình duyệt sẽ hỏi quyền — hãy chọn <strong>Cho phép</strong>.</li>
        </ul>
        <div className="mt-5 flex justify-end gap-2">
          <Button variant="ghost" onClick={onCancel}>
            Để sau
          </Button>
          <Button onClick={onAccept}>
            <Mic className="size-4" /> Cho phép dùng micro
          </Button>
        </div>
      </Card>
    </div>
  )
}
