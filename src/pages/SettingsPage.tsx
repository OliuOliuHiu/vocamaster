import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { BellRing, BookOpen, ChevronRight, Cloud, Database, GraduationCap, HardDriveDownload, KeyRound, Languages, Mic, Monitor, Moon, Palette, Scale, Share2, Sun, Trash2, Volume2 } from 'lucide-react'
import { db } from '@/db/db'
import { saveSettings, useSettings, type AppSettings } from '@/lib/settings'
import { applyTheme, getTheme, type Theme } from '@/lib/theme'
import { isRoboticVoice, listVoices, speak } from '@/lib/speech'
import type { Language } from '@/db/types'
import { newCardsForMinutes } from '@/features/study/time'
import { parseBoundedInt } from '@/lib/numberInput'
import { ChineseText } from '@/components/ChineseText'
import { ReminderSettings } from '@/features/reminder/ReminderSettings'
import { Button, PageHeader, cx, inputClass } from '@/components/ui'
import { SyncPanel } from '@/sync/SyncPanel'
import { useSync } from '@/sync/useSync'

type Icon = typeof Database

/** Ô biểu tượng nhỏ ở đầu mỗi dòng */
function RowIcon({ icon: Icon, danger }: { icon: Icon; danger?: boolean }) {
  return (
    <span
      className={cx(
        'grid size-8 shrink-0 place-items-center rounded-lg',
        danger ? 'bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-300' : 'bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-300',
      )}
    >
      <Icon className="size-4" />
    </span>
  )
}

/** Một nhóm dòng chung một khung, như danh sách Cài đặt trên điện thoại */
function Group({ title, children }: { title?: string; children: React.ReactNode }) {
  return (
    <div>
      {title && <h2 className="mb-1.5 px-1 text-xs font-semibold tracking-wide text-ink-500 uppercase">{title}</h2>}
      <div className="divide-y divide-ink-100 overflow-hidden rounded-[1.375rem] border-[1.5px] border-edge bg-white shadow-card dark:divide-ink-800 dark:bg-ink-900">{children}</div>
    </div>
  )
}

/** Dòng mở sang trang khác */
function LinkRow({ to, icon, title, value }: { to: string; icon: Icon; title: string; value?: string }) {
  return (
    <Link to={to} className="group flex items-center gap-3 px-4 py-3 transition hover:bg-ink-50 dark:hover:bg-ink-800/50">
      <RowIcon icon={icon} />
      <span className="flex-1 font-medium">{title}</span>
      {value && <span className="truncate text-sm text-ink-500">{value}</span>}
      <ChevronRight className="size-4 shrink-0 text-ink-400 transition group-hover:translate-x-0.5" />
    </Link>
  )
}

/**
 * Dòng bấm để mở/đóng phần cài đặt ngay tại chỗ. Bên phải ghi giá trị đang chọn để khỏi phải mở ra xem.
 * Đường dẫn có #id (vd. /settings#study) thì mở sẵn và cuộn tới.
 */
function Fold({ id, icon, title, value, danger, children }: { id: string; icon: Icon; title: string; value?: string; danger?: boolean; children: React.ReactNode }) {
  const { hash } = useLocation()
  const [open, setOpen] = useState(hash === `#${id}`)
  useEffect(() => {
    if (hash !== `#${id}`) return
    setOpen(true)
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: 'start' }))
  }, [hash, id])
  return (
    <section id={id} className="scroll-mt-20">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={`${id}-body`}
        className="flex w-full items-center gap-3 px-4 py-3 text-left transition hover:bg-ink-50 dark:hover:bg-ink-800/50"
      >
        <RowIcon icon={icon} danger={danger} />
        <span className={cx('flex-1 font-medium', danger && 'text-rose-700 dark:text-rose-300')}>{title}</span>
        {value && !open && <span className="max-w-[45%] truncate text-sm text-ink-500">{value}</span>}
        <ChevronRight className={cx('size-4 shrink-0 text-ink-400 transition', open && 'rotate-90')} aria-hidden />
      </button>
      {open && (
        <div id={`${id}-body`} className="space-y-4 px-4 pt-1 pb-4">
          {children}
        </div>
      )}
    </section>
  )
}

function Toggle({ label, checked, onChange, hint }: { label: string; checked: boolean; onChange: (v: boolean) => void; hint?: string }) {
  return (
    <label className="flex items-center justify-between gap-3 text-sm">
      <span>
        {label}
        {hint && <span className="block text-xs text-ink-500">{hint}</span>}
      </span>
      <input type="checkbox" className="size-5 shrink-0 accent-brand-500" checked={checked} onChange={(e) => onChange(e.target.checked)} />
    </label>
  )
}

function Slider({ label, value, min, max, step, format, onChange, hint }: { label: string; value: number; min: number; max: number; step: number; format: (v: number) => string; onChange: (v: number) => void; hint?: string }) {
  return (
    <label className="block text-sm">
      <span className="flex justify-between">
        {label} <strong className="tabular-nums">{format(value)}</strong>
      </span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} className="mt-1 w-full accent-brand-500" />
      {hint && <span className="block text-xs text-ink-500">{hint}</span>}
    </label>
  )
}

/**
 * Ô số: giữ chữ đang gõ riêng, chỉ lưu khi là số hợp lệ trong [min, max].
 * Nhờ vậy xoá trắng rồi gõ số mới được (trước đây ô trống bị điền lại ngay, gõ 2 thành 12).
 * Rời ô khi đang trống/sai thì trở lại giá trị đã lưu.
 */
function NumberField({ label, value, onChange, min = 0, max = 100 }: { label: string; value: number; onChange: (v: number) => void; min?: number; max?: number }) {
  const [text, setText] = useState(String(value))
  const [editing, setEditing] = useState(false)
  // Giá trị đổi từ nơi khác (bấm nút 5/10/15/20 phút, đồng bộ) khi không gõ: hiện theo
  useEffect(() => {
    if (!editing) setText(String(value))
  }, [value, editing])
  return (
    <label className="text-sm text-ink-500">
      {label}
      <input
        type="number"
        inputMode="numeric"
        min={min}
        max={max}
        className={cx(inputClass, 'mt-1 py-2')}
        value={text}
        onFocus={() => setEditing(true)}
        onChange={(e) => {
          setText(e.target.value)
          const v = parseBoundedInt(e.target.value, min, max)
          if (v !== null && v !== value) onChange(v)
        }}
        onBlur={() => {
          setEditing(false)
          setText(String(value))
        }}
      />
    </label>
  )
}

/** Tóm tắt trạng thái đồng bộ cho dòng "Đồng bộ" */
function useSyncSummary(): string {
  const { enabled, status } = useSync()
  if (!enabled) return 'Chưa bật'
  if (status.loggedIn === undefined) return ''
  if (!status.loggedIn) return 'Chưa đăng nhập'
  if (status.phase === 'error') return 'Lỗi đồng bộ'
  if (status.phase === 'expired') return 'Tài khoản đồng bộ hết hạn'
  if (status.phase === 'offline') return 'Mất mạng'
  return status.email ?? 'Đã đăng nhập'
}

const THEME_LABEL: Record<Theme, string> = { system: 'Theo máy', light: 'Sáng', dark: 'Tối' }
const HANDWRITING_LABEL: Record<AppSettings['handwriting'], string> = { hsk12: 'Viết HSK 1–2', all: 'Viết mọi cấp', off: 'Không viết' }

export default function SettingsPage() {
  const s = useSettings()
  const set = (patch: Partial<AppSettings>) => saveSettings(patch)
  const [theme, setTheme] = useState<Theme>(getTheme())
  const [confirm, setConfirm] = useState('')
  const syncSummary = useSyncSummary()
  const pct = (v: number) => `${Math.round(v * 100)}%`
  const keyCount = Object.values(s.apiKeys).filter(Boolean).length

  return (
    <>
      <PageHeader title="Cài đặt" />
      <div className="space-y-6">
        <Group>
          <Fold id="sync" icon={Cloud} title="Đồng bộ" value={syncSummary}>
            <SyncPanel />
          </Fold>
        </Group>

        <Group title="Học">
          <Fold id="study" icon={GraduationCap} title="Mục tiêu mỗi ngày" value={`${s.dailyMinutes} phút`}>
            <div>
              <div className="grid grid-cols-4 gap-2" role="group" aria-label="Mục tiêu mỗi ngày (phút)">
                {[5, 10, 15, 20].map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => {
                      const n = newCardsForMinutes(m)
                      set({ dailyMinutes: m, newWordsPerDay: n.words, newSentencesPerDay: n.sentences })
                    }}
                    aria-pressed={s.dailyMinutes === m}
                    className={cx(
                      'rounded-xl py-2.5 text-center text-sm font-medium ring-1 transition',
                      s.dailyMinutes === m ? 'bg-brand-600 text-white ring-brand-600' : 'bg-white ring-ink-200 hover:ring-brand-300 dark:bg-ink-900 dark:ring-ink-700',
                    )}
                  >
                    {m} phút
                  </button>
                ))}
              </div>
              <p className="mt-2 text-xs text-ink-500">
                Gồm cả ôn bài cũ; tối đa {s.newWordsPerDay} từ mới và {s.newSentencesPerDay} câu mới mỗi ngày.
              </p>
            </div>
            <Toggle label="Âm thanh khi đúng / sai" checked={s.soundEffects} onChange={(v) => set({ soundEffects: v })} />
            <Toggle
              label="Tự sang thẻ khi trả lời đúng"
              hint="Chờ 3 giây rồi sang thẻ với mức gợi ý; trong lúc chờ vẫn bấm Quên / Khó được nếu đoán may. Trả lời sai thì luôn chờ bạn tự chọn."
              checked={s.autoAdvance}
              onChange={(v) => set({ autoAdvance: v })}
            />
            <Toggle label="Emoji minh họa cạnh từ" hint="Gán tự động, đôi khi lạc nghĩa." checked={s.showEmoji} onChange={(v) => set({ showEmoji: v })} />
            <Toggle label="Mèo hỗn trong game tiếng Trung" hint="Chơi dở là mèo cà khịa. Tắt để mèo chỉ động viên." checked={s.catSass} onChange={(v) => set({ catSass: v })} />

            <details className="group rounded-xl bg-ink-50 ring-1 ring-ink-200/70 dark:bg-ink-800/40 dark:ring-ink-800">
              <summary className="flex cursor-pointer list-none items-center justify-between px-3 py-2.5 text-sm font-medium [&::-webkit-details-marker]:hidden">
                Nâng cao
                <ChevronRight className="size-4 text-ink-400 transition group-open:rotate-90" aria-hidden />
              </summary>
              <div className="space-y-4 border-t border-ink-200/70 px-3 pt-3 pb-4 dark:border-ink-800">
                <NumberField label="Mục tiêu tự đặt (phút)" value={s.dailyMinutes} min={1} onChange={(v) => set({ dailyMinutes: v })} />
                <div className="grid grid-cols-2 gap-3">
                  <NumberField label="Từ mới mỗi ngày" value={s.newWordsPerDay} onChange={(v) => set({ newWordsPerDay: v })} />
                  <NumberField label="Câu mới mỗi ngày" value={s.newSentencesPerDay} onChange={(v) => set({ newSentencesPerDay: v })} />
                </div>
                <Slider label="Tỉ lệ thẻ từ trong phiên học" value={s.wordRatio} min={0.2} max={0.8} step={0.1} format={(v) => `${pct(v)} từ · ${pct(1 - v)} câu`} onChange={(v) => set({ wordRatio: v })} />
                <Slider
                  label="Mức nhớ mong muốn"
                  value={s.desiredRetention}
                  min={0.8}
                  max={0.97}
                  step={0.01}
                  format={pct}
                  onChange={(v) => set({ desiredRetention: v })}
                  hint="Cao hơn thì ôn dày hơn. 90% là cân bằng tốt."
                />
              </div>
            </details>
          </Fold>

          <Fold id="reminder" icon={BellRing} title="Nhắc học mỗi ngày" value={s.reminder.enabled ? s.reminder.time : 'Tắt'}>
            <ReminderSettings />
          </Fold>

          <Fold id="voice" icon={Volume2} title="Giọng đọc" value={`${s.enVoice === 'en-GB' ? 'Anh – Anh' : 'Anh – Mỹ'} · ${s.speechRate.toFixed(2)}×`}>
            <label className="flex items-center justify-between text-sm">
              Kiểu tiếng Anh
              <select className="rounded-xl border border-ink-200 bg-white px-3 py-1.5 dark:border-ink-700 dark:bg-ink-900" value={s.enVoice} onChange={(e) => set({ enVoice: e.target.value as 'en-US' | 'en-GB' })}>
                <option value="en-US">Anh – Mỹ</option>
                <option value="en-GB">Anh – Anh</option>
              </select>
            </label>
            <VoicePicker language="en" sample="How's it going? Let's grab something to eat." />
            <VoicePicker language="zh" sample="你好，我叫小明。我是中国人。" />
            <Slider label="Tốc độ đọc" value={s.speechRate} min={0.6} max={1.3} step={0.05} format={(v) => `${v.toFixed(2)}×`} onChange={(v) => set({ speechRate: v })} />
            <Slider
              label="Tiếng Trung đọc chậm hơn"
              value={s.zhSpeechRate}
              min={0.6}
              max={1}
              step={0.05}
              format={(v) => (v >= 1 ? 'Như tiếng Anh' : `${Math.round(v * 100)}% tốc độ`)}
              onChange={(v) => set({ zhSpeechRate: v })}
              hint="Người mới nên để 80–85% để nghe rõ thanh điệu."
            />
            <Toggle label="Tự động phát âm khi hiện thẻ" checked={s.autoPlayAudio} onChange={(v) => set({ autoPlayAudio: v })} />
          </Fold>

          <Fold id="speaking" icon={Mic} title="Bài nói" value={`Đạt từ ${pct(s.speakingThreshold)}`}>
            <Slider label="Ngưỡng điểm đạt" value={s.speakingThreshold} min={0.6} max={0.95} step={0.05} format={pct} onChange={(v) => set({ speakingThreshold: v })} />
            <Toggle label="Bắt nói lại khi chưa đạt (tối đa 3 lần)" checked={s.forceRetry} onChange={(v) => set({ forceRetry: v })} />
          </Fold>

          <Fold id="chinese" icon={Languages} title="Tiếng Trung" value={`${s.showPinyin ? 'Pinyin' : 'Ẩn pinyin'} · ${HANDWRITING_LABEL[s.handwriting]}`}>
            <p className="text-center text-3xl">
              <ChineseText text="我觉得还可以" />
            </p>
            <Toggle label="Pinyin trên chữ" checked={s.showPinyin} onChange={(v) => set({ showPinyin: v })} />
            <Toggle label="Phiên âm kiểu Việt (对不起 → tuầy bu chỉ)" hint="Gần đúng, giúp người mới đọc. Thanh 2 = sắc · 3 = hỏi · 4 = huyền." checked={s.showViReading} onChange={(v) => set({ showViReading: v })} />
            <label className="block text-sm">
              Luyện viết tay chữ Hán
              <select
                className="mt-1 block w-full rounded-xl border border-ink-200 bg-white px-3 py-2 dark:border-ink-700 dark:bg-ink-900"
                value={s.handwriting}
                onChange={(e) => set({ handwriting: e.target.value as AppSettings['handwriting'] })}
              >
                <option value="hsk12">HSK 1–2 (nên dùng cho người mới)</option>
                <option value="all">Mọi cấp</option>
                <option value="off">Tắt: chỉ đọc và nói</option>
              </select>
              <span className="mt-1 block text-xs text-ink-500">Gặp chữ mới thì tô theo nét, sau đó tự viết lại.</span>
            </label>
            <Toggle label="Màu thanh điệu" hint="1 đỏ · 2 cam · 3 xanh lá · 4 xanh dương · nhẹ xám" checked={s.toneColors} onChange={(v) => set({ toneColors: v })} />
            <Toggle label="Âm Hán Việt" checked={s.showHanViet} onChange={(v) => set({ showHanViet: v })} />
            <label className="flex items-center justify-between gap-3 text-sm">
              Phân cấp trong Kho theo
              <select className="rounded-xl border border-ink-200 bg-white px-3 py-1.5 dark:border-ink-700 dark:bg-ink-900" value={s.hskSystem} onChange={(e) => set({ hskSystem: e.target.value as '3.0' | '2.0' })}>
                <option value="3.0">HSK 3.0 (mặc định)</option>
                <option value="2.0">HSK 2.0</option>
              </select>
            </label>
          </Fold>
        </Group>

        <Group title="Dữ liệu">
          <LinkRow to="/settings/decks" icon={Database} title="Bộ dữ liệu" />
          <LinkRow to="/settings/api-keys" icon={KeyRound} title="API key" value={keyCount ? `${keyCount} key` : 'Chưa có'} />
          <LinkRow to="/settings/backup" icon={HardDriveDownload} title="Sao lưu và nhập/xuất" />
        </Group>

        <Group title="Khác">
          <Fold id="theme" icon={Palette} title="Giao diện" value={THEME_LABEL[theme]}>
            <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-label="Chế độ sáng/tối">
              {(
                [
                  ['system', 'Theo máy', Monitor],
                  ['light', 'Sáng', Sun],
                  ['dark', 'Tối', Moon],
                ] as const
              ).map(([value, label, Icon]) => (
                <button
                  key={value}
                  role="radio"
                  aria-checked={theme === value}
                  onClick={() => (applyTheme(value), setTheme(value))}
                  className={cx(
                    'flex flex-col items-center gap-1 rounded-2xl border-2 py-3 text-sm font-medium transition',
                    theme === value ? 'border-brand-500 bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-300' : 'border-ink-200 dark:border-ink-700',
                  )}
                >
                  <Icon className="size-5" /> {label}
                </button>
              ))}
            </div>
          </Fold>
          <LinkRow to="/add?tab=guide" icon={Share2} title="Cách bắt câu" />
          <LinkRow to="/guide" icon={BookOpen} title="Hướng dẫn sử dụng" />
          <LinkRow to="/settings/sources" icon={Scale} title="Nguồn dữ liệu và giấy phép" />
        </Group>

        <Group>
          <Fold id="reset" icon={Trash2} title="Xóa toàn bộ dữ liệu" danger>
            <p className="text-sm text-ink-500">
              Xóa mọi dữ liệu trên trình duyệt này, không hoàn tác được. Nên sao lưu trước. Nếu đang đồng bộ, dữ liệu tài khoản sẽ tự tải lại.
            </p>
            <label className="block text-sm">
              Gõ <strong>XÓA</strong> để xác nhận
              <input className={cx(inputClass, 'mt-1 py-2')} value={confirm} onChange={(e) => setConfirm(e.target.value)} />
            </label>
            <Button
              variant="danger"
              disabled={confirm.trim().toUpperCase() !== 'XÓA'}
              onClick={async () => {
                await db.delete()
                try {
                  localStorage.clear()
                } catch {
                  /* bỏ qua */
                }
                window.location.href = '/'
              }}
            >
              Xóa vĩnh viễn
            </Button>
          </Fold>
        </Group>
      </div>
    </>
  )
}

/**
 * Chọn giọng đọc của máy cho một ngôn ngữ, giọng tốt nhất xếp trước.
 * Giọng máy móc (espeak trên Linux…) được ghi chú và có lời khuyên đổi trình duyệt.
 */
function VoicePicker({ language, sample }: { language: Language; sample: string }) {
  const s = useSettings()
  const [voices, setVoices] = useState<SpeechSynthesisVoice[] | null>(null)
  useEffect(() => {
    listVoices(language, s.enVoice).then(setVoices)
  }, [language, s.enVoice])
  const chosen = s.voiceNames[language] ?? ''
  const active = voices?.find((v) => v.name === chosen) ?? voices?.[0]
  const robotic = !!active && isRoboticVoice(active)
  const label = language === 'zh' ? 'Giọng đọc tiếng Trung' : 'Giọng đọc tiếng Anh'
  return (
    <div className="space-y-2">
      <label className="block text-sm">
        {label}
        <select
          className="mt-1 block w-full rounded-xl border border-ink-200 bg-white px-3 py-2 text-sm dark:border-ink-700 dark:bg-ink-900"
          value={chosen}
          onChange={(e) => saveSettings({ voiceNames: { ...s.voiceNames, [language]: e.target.value || undefined } })}
          disabled={!voices?.length}
        >
          <option value="">{voices?.length ? `Tự động (${voices[0].name})` : 'Máy chưa có giọng cho ngôn ngữ này'}</option>
          {(voices ?? []).map((v) => (
            <option key={v.voiceURI} value={v.name}>
              {v.name}
              {isRoboticVoice(v) ? ' — máy móc' : ''}
            </option>
          ))}
        </select>
      </label>
      <Button variant="ghost" className="px-3 py-1.5 text-sm" onClick={() => speak(sample, language, { rate: s.speechRate, enVoice: s.enVoice })} disabled={!voices?.length}>
        <Volume2 className="size-4" /> Nghe thử
      </Button>
      {robotic && <RoboticVoiceHint />}
    </div>
  )
}

function RoboticVoiceHint() {
  return (
    <p className="rounded-xl bg-amber-50 px-3 py-2 text-xs text-amber-900 dark:bg-amber-500/10 dark:text-amber-100">
      Trình duyệt này chỉ có giọng đọc tổng hợp kiểu cũ nên nghe rè, sai thanh điệu. Hãy mở app bằng <strong>Microsoft Edge</strong> hoặc <strong>Google Chrome</strong>: hai trình
      duyệt này có sẵn giọng đọc tự nhiên (vd. “Microsoft Xiaoxiao Online (Natural)”, “Google 普通话”).
    </p>
  )
}
