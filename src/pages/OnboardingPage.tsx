import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { ArrowLeft, ArrowRight, Check, ClipboardCheck, Loader2, Play, Sprout } from 'lucide-react'
import type { Language } from '@/db/types'
import { deckTitle, importSituations, importWordDeck, loadManifest, wordDeckId, type Manifest, type ManifestDeck } from '@/db/importer'
import { saveSettings, useSettings } from '@/lib/settings'
import { starterPlan } from '@/features/onboarding/plan'
import { newCardsForMinutes } from '@/features/study/time'
import { PLACEMENT_BANDS, PlacementQuiz, applyPlacement, type PlacementOutcome } from '@/features/stats/PlacementQuiz'
import { LangMark } from '@/components/Notebook'
import { Button, Card, ProgressBar, cx } from '@/components/ui'

type Step = 'lang' | 'level' | 'loading' | 'quiz' | 'goal' | 'done'

interface Result {
  decks: string[]
  marked: number
  outcome?: PlacementOutcome
  /** Tên bộ khởi đầu (vd. Tiếng Anh A2) và bộ kế tiếp nếu đã mở thêm */
  starter?: string
  next?: string
}

const STEP_NO: Record<Step, number> = { lang: 1, level: 2, loading: 2, quiz: 2, goal: 3, done: 3 }

/**
 * Lần đầu mở app: chọn ngôn ngữ → (tùy chọn) kiểm tra trình độ → chọn mục tiêu phút.
 * App tự tải và bật bộ phù hợp, đánh dấu "đã biết" những từ người học đã nắm.
 */
export default function OnboardingPage() {
  const navigate = useNavigate()
  const settings = useSettings()
  const [manifest, setManifest] = useState<Manifest | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [step, setStep] = useState<Step>('lang')
  const [language, setLanguage] = useState<Language>('en')
  const [progress, setProgress] = useState(0)
  const [loadingLabel, setLoadingLabel] = useState('')
  const [result, setResult] = useState<Result>({ decks: [], marked: 0 })
  const plan = manifest ? starterPlan(manifest.decks, language) : {}

  useEffect(() => {
    loadManifest()
      .then(setManifest)
      .catch((e: Error) => setError(e.message))
  }, [])

  async function importDeck(meta: ManifestDeck) {
    setLoadingLabel(`Đang tải ${deckTitle(meta)}…`)
    setProgress(0)
    await importWordDeck(meta, manifest!.generatedAt, { onProgress: setProgress })
    return deckTitle(meta)
  }

  /** Tải bộ khởi đầu + bộ câu tình huống, rồi sang bước tiếp theo. */
  async function setup(withQuiz: boolean) {
    if (!plan.starter) return
    setError(null)
    setStep('loading')
    try {
      const title = await importDeck(plan.starter)
      setLoadingLabel('Đang tải câu tình huống…')
      await importSituations(language).catch(() => undefined) // không có bộ câu thì vẫn học từ được
      setResult({ decks: [title], marked: 0, starter: title })
      setStep(withQuiz ? 'quiz' : 'goal')
    } catch (e) {
      setError(`Không tải được dữ liệu: ${(e as Error).message}`)
      setStep('level')
    }
  }

  async function finishQuiz(o: PlacementOutcome) {
    setStep('loading')
    setLoadingLabel('Đang ghi nhận những từ bạn đã biết…')
    try {
      const marked = await applyPlacement(o.toMark)
      await saveSettings({ placementAt: new Date().toISOString() })
      const decks = [...result.decks]
      // Nắm hết bộ đầu → mở luôn cấp kế tiếp để có từ mới mà học
      let next: string | undefined
      if (o.passedBands >= PLACEMENT_BANDS && plan.next) decks.push((next = await importDeck(plan.next)))
      setResult({ ...result, decks, marked, outcome: o, next })
      setStep('goal')
    } catch (e) {
      setError((e as Error).message)
      setStep('goal')
    }
  }

  return (
    <div className="max-w-2xl">
      <div className="mb-6 flex items-center justify-between gap-3">
        <Link to="/" className="inline-flex items-center gap-1 text-sm text-ink-500 hover:text-brand-600">
          <ArrowLeft className="size-4" /> Trang chủ
        </Link>
        <span className="text-sm text-ink-500 tabular-nums">Bước {STEP_NO[step]}/3</span>
      </div>
      {error && (
        <div role="alert" className="mb-4 rounded-2xl bg-rose-50 px-4 py-3 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300">
          {error}
        </div>
      )}

      {step === 'lang' && (
        <section>
          <h1 className="text-[2.2rem] leading-tight font-medium md:text-5xl">Bạn muốn học tiếng gì?</h1>
          <p className="mt-2 text-ink-500">Sau này muốn học thêm tiếng kia thì bật trong Cài đặt → Bộ dữ liệu.</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {(['en', 'zh'] as const).map((l) => (
              <button
                key={l}
                onClick={() => {
                  setLanguage(l)
                  setStep('level')
                }}
                className="flex items-center gap-4 rounded-[1.375rem] bg-white p-5 text-left shadow-card ring-1 ring-ink-200/70 transition hover:-translate-y-0.5 hover:shadow-lift hover:ring-brand-300 dark:bg-ink-900 dark:ring-ink-800"
              >
                <LangMark lang={l} size="lg" />
                <span>
                  <span className="block text-lg font-semibold">{l === 'en' ? 'Tiếng Anh' : 'Tiếng Trung'}</span>
                  <span className="text-sm text-ink-500">{l === 'en' ? 'Từ A2 đến C1' : 'HSK 1 đến HSK 4, có pinyin và Hán Việt'}</span>
                </span>
              </button>
            ))}
          </div>
        </section>
      )}

      {step === 'level' && (
        <section>
          <h1 className="text-[2.2rem] leading-tight font-medium md:text-5xl">Bạn đã biết {language === 'en' ? 'tiếng Anh' : 'tiếng Trung'} tới đâu?</h1>
          {!manifest && !error && (
            <p className="mt-4 flex items-center gap-2 text-ink-500">
              <Loader2 className="size-4 animate-spin" /> Đang tải danh sách bộ dữ liệu…
            </p>
          )}
          {manifest && !plan.starter && <p className="mt-4 text-ink-500">Chưa có bộ dữ liệu cho ngôn ngữ này.</p>}
          {plan.starter && (
            <div className="mt-6 grid gap-3">
              <ChoiceCard
                icon={<Sprout className="size-6" />}
                title="Mới bắt đầu, hoặc muốn học lại từ đầu"
                sub={`Bắt đầu với ${deckTitle(plan.starter)}, từ phổ biến nhất trước.`}
                onClick={() => setup(false)}
              />
              <ChoiceCard
                icon={<ClipboardCheck className="size-6" />}
                title="Đã biết kha khá, kiểm tra nhanh 3 phút"
                sub="30 câu chọn nghĩa. Từ bạn đã nắm sẽ được bỏ qua, nắm hết thì mở luôn cấp kế tiếp."
                onClick={() => setup(true)}
              />
            </div>
          )}
          <button onClick={() => setStep('lang')} className="mt-5 text-sm text-ink-500 hover:text-brand-600">
            ← Đổi ngôn ngữ
          </button>
        </section>
      )}

      {step === 'loading' && (
        <Card className="space-y-3">
          <p className="flex items-center gap-2 font-medium">
            <Loader2 className="size-4 animate-spin text-brand-500" /> {loadingLabel}
          </p>
          <ProgressBar value={progress} label={loadingLabel} />
          <p className="text-sm text-ink-500">Dữ liệu được lưu vào máy để học được cả khi không có mạng.</p>
        </Card>
      )}

      {step === 'quiz' && (
        <section className="space-y-4">
          <h1 className="text-[2rem] leading-tight font-medium">Kiểm tra nhanh</h1>
          <PlacementQuiz deckId={wordDeckId(plan.starter!)} onFinish={finishQuiz} />
        </section>
      )}

      {step === 'goal' && (
        <section>
          {result.outcome && <PlacementSummary result={result} />}
          <h1 className="text-[2.2rem] leading-tight font-medium md:text-5xl">Mỗi ngày bạn dành bao lâu?</h1>
          <p className="mt-2 text-ink-500">Đều đặn quan trọng hơn nhiều. Đổi lại được bất cứ lúc nào trong Cài đặt.</p>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              [5, 'Nhẹ nhàng'],
              [10, 'Vừa phải'],
              [15, 'Nghiêm túc'],
              [20, 'Tăng tốc'],
            ].map(([m, label]) => (
              <button
                key={m}
                onClick={() => {
                  const n = newCardsForMinutes(m as number)
                  saveSettings({ dailyMinutes: m as number, newWordsPerDay: n.words, newSentencesPerDay: n.sentences })
                }}
                className={cx(
                  'rounded-2xl p-4 text-center ring-1 transition',
                  settings.dailyMinutes === m ? 'bg-brand-600 text-white ring-brand-600' : 'bg-white ring-ink-200 hover:ring-brand-300 dark:bg-ink-900 dark:ring-ink-800',
                )}
                aria-pressed={settings.dailyMinutes === m}
              >
                <span className="block font-display text-3xl leading-none font-medium">{m}</span>
                <span className="mt-1 block text-xs opacity-80">phút · {label}</span>
                <span className="mt-1.5 block text-[0.7rem] opacity-70">
                  ~{newCardsForMinutes(m as number).words} từ + {newCardsForMinutes(m as number).sentences} câu mới
                </span>
              </button>
            ))}
          </div>
          <p className="mt-3 text-sm text-ink-500">Mỗi từ mới đi kèm một câu ví dụ để luyện, đã tính vào số phút.</p>
          <Button className="mt-6 w-full py-3.5 text-lg sm:w-auto sm:px-8" onClick={() => setStep('done')}>
            Tiếp tục <ArrowRight className="size-5" />
          </Button>
        </section>
      )}

      {step === 'done' && (
        <section>
          <span className="grid size-16 rotate-[-4deg] place-items-center rounded-2xl bg-seal-500 text-white shadow-[0_3px_0_var(--color-seal-600)]">
            <Check className="size-8" strokeWidth={3} />
          </span>
          <h1 className="mt-5 text-[2.2rem] leading-tight font-medium md:text-5xl">Sẵn sàng rồi.</h1>
          <ul className="mt-4 space-y-1.5 text-ink-600 dark:text-ink-300">
            <li>Đã bật: {result.decks.join(', ')} và câu tình huống.</li>
            {result.marked > 0 && <li>Bỏ qua {result.marked.toLocaleString('vi-VN')} từ bạn đã biết.</li>}
            <li>
              Mục tiêu: {settings.dailyMinutes} phút mỗi ngày, gồm cả ôn bài cũ; tối đa {settings.newWordsPerDay} từ mới (kèm câu ví dụ) và {settings.newSentencesPerDay} câu tình huống.
            </li>
          </ul>
          <Button className="mt-7 w-full py-4 text-lg sm:w-auto sm:px-9" onClick={() => navigate('/learn/session')}>
            <Play className="size-5 fill-current" /> Học phiên đầu tiên
          </Button>
          <p className="mt-4 text-sm text-ink-500">
            Muốn được nhắc học mỗi ngày?{' '}
            <Link to="/settings#reminder" className="font-medium text-brand-700 hover:underline dark:text-brand-300">
              Bật nhắc học
            </Link>
          </p>
        </section>
      )}
    </div>
  )
}

function ChoiceCard({ icon, title, sub, onClick }: { icon: React.ReactNode; title: string; sub: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-4 rounded-[1.375rem] bg-white p-5 text-left shadow-card ring-1 ring-ink-200/70 transition hover:-translate-y-0.5 hover:shadow-lift hover:ring-brand-300 dark:bg-ink-900 dark:ring-ink-800"
    >
      <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-600 ring-1 ring-brand-100 dark:bg-brand-500/10 dark:text-brand-300 dark:ring-brand-500/20">{icon}</span>
      <span className="min-w-0 flex-1">
        <span className="block font-semibold">{title}</span>
        <span className="text-sm text-ink-500">{sub}</span>
      </span>
      <ArrowRight className="size-5 shrink-0 text-ink-400" />
    </button>
  )
}

/** Kết quả kiểm tra: đúng bao nhiêu, nắm tới đâu trong bộ, bỏ qua bao nhiêu từ, học tiếp từ đâu. */
function PlacementSummary({ result }: { result: Result }) {
  const o = result.outcome!
  const pct = Math.round((o.passedBands / PLACEMENT_BANDS) * 100)
  const where =
    o.passedBands === 0
      ? `Bạn sẽ học ${result.starter ?? 'bộ này'} từ những từ phổ biến nhất.`
      : o.passedBands >= PLACEMENT_BANDS
        ? result.next
          ? `Bạn đã vững ${result.starter}. Đã mở thêm ${result.next} để học tiếp.`
          : `Bạn đã vững ${result.starter}.`
        : `Bạn nắm chắc khoảng ${pct}% từ phổ biến nhất của ${result.starter}, sẽ học tiếp phần còn lại.`
  return (
    <div className="mb-4 rounded-2xl bg-emerald-50 px-4 py-3 text-emerald-900 dark:bg-emerald-500/10 dark:text-emerald-100">
      <p className="font-semibold">
        Đúng {o.correct}/{o.total} câu
        {result.marked > 0 && <> · bỏ qua {result.marked.toLocaleString('vi-VN')} từ đã biết</>}
      </p>
      <p className="mt-0.5 text-sm">{where}</p>
    </div>
  )
}
