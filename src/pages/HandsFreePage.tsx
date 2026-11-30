import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { ArrowLeft, Headphones, Pause, Play, SkipBack, SkipForward } from 'lucide-react'
import { db } from '@/db/db'
import type { Language, SentenceCard, StudyState } from '@/db/types'
import { isLeech } from '@/lib/status'
import { hasVoice, sleep, speakAndWait, stopSpeaking } from '@/lib/speech'
import { useSettings } from '@/lib/settings'
import { shuffle } from '@/features/study/distractors'
import { FlipCard } from '@/components/FlipCard'
import { zhFont } from '@/components/DiffView'
import { InteractiveText } from '@/components/InteractiveText'
import { Button, Card, EmptyState, PageHeader, cx, selectClass } from '@/components/ui'
import { useDefaultLanguage } from '@/hooks/useDefaultLanguage'

type Source = 'learning' | 'situation' | 'all' | 'leech' | 'starred'
/** Một mục để nghe: câu trong kho, hoặc câu ví dụ của một từ (nguồn hay quên / đã ghim). */
type Item = Pick<SentenceCard, 'id' | 'text' | 'translationVi' | 'pinyin'>
type Step = 'sentence' | 'pause' | 'meaning' | 'slow'

const STEP_LABEL: Record<Step, string> = {
  sentence: 'Nghe câu',
  pause: 'Tự dịch trong đầu…',
  meaning: 'Nghĩa',
  slow: 'Nghe lại chậm',
}

/** Giữ màn hình sáng khi đang phát (nếu trình duyệt hỗ trợ). */
function useWakeLock(active: boolean) {
  useEffect(() => {
    if (!active || !('wakeLock' in navigator)) return
    let lock: { release: () => Promise<void> } | null = null
    ;(navigator as unknown as { wakeLock: { request: (t: 'screen') => Promise<{ release: () => Promise<void> }> } }).wakeLock
      .request('screen')
      .then((l) => (lock = l))
      .catch(() => {})
    return () => {
      lock?.release().catch(() => {})
    }
  }, [active])
}

export default function HandsFreePage() {
  const settings = useSettings()
  const fallbackLang = useDefaultLanguage()
  const [pickedLang, setLang] = useState<Language | null>(null)
  const lang = pickedLang ?? fallbackLang
  const [source, setSource] = useState<Source>('learning')
  const [pauseSec, setPauseSec] = useState(3)
  const [list, setList] = useState<Item[] | null>(null)
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [step, setStep] = useState<Step>('sentence')
  const [viVoice, setViVoice] = useState(true)
  const ctrl = useRef<AbortController | null>(null)
  useWakeLock(playing)

  useEffect(() => {
    hasVoice('vi').then(setViVoice)
  }, [])

  useEffect(() => {
    stop()
    loadItems(lang, source).then((l) => {
      setList(shuffle(l))
      setIndex(0)
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang, source])

  function stop() {
    ctrl.current?.abort()
    ctrl.current = null
    stopSpeaking()
    setPlaying(false)
  }
  useEffect(() => () => stop(), [])

  async function run(from: number) {
    if (!list?.length) return
    stop()
    const c = new AbortController()
    ctrl.current = c
    setPlaying(true)
    const opts = { enVoice: settings.enVoice, signal: c.signal }
    for (let i = from; !c.signal.aborted; i = (i + 1) % list.length) {
      const s = list[i]
      setIndex(i)
      setStep('sentence')
      await speakAndWait(s.text, lang, { ...opts, rate: settings.speechRate })
      if (c.signal.aborted) break
      setStep('pause')
      await sleep(pauseSec * 1000, c.signal)
      if (c.signal.aborted) break
      setStep('meaning')
      await speakAndWait(s.translationVi.replace(/^🇬🇧\s*/, ''), s.translationVi.startsWith('🇬🇧') ? 'en' : 'vi', opts)
      await sleep(600, c.signal)
      if (c.signal.aborted) break
      setStep('slow')
      await speakAndWait(s.text, lang, { ...opts, rate: 0.7 })
      await sleep(1500, c.signal)
    }
  }

  // Điều khiển bằng tai nghe / màn hình khóa (Media Session API)
  useEffect(() => {
    if (!('mediaSession' in navigator) || !list?.length) return
    const s = list[index]
    navigator.mediaSession.metadata = new MediaMetadata({ title: s.text, artist: s.translationVi, album: 'VocaMaster — nghe rảnh tay' })
    navigator.mediaSession.setActionHandler('play', () => run(index))
    navigator.mediaSession.setActionHandler('pause', stop)
    navigator.mediaSession.setActionHandler('nexttrack', () => run((index + 1) % list.length))
    navigator.mediaSession.setActionHandler('previoustrack', () => run((index - 1 + list.length) % list.length))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, list])

  const current = list?.[index]
  const flipped = step === 'meaning' || step === 'slow'
  const face = 'flex min-h-56 flex-col items-center justify-center gap-3 rounded-3xl p-6 text-center shadow-sm ring-1'

  return (
    <>
      <Link to="/learn" className="mb-4 inline-flex items-center gap-1 text-sm text-ink-500 hover:text-brand-600">
        <ArrowLeft className="size-4" /> Học
      </Link>
      <PageHeader title="Nghe rảnh tay" subtitle={`Đọc câu → dừng ${pauseSec} giây để bạn tự dịch → đọc nghĩa → đọc lại câu chậm. Hợp để nghe khi đi đường.`} />

      <Card className="mb-5 flex flex-wrap gap-2">
        <select className={selectClass} value={lang} onChange={(e) => setLang(e.target.value as Language)} aria-label="Ngôn ngữ">
          <option value="en">Tiếng Anh</option>
          <option value="zh">Tiếng Trung</option>
        </select>
        <select className={selectClass} value={source} onChange={(e) => setSource(e.target.value as Source)} aria-label="Nguồn câu">
          <option value="learning">Câu đang học</option>
          <option value="situation">Câu tình huống</option>
          <option value="all">Mọi câu trong kho</option>
          <option value="leech">Thẻ hay quên</option>
          <option value="starred">Thẻ đã ghim</option>
        </select>
        <select className={selectClass} value={pauseSec} onChange={(e) => setPauseSec(Number(e.target.value))} aria-label="Thời gian dừng">
          {[2, 3, 5, 8].map((s) => (
            <option key={s} value={s}>
              Dừng {s} giây
            </option>
          ))}
        </select>
      </Card>

      {!viVoice && (
        <p className="mb-4 rounded-xl bg-amber-50 px-3 py-2 text-sm text-amber-900 dark:bg-amber-500/10 dark:text-amber-200">
          Máy chưa có giọng đọc tiếng Việt nên phần nghĩa sẽ hiện chữ thay vì đọc. (Android: cài giọng Tiếng Việt cho “Chuyển văn bản thành giọng nói của Google”.)
        </p>
      )}

      {list && list.length === 0 && (
        <EmptyState icon={<Headphones className="size-10" />} title="Chưa có câu nào">
          {source === 'learning' ? 'Học vài câu trong phiên học hằng ngày trước, hoặc chọn “Câu tình huống”.' : 'Hãy bật bộ câu tình huống trong Cài đặt → Bộ dữ liệu.'}
        </EmptyState>
      )}

      {current && (
        <>
          <FlipCard
            flipped={flipped}
            className="mb-4"
            front={
              <div className={cx(face, 'bg-white ring-ink-200 dark:bg-ink-900 dark:ring-ink-800')}>
                <p className="text-3xl leading-loose font-semibold">
                  <InteractiveText text={current.text} language={lang} tappable={false} />
                </p>
              </div>
            }
            back={
              <div className={cx(face, 'bg-brand-50 ring-brand-200 dark:bg-brand-500/10 dark:ring-brand-500/30')}>
                <p className="text-2xl">{current.translationVi}</p>
                <p className={cx('text-lg text-ink-500', zhFont(lang))}>{current.text}</p>
              </div>
            }
          />
          <p className="mb-4 text-center text-sm font-medium text-brand-600 dark:text-brand-400" aria-live="polite">
            {playing ? STEP_LABEL[step] : 'Đã dừng'} · {index + 1}/{list!.length}
          </p>
          <div className="flex items-center justify-center gap-3">
            <Button variant="ghost" onClick={() => run((index - 1 + list!.length) % list!.length)} aria-label="Câu trước">
              <SkipBack className="size-5" />
            </Button>
            {playing ? (
              <Button onClick={stop} className="size-16 rounded-full p-0" aria-label="Tạm dừng">
                <Pause className="size-7" />
              </Button>
            ) : (
              <Button onClick={() => run(index)} className="size-16 rounded-full p-0" aria-label="Phát">
                <Play className="size-7" />
              </Button>
            )}
            <Button variant="ghost" onClick={() => run((index + 1) % list!.length)} aria-label="Câu sau">
              <SkipForward className="size-5" />
            </Button>
          </div>
          <p className="mt-4 text-center text-xs text-ink-400">
            Mẹo: tai nghe Bluetooth có nút phát/dừng/chuyển bài cũng điều khiển được. Một số điện thoại dừng đọc khi tắt màn hình.
          </p>
        </>
      )}
    </>
  )
}

/** Lấy danh sách để nghe theo nguồn. Nguồn hay quên / đã ghim gồm cả câu lẫn câu ví dụ của từ. */
async function loadItems(lang: Language, source: Source): Promise<Item[]> {
  const sentences = await db.sentences.where('language').equals(lang).filter((s) => s.status === 'active').toArray()
  if (source === 'all') return sentences
  if (source === 'learning') return sentences.filter((s) => !!s.srs)
  if (source === 'situation') return sentences.filter((s) => s.origin === 'builtin' && !!s.situation)
  const want = (c: StudyState) => (source === 'leech' ? isLeech(c) : !!c.starred)
  const words = await db.words.where('language').equals(lang).filter(want).toArray()
  const fromWords: Item[] = words.flatMap((w) => {
    const ex = w.examples.find((e) => e.vi)
    return ex ? [{ id: `w:${w.id}`, text: ex.text, translationVi: ex.vi!, pinyin: ex.pinyin }] : []
  })
  return [...sentences.filter(want), ...fromWords]
}
