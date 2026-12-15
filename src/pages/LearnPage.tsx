import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { useLiveQuery } from 'dexie-react-hooks'
import { Cat, Ear, Map as MapIcon, LayoutGrid, Check, ChevronRight, ClipboardCheck, Flame, Headphones, Keyboard, Mic, PenLine, Play, Puzzle, RotateCcw, Sparkles, Star } from 'lucide-react'
import { leechCards, starredCards } from '@/features/study/store'
import { db } from '@/db/db'
import { isCompanionDeck } from '@/db/deckScope'
import { getDailyCounts, type DailyCounts } from '@/features/study/store'
import { useSettings } from '@/lib/settings'
import { LEECH_LAPSES } from '@/lib/status'
import { Kbd } from '@/features/study/Exercises'
import { frontier, loadLevel, loadProgress } from '@/features/journey/journey'
import { Mascot } from '@/components/Mascot'
import { Button, Card, EmptyState, PageHeader, cx, selectClass } from '@/components/ui'
import { THEMES, themeById } from '@/features/topics/themes'
import { topicDetailHref } from '@/features/topics/links'
import { ThemeIcon } from '@/features/topics/ThemeIcon'

export default function LearnPage() {
  const settings = useSettings()
  const decks = useLiveQuery(() => db.decks.toArray(), [])
  const hasZh = !!decks?.some((d) => d.enabled && d.language === 'zh')
  const [deckId, setDeckId] = useState('')
  const [counts, setCounts] = useState<DailyCounts | null>(null)
  /** Thẻ mới còn lấy được khi học thêm ngoài mức tối đa hôm nay */
  const [extraLeft, setExtraLeft] = useState<number | null>(null)
  const starred = useLiveQuery(async () => {
    const s = await starredCards()
    return s.words.length + s.sentences.length
  }, [])
  const leech = useLiveQuery(async () => {
    const l = await leechCards()
    return l.words.length + l.sentences.length
  }, [])

  useEffect(() => {
    getDailyCounts({ deckId: deckId || undefined }).then(setCounts)
    getDailyCounts({ deckId: deckId || undefined, extra: true }).then((c) => setExtraLeft(c.newWordsLeft + c.newSentencesLeft))
  }, [deckId, decks, settings.newWordsPerDay, settings.newSentencesPerDay, settings.dailyMinutes])

  if (decks && decks.length === 0) {
    return (
      <>
        <PageHeader title="Học" />
        <EmptyState mascot="study_laptop" title="Chưa có bộ dữ liệu nào">
          Bật một bộ trong{' '}
          <Link className="font-medium text-brand-600 hover:underline" to="/settings/decks">
            Cài đặt → Bộ dữ liệu
          </Link>{' '}
          để bắt đầu.
        </EmptyState>
      </>
    )
  }

  const due = counts ? counts.dueWords + counts.dueSentences : 0
  const fresh = counts ? counts.newWordsLeft + counts.newSentencesLeft : 0
  // Bộ hệ thống “Câu ví dụ của từ” không hiện: thẻ câu đi kèm học theo bộ của từ
  const enabled = (decks ?? []).filter((d) => d.enabled && !isCompanionDeck(d.id))
  const goal = counts?.goal
  const comeback = !!counts?.comeback
  const studiedMin = goal ? Math.floor(goal.studiedSec / 60) : 0

  return (
    <>
      <PageHeader title="Học" subtitle="Phiên học hằng ngày trộn thẻ cần ôn và thẻ mới, mỗi thẻ một dạng bài theo bậc của nó." />

      <Card className="mb-5">
        <label className="mb-1 block text-sm font-medium text-ink-500" htmlFor="deck">
          Học từ
        </label>
        <select id="deck" className={cx(selectClass, 'w-full')} value={deckId} onChange={(e) => setDeckId(e.target.value)}>
          <option value="">Tất cả bộ đang bật</option>
          {enabled.map((d) => (
            <option key={d.id} value={d.id}>
              {/* Bộ người dùng (vd. hai bộ “default”) có thể trùng tên giữa bộ từ và bộ câu → ghi rõ loại */}
              {d.source === 'user' ? `${d.title} · ${d.kind === 'words' ? 'từ' : 'câu'}` : d.title}
            </option>
          ))}
        </select>

        {goal && (
          <p className={cx('mt-4 flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold', goal.reached ? 'border-[1.5px] border-edge bg-jade-300 text-ink-950' : 'bg-ink-100 text-ink-700 dark:bg-ink-800 dark:text-ink-200')}>
            {goal.reached && <Check className="size-4 shrink-0" strokeWidth={3} aria-hidden />}
            {goal.reached
              ? `Đã đạt mục tiêu hôm nay: ${studiedMin}/${settings.dailyMinutes} phút`
              : `Hôm nay: ${studiedMin}/${settings.dailyMinutes} phút, còn khoảng ${Math.ceil(goal.remainingSec / 60)} phút`}
          </p>
        )}

        {counts && <StudyNote counts={counts} due={due} perDay={settings.newWordsPerDay} />}

        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="rounded-2xl border-[1.5px] border-edge bg-brand-100 p-4 dark:bg-brand-500/15">
            <p className="flex items-center gap-1.5 text-sm font-semibold text-ink-700 dark:text-ink-300">
              <RotateCcw className="size-4" /> {comeback ? 'Ôn hôm nay' : 'Cần ôn'}
            </p>
            {/* Quay lại nhẹ nhàng: chỉ hiện phần ôn hôm nay, không dọa bằng cả đống tồn */}
            <p className="mt-1 font-display text-6xl leading-none tabular-nums">{comeback ? counts.plan.due : due}</p>
            {counts && (
              <p className="mt-2 text-xs font-medium text-ink-600 dark:text-ink-400">
                {comeback ? `còn ${due - counts.plan.due} thẻ để những ngày sau` : `${counts.dueWords} từ · ${counts.dueSentences} câu`}
              </p>
            )}
          </div>
          <div className="rounded-2xl border-[1.5px] border-edge bg-sun-200 p-4 dark:bg-sun-500/15">
            <p className="flex items-center gap-1.5 text-sm font-semibold text-ink-700 dark:text-ink-300">
              <Sparkles className="size-4" /> Mới (tối đa)
            </p>
            <p className="mt-1 font-display text-6xl leading-none tabular-nums">{fresh}</p>
            {counts && (
              <p className="mt-2 text-xs font-medium text-ink-600 dark:text-ink-400">
                {comeback ? (
                  'Tạm nghỉ để ôn bài cũ trước'
                ) : (
                  <>
                    {counts.newWordsLeft} từ · {counts.newSentencesLeft} câu
                    <span className="block">đã học {counts.newWordsToday}/{counts.newWordsCap} từ hôm nay</span>
                  </>
                )}
              </p>
            )}
          </div>
        </div>

        {counts && due + fresh === 0 ? (
          <div className="mt-5 rounded-2xl border-[1.5px] border-edge bg-jade-300 p-4 text-center text-ink-950 dark:bg-jade-500/20 dark:text-jade-100">
            <p className="font-display text-xl">Đã ôn hết thẻ đến hạn</p>
            <p className="mt-1 text-sm font-medium">
              Hôm nay đã học {counts.newWordsToday} từ và {counts.newSentencesToday} câu mới, đủ mức tối đa mỗi ngày.
            </p>
            {extraLeft ? (
              <Link to={`/learn/session?extra=1${deckId ? `&deck=${encodeURIComponent(deckId)}` : ''}`}>
                <Button className="mt-3">
                  <Sparkles className="size-4" /> Học thêm thẻ mới
                </Button>
              </Link>
            ) : (
              extraLeft === 0 && <p className="mt-2 text-sm">Đã hết bài phù hợp: {deckId ? 'bộ này' : 'các bộ đang bật'} không còn từ mới.</p>
            )}
          </div>
        ) : (
          <Link to={`/learn/session${deckId ? `?deck=${encodeURIComponent(deckId)}` : ''}`}>
            <Button className="mt-5 w-full rounded-[1.25rem] py-4 text-xl [--press:5px]" disabled={!counts}>
              <Play className="size-5 fill-current" /> {goal?.reached ? 'Học tiếp' : 'Bắt đầu học'}
            </Button>
            {counts && counts.plan.minutes > 0 && (
              <span className="mt-2 block text-center text-xs text-ink-500">
                Khoảng {counts.plan.minutes} phút
                {goal?.reached ? ' học thêm' : ''}
                {counts.plan.due + counts.plan.newWords + counts.plan.newSentences < due + fresh &&
                  ` · ${counts.plan.due + counts.plan.newWords + counts.plan.newSentences} thẻ phiên này, phần còn lại để sau`}
              </span>
            )}
          </Link>
        )}
        {deckId && (
          <p className="mt-2 text-center text-xs text-ink-500">
            Học theo bộ: lấy tối đa {settings.newWordsPerDay} từ và {settings.newSentencesPerDay} câu mới của riêng bộ này, theo tần suất từ cao xuống thấp.
          </p>
        )}
      </Card>

      {/* Học theo chủ đề: mở lại đúng lựa chọn gần nhất */}
      <section className="mb-5">
        <h2 className="mb-2.5 font-display text-xl">Học theo chủ đề</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <ModeRow to="/learn/topics" icon={<LayoutGrid className="size-5" />} tone="amber" title="Khám phá 19 chủ đề" sub="Chọn ngôn ngữ, cấp độ và chủ đề để học từ mới" />
          {settings.topicChoice?.theme && (
            <Link
              to={topicDetailHref({ theme: settings.topicChoice.theme, language: settings.topicChoice.language, level: settings.topicChoice.level })}
              className="pressable flex items-center gap-3.5 rounded-[1.25rem] bg-white px-4 py-3.5 hover:-translate-y-0.5 dark:bg-ink-900"
            >
              <ThemeIcon theme={settings.topicChoice.theme} />
              <span className="min-w-0 flex-1">
                <span className="block text-xs font-semibold text-ink-500">Tiếp tục chủ đề</span>
                <span className="block truncate font-bold">{themeById(settings.topicChoice.theme).title}</span>
                <span className="block text-sm text-ink-600 dark:text-ink-400">
                  {settings.topicChoice.language === 'zh' ? 'Tiếng Trung' : 'Tiếng Anh'}
                  {settings.topicChoice.level && ` · ${settings.topicChoice.level}`}
                </span>
              </span>
              <ChevronRight className="size-5 shrink-0 text-ink-500" aria-hidden />
            </Link>
          )}
        </div>
      </section>

      {(leech || starred) ? (
        <ModeGroup title="Ôn có chủ đích">
          {!!leech && (
            <ModeRow to="/learn/session?mode=leech" icon={<Flame className="size-5" />} tone="seal" title={`Ôn thẻ hay quên (${leech})`} sub={`Luyện riêng những thẻ bạn quên từ ${LEECH_LAPSES} lần trở lên`} />
          )}
          {!!starred && (
            <ModeRow to="/learn/session?mode=starred" icon={<Star className="size-5" />} tone="amber" title={`Ôn từ đã ghim (${starred})`} sub="Ôn riêng những từ bạn tự chọn, vd. trước khi đi thi" />
          )}
        </ModeGroup>
      ) : null}

      {hasZh ? <JourneyCard /> : null}

      <ModeGroup title="Trò chơi nhanh">
        <ModeRow to="/learn/match" icon={<Puzzle className="size-5" />} tone="jade" title="Ghép cặp" sub="Ghép từ với nghĩa, đếm giờ, phá kỷ lục" />
        <ModeRow to="/learn/hangman" icon={<Cat className="size-5" />} tone="amber" title="Mèo leo thang" sub="Tiếng Anh · nhìn nghĩa, đánh vần trước khi thang gãy" />
        <ModeRow to="/learn/writing" icon={<PenLine className="size-5" />} tone="seal" title="Luyện viết chữ Hán" sub="Tiếng Trung · nhìn nghĩa, tự viết tay chữ Hán hoặc cả câu" />
      </ModeGroup>

      <ModeGroup title="Luyện nghe nói">
        <ModeRow to="/learn/hands-free" icon={<Headphones className="size-5" />} tone="amber" title="Nghe rảnh tay" sub="Câu → dừng tự dịch → nghĩa → câu chậm" />
        <ModeRow to="/learn/dictation" icon={<Ear className="size-5" />} tone="brand" title="Chép chính tả" sub="Nghe bài theo cấp HSK, A1–C2 rồi gõ lại từng câu" />
        <ModeRow to="/learn/free-speaking" icon={<Mic className="size-5" />} tone="seal" title="Nói tự do với AI" sub="Tự đặt câu với từ vừa học, AI sửa ngữ pháp" />
      </ModeGroup>

      <p className="mb-5 text-sm text-ink-500">
        Mục tiêu mỗi ngày: {settings.dailyMinutes} phút, tối đa {settings.newWordsPerDay} từ và {settings.newSentencesPerDay} câu mới.{' '}
        <Link to="/settings#study" className="font-medium text-brand-700 hover:underline dark:text-brand-300">
          Đổi mục tiêu
        </Link>
        {' · '}
        <Link to="/learn/placement" className="inline-flex items-center gap-1 font-medium text-brand-700 hover:underline dark:text-brand-300">
          <ClipboardCheck className="size-3.5" aria-hidden />
          {settings.placementAt ? 'Làm lại kiểm tra trình độ' : 'Kiểm tra trình độ'}
        </Link>
      </p>

      {/* Phím tắt chỉ có ích khi có bàn phím */}
      <Card className="hidden md:block">
        <h2 className="mb-3 flex items-center gap-2 font-semibold">
          <Keyboard className="size-5 text-brand-500" /> Phím tắt
        </h2>
        <ul className="grid gap-2 text-sm text-ink-600 sm:grid-cols-2 dark:text-ink-300">
          <li><Kbd>1</Kbd>–<Kbd>4</Kbd> chọn đáp án / chấm Quên–Khó–Được–Dễ</li>
          <li><Kbd>Space</Kbd> lật thẻ, tiếp tục, chấp nhận mức gợi ý</li>
          <li><Kbd>R</Kbd> nghe lại</li>
          <li><Kbd>Enter</Kbd> kiểm tra câu trả lời đã gõ</li>
          <li><Kbd>M</Kbd> bật/tắt micro · <Kbd>H</Kbd> gợi ý khi nói</li>
        </ul>
      </Card>
    </>
  )
}

/** Giải thích vì sao hôm nay ít/không có từ mới: quay lại sau khi nghỉ, đang tăng dần lại, hoặc ôn đã chiếm hết giờ. */
function StudyNote({ counts, due, perDay }: { counts: DailyCounts; due: number; perDay: number }) {
  let title = ''
  let body = ''
  if (counts.comeback) {
    title = 'Chào mừng bạn quay lại!'
    body = `Bài ôn dồn lại ${due} thẻ. Hôm nay mình chỉ ôn ${counts.plan.due} thẻ dễ quên nhất, khoảng ${counts.plan.minutes} phút; phần còn lại chia cho những ngày sau. Tạm nghỉ từ mới để ôn lại từ cũ trước nhé.`
    if (counts.reviewedSinceReturn > 0) body = `Bạn đã ôn ${counts.reviewedSinceReturn} thẻ kể từ khi quay lại, tiếp tục nhé! ${body}`
  } else if (counts.newWordsCap < perDay) {
    title = 'Đã ôn xong phần tồn'
    body = `Từ mới quay lại từ từ: hôm nay tối đa ${counts.newWordsCap} từ, vài ngày nữa về lại ${perDay} từ mỗi ngày.`
  } else if (!counts.goal.reached && counts.plan.due > 0 && counts.plan.newWords === 0 && counts.newWordsLeft > 0) {
    body = 'Bài ôn đã chiếm hết thời gian hôm nay nên chưa có từ mới. Ôn xong mà muốn học tiếp thì bấm “Học tiếp”.'
  }
  if (!body) return null
  return (
    <div className="mt-4 rounded-xl border-[1.5px] border-edge bg-sun-100 px-3 py-2.5 text-sm text-ink-800 dark:bg-sun-500/10 dark:text-sun-100">
      {title && <p className="font-semibold">{title}</p>}
      <p>{body}</p>
    </div>
  )
}

/** Hành trình: thẻ lớn riêng, hiện tiến độ để có cớ quay lại đi tiếp */
function JourneyCard() {
  const level = loadLevel()
  const progress = loadProgress(level)
  const front = frontier(progress)
  const stars = Object.values(progress).reduce((a, b) => a + b, 0)
  const started = Object.keys(progress).length > 0
  return (
    <section className="mb-5">
      <Link to="/learn/journey" className="pressable flex items-center gap-4 rounded-[1.375rem] bg-seal-100 px-5 py-4 hover:-translate-y-0.5 dark:bg-seal-500/15">
        <Mascot name="happy" motion="float" className="w-20 shrink-0" />
        <span className="min-w-0 flex-1">
          <span className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-seal-700 uppercase dark:text-seal-300">
            <MapIcon className="size-3.5" aria-hidden /> Hành trình chữ Hán
          </span>
          <span className="block font-display text-xl leading-tight">
            {started ? `${level.replace('HSK', 'HSK ')} · Vùng ${front.region + 1}/${THEMES.length} · ${THEMES[front.region].title}` : 'Lên đường cùng mèo'}
          </span>
          <span className="block text-sm text-ink-600 dark:text-ink-400">
            {started ? `${stars} ★ · nghe thanh điệu, nối chữ, đánh trùm` : 'Chọn cấp HSK, đi 19 vùng: xem thẻ, nghe thanh điệu, nối chữ, đánh trùm.'}
          </span>
        </span>
        <ChevronRight className="size-5 shrink-0 text-ink-500" aria-hidden />
      </Link>
    </section>
  )
}

function ModeGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-5">
      <h2 className="mb-2.5 font-display text-xl">{title}</h2>
      <div className="grid gap-3 sm:grid-cols-2">{children}</div>
    </section>
  )
}

const TONE = {
  brand: 'bg-brand-200',
  seal: 'bg-seal-200',
  amber: 'bg-sun-300',
  jade: 'bg-jade-300',
}

function ModeRow({ to, icon, title, sub, tone = 'brand' }: { to: string; icon: React.ReactNode; title: string; sub: string; tone?: keyof typeof TONE }) {
  return (
    <Link to={to} className="pressable flex items-center gap-3.5 rounded-[1.25rem] bg-white px-4 py-3.5 hover:-translate-y-0.5 dark:bg-ink-900">
      <span className={cx('grid size-11 shrink-0 -rotate-3 place-items-center rounded-xl border-[1.5px] border-edge text-ink-950', TONE[tone])}>{icon}</span>
      <span className="min-w-0 flex-1">
        <span className="block font-bold">{title}</span>
        <span className="block text-sm text-ink-600 dark:text-ink-400">{sub}</span>
      </span>
      <ChevronRight className="size-5 shrink-0 text-ink-500" aria-hidden />
    </Link>
  )
}
