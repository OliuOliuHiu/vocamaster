import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { BookOpen, ChevronRight, Cloud, Database, GraduationCap, HardDriveDownload, KeyRound, Languages, Mic, Monitor, Moon, Palette, Scale, Share2, Sun, Trash2, Volume2 } from 'lucide-react'
import { db } from '@/db/db'
import { saveSettings, useSettings, type AppSettings } from '@/lib/settings'
import { applyTheme, getTheme, type Theme } from '@/lib/theme'
import { isRoboticVoice, listVoices, speak } from '@/lib/speech'
import type { Language } from '@/db/types'
import { newCardsForMinutes } from '@/features/study/time'
import { ChineseText } from '@/components/ChineseText'
import { ReminderSettings } from '@/features/reminder/ReminderSettings'
import { Button, Card, PageHeader, cx, inputClass } from '@/components/ui'
import { SyncPanel } from '@/sync/SyncPanel'

function LinkRow({ to, icon: Icon, title, sub }: { to: string; icon: typeof Database; title: string; sub: string }) {
  return (
    <Link to={to} className="block">
      <Card className="group flex items-center gap-4 p-4 transition duration-200 hover:shadow-lift hover:ring-ink-300 dark:hover:ring-ink-700">
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100 dark:bg-brand-500/10 dark:text-brand-300 dark:ring-brand-500/20">
          <Icon className="size-5" />
        </span>
        <div className="flex-1">
          <p className="font-semibold">{title}</p>
          <p className="text-sm text-ink-500">{sub}</p>
        </div>
        <ChevronRight className="size-5 text-ink-400 transition group-hover:translate-x-0.5 group-hover:text-ink-700 dark:group-hover:text-ink-200" />
      </Card>
    </Link>
  )
}

function Section({ icon: Icon, title, children, id }: { icon: typeof Database; title: string; children: React.ReactNode; id?: string }) {
  return (
    <section id={id} className="scroll-mt-20">
      <Card className="space-y-4">
        <h2 className="flex items-center gap-2 font-semibold">
          <Icon className="size-5 text-brand-500" /> {title}
        </h2>
        {children}
      </Card>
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

function NumberField({ label, value, onChange }: { label: string; value: number; onChange: (v: number) => void }) {
  return (
    <label className="text-sm text-ink-500">
      {label}
      <input type="number" min={0} max={100} className={cx(inputClass, 'mt-1 py-2')} value={value} onChange={(e) => onChange(Math.max(0, Math.min(100, Number(e.target.value) || 0)))} />
    </label>
  )
}

export default function SettingsPage() {
  const s = useSettings()
  const set = (patch: Partial<AppSettings>) => saveSettings(patch)
  const [theme, setTheme] = useState<Theme>(getTheme())
  const [danger, setDanger] = useState({ open: false, confirm: '' })
  const { hash } = useLocation()
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ block: 'start' })
  }, [hash])
  const pct = (v: number) => `${Math.round(v * 100)}%`

  return (
    <>
      <PageHeader title="Cài đặt" />
      <div className="space-y-4">
        <Section icon={Cloud} title="Đồng bộ giữa các thiết bị" id="sync">
          <SyncPanel />
        </Section>
        <LinkRow to="/settings/decks" icon={Database} title="Bộ dữ liệu" sub="Bật/tắt bộ từ theo cấp, câu tình huống, bộ của tôi" />
        <LinkRow to="/settings/api-keys" icon={KeyRound} title="API key" sub="Claude (AI tự điền), Unsplash, Pexels, Pixabay (tìm ảnh)" />
        <LinkRow to="/settings/backup" icon={HardDriveDownload} title="Sao lưu và nhập/xuất" sub="Sao lưu JSON (kèm ảnh), xuất CSV cho Anki, nhập danh sách từ" />

        <Section icon={GraduationCap} title="Học tập" id="study">
          <div>
            <p className="mb-2 text-sm">Mỗi ngày học bao lâu?</p>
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
              Hiện tại: {s.dailyMinutes} phút, gồm cả ôn bài cũ và bài mới; tối đa {s.newWordsPerDay} từ mới (kèm câu ví dụ) và {s.newSentencesPerDay} câu mới mỗi ngày. Bài ôn nhiều thì bớt bài mới.
            </p>
          </div>
          <Toggle label="Âm thanh khi đúng / sai" checked={s.soundEffects} onChange={(v) => set({ soundEffects: v })} />
          <Toggle label="Emoji minh họa cạnh từ" hint="Emoji được gán tự động, đôi khi lạc nghĩa." checked={s.showEmoji} onChange={(v) => set({ showEmoji: v })} />

          <details className="group rounded-xl bg-ink-50 ring-1 ring-ink-200/70 dark:bg-ink-800/40 dark:ring-ink-800">
            <summary className="flex cursor-pointer list-none items-center justify-between px-3 py-2.5 text-sm font-medium [&::-webkit-details-marker]:hidden">
              Nâng cao
              <ChevronRight className="size-4 text-ink-400 transition group-open:rotate-90" aria-hidden />
            </summary>
            <div className="space-y-4 border-t border-ink-200/70 px-3 pt-3 pb-4 dark:border-ink-800">
              <NumberField label="Mục tiêu tự đặt (phút)" value={s.dailyMinutes} onChange={(v) => set({ dailyMinutes: Math.max(1, v) })} />
              <div className="grid grid-cols-2 gap-3">
                <NumberField label="Từ mới mỗi ngày" value={s.newWordsPerDay} onChange={(v) => set({ newWordsPerDay: v })} />
                <NumberField label="Câu mới mỗi ngày" value={s.newSentencesPerDay} onChange={(v) => set({ newSentencesPerDay: v })} />
              </div>
              <p className="-mt-2 text-xs text-ink-500">Giới hạn thẻ mới để lịch ôn những ngày sau không bị dồn.</p>
              <Slider label="Tỉ lệ thẻ từ trong phiên học" value={s.wordRatio} min={0.2} max={0.8} step={0.1} format={(v) => `${pct(v)} từ · ${pct(1 - v)} câu`} onChange={(v) => set({ wordRatio: v })} />
              <Slider
                label="Mức nhớ mong muốn"
                value={s.desiredRetention}
                min={0.8}
                max={0.97}
                step={0.01}
                format={pct}
                onChange={(v) => set({ desiredRetention: v })}
                hint="Cao hơn = ôn thường xuyên hơn, nhớ chắc hơn. 90% là cân bằng tốt (thuật toán FSRS)."
              />
            </div>
          </details>
        </Section>

        <ReminderSettings />

        <Section icon={Volume2} title="Giọng đọc">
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
            hint="Người mới nên để khoảng 80–85% để nghe rõ thanh điệu."
          />
          <Toggle label="Tự động phát âm khi hiện thẻ" checked={s.autoPlayAudio} onChange={(v) => set({ autoPlayAudio: v })} />
        </Section>

        <Section icon={Mic} title="Bài nói">
          <Slider label="Ngưỡng điểm đạt" value={s.speakingThreshold} min={0.6} max={0.95} step={0.05} format={pct} onChange={(v) => set({ speakingThreshold: v })} />
          <Toggle label="Bắt nói lại khi chưa đạt (tối đa 3 lần)" checked={s.forceRetry} onChange={(v) => set({ forceRetry: v })} />
        </Section>

        <Section icon={Languages} title="Hiển thị tiếng Trung">
          <p className="text-center text-3xl">
            <ChineseText text="我觉得还可以" />
          </p>
          <Toggle label="Pinyin trên chữ" checked={s.showPinyin} onChange={(v) => set({ showPinyin: v })} />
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
            <span className="mt-1 block text-xs text-ink-500">
              Gặp chữ mới thì tập tô theo nét, sau đó có lúc tự viết lại. Viết bao nhiêu lần tùy bạn, thấy đủ thì bấm tiếp tục.
            </span>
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
        </Section>

        <Section icon={Palette} title="Giao diện">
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
        </Section>

        <LinkRow to="/add?tab=guide" icon={Share2} title="Cách bắt câu" sub="Bookmarklet, chia sẻ trên Android, phím tắt iPhone" />
        <LinkRow to="/settings/sources" icon={Scale} title="Nguồn dữ liệu và giấy phép" sub="CEFR-J, Octanove, HSK, Tatoeba, CC-CEDICT, CVDICT, ảnh" />
        <LinkRow to="/guide" icon={BookOpen} title="Hướng dẫn sử dụng" sub="App này hoạt động thế nào, học mỗi ngày ra sao" />

        <Card className="space-y-3 ring-rose-200 dark:ring-rose-500/30">
          <h2 className="flex items-center gap-2 font-semibold text-rose-700 dark:text-rose-300">
            <Trash2 className="size-5" /> Xóa toàn bộ dữ liệu
          </h2>
          <p className="text-sm text-ink-500">Xóa mọi từ, câu, tiến độ học, ảnh, API key và cài đặt trên trình duyệt này. Không thể hoàn tác — hãy sao lưu trước. Nếu đang đăng nhập đồng bộ, dữ liệu của tài khoản sẽ tự tải lại về máy này.</p>
          {!danger.open ? (
            <Button variant="ghost" className="text-rose-600" onClick={() => setDanger({ open: true, confirm: '' })}>
              Tôi muốn xóa toàn bộ dữ liệu…
            </Button>
          ) : (
            <div className="space-y-2">
              <label className="block text-sm">
                Gõ <strong>XÓA</strong> để xác nhận
                <input className={cx(inputClass, 'mt-1 py-2')} value={danger.confirm} onChange={(e) => setDanger({ open: true, confirm: e.target.value })} autoFocus />
              </label>
              <div className="flex gap-2">
                <Button
                  variant="danger"
                  disabled={danger.confirm.trim().toUpperCase() !== 'XÓA'}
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
                <Button variant="ghost" onClick={() => setDanger({ open: false, confirm: '' })}>
                  Hủy
                </Button>
              </div>
            </div>
          )}
        </Card>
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
