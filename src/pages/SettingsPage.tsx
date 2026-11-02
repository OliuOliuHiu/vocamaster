import { useState } from 'react'
import { Link } from 'react-router'
import { BookOpen, ChevronRight, Database, GraduationCap, HardDriveDownload, KeyRound, Languages, Mic, Monitor, Moon, Palette, Scale, Share2, Sun, Trash2, Volume2 } from 'lucide-react'
import { db } from '@/db/db'
import { saveSettings, useSettings, type AppSettings } from '@/lib/settings'
import { applyTheme, getTheme, type Theme } from '@/lib/theme'
import { speak } from '@/lib/speech'
import { ChineseText } from '@/components/ChineseText'
import { Button, Card, PageHeader, cx, inputClass } from '@/components/ui'

function LinkRow({ to, icon: Icon, title, sub }: { to: string; icon: typeof Database; title: string; sub: string }) {
  return (
    <Link to={to} className="block">
      <Card className="flex items-center gap-4 p-4 transition hover:ring-indigo-300">
        <Icon className="size-6 text-indigo-500" />
        <div className="flex-1">
          <p className="font-semibold">{title}</p>
          <p className="text-sm text-slate-500">{sub}</p>
        </div>
        <ChevronRight className="size-5 text-slate-400" />
      </Card>
    </Link>
  )
}

function Section({ icon: Icon, title, children }: { icon: typeof Database; title: string; children: React.ReactNode }) {
  return (
    <Card className="space-y-4">
      <h2 className="flex items-center gap-2 font-semibold">
        <Icon className="size-5 text-indigo-500" /> {title}
      </h2>
      {children}
    </Card>
  )
}

function Toggle({ label, checked, onChange, hint }: { label: string; checked: boolean; onChange: (v: boolean) => void; hint?: string }) {
  return (
    <label className="flex items-center justify-between gap-3 text-sm">
      <span>
        {label}
        {hint && <span className="block text-xs text-slate-500">{hint}</span>}
      </span>
      <input type="checkbox" className="size-5 shrink-0 accent-indigo-500" checked={checked} onChange={(e) => onChange(e.target.checked)} />
    </label>
  )
}

function Slider({ label, value, min, max, step, format, onChange, hint }: { label: string; value: number; min: number; max: number; step: number; format: (v: number) => string; onChange: (v: number) => void; hint?: string }) {
  return (
    <label className="block text-sm">
      <span className="flex justify-between">
        {label} <strong className="tabular-nums">{format(value)}</strong>
      </span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} className="mt-1 w-full accent-indigo-500" />
      {hint && <span className="block text-xs text-slate-500">{hint}</span>}
    </label>
  )
}

function NumberField({ label, value, onChange }: { label: string; value: number; onChange: (v: number) => void }) {
  return (
    <label className="text-sm text-slate-500">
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
  const pct = (v: number) => `${Math.round(v * 100)}%`

  return (
    <>
      <PageHeader title="Cài đặt" />
      <div className="space-y-4">
        <LinkRow to="/cai-dat/du-lieu" icon={Database} title="Bộ dữ liệu" sub="Bật/tắt bộ từ theo cấp, câu tình huống, bộ của tôi" />
        <LinkRow to="/cai-dat/api" icon={KeyRound} title="API key" sub="Claude (AI tự điền), Unsplash, Pexels, Pixabay (tìm ảnh)" />
        <LinkRow to="/cai-dat/sao-luu" icon={HardDriveDownload} title="Sao lưu và nhập/xuất" sub="Sao lưu JSON (kèm ảnh), xuất CSV cho Anki, nhập danh sách từ" />

        <Section icon={GraduationCap} title="Học tập">
          <div className="grid grid-cols-2 gap-3">
            <NumberField label="Từ mới mỗi ngày" value={s.newWordsPerDay} onChange={(v) => set({ newWordsPerDay: v })} />
            <NumberField label="Câu mới mỗi ngày" value={s.newSentencesPerDay} onChange={(v) => set({ newSentencesPerDay: v })} />
          </div>
          <Slider label="Tỉ lệ thẻ từ trong phiên học" value={s.wordRatio} min={0.2} max={0.8} step={0.1} format={(v) => `${pct(v)} từ · ${pct(1 - v)} câu`} onChange={(v) => set({ wordRatio: v })} />
          <Slider
            label="Mức nhớ mong muốn (FSRS)"
            value={s.desiredRetention}
            min={0.8}
            max={0.97}
            step={0.01}
            format={pct}
            onChange={(v) => set({ desiredRetention: v })}
            hint="Cao hơn = ôn thường xuyên hơn, nhớ chắc hơn. 90% là cân bằng tốt."
          />
          <Toggle label="Âm thanh khi đúng / sai" checked={s.soundEffects} onChange={(v) => set({ soundEffects: v })} />
        </Section>

        <Section icon={Volume2} title="Giọng đọc">
          <label className="flex items-center justify-between text-sm">
            Giọng tiếng Anh
            <select className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 dark:border-slate-700 dark:bg-slate-900" value={s.enVoice} onChange={(e) => set({ enVoice: e.target.value as 'en-US' | 'en-GB' })}>
              <option value="en-US">Anh – Mỹ</option>
              <option value="en-GB">Anh – Anh</option>
            </select>
          </label>
          <Slider label="Tốc độ đọc" value={s.speechRate} min={0.6} max={1.3} step={0.05} format={(v) => `${v.toFixed(2)}×`} onChange={(v) => set({ speechRate: v })} />
          <div className="flex flex-wrap gap-2">
            <Button variant="ghost" className="px-3 py-1.5 text-sm" onClick={() => speak("How's it going? Let's grab something to eat.", 'en', { rate: s.speechRate, enVoice: s.enVoice })}>
              <Volume2 className="size-4" /> Nghe thử tiếng Anh
            </Button>
            <Button variant="ghost" className="px-3 py-1.5 text-sm" onClick={() => speak('你先忙吧，我等会儿再找你。', 'zh', { rate: s.speechRate })}>
              <Volume2 className="size-4" /> Nghe thử tiếng Trung
            </Button>
          </div>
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
          <Toggle label="Màu thanh điệu" hint="1 đỏ · 2 cam · 3 xanh lá · 4 xanh dương · nhẹ xám" checked={s.toneColors} onChange={(v) => set({ toneColors: v })} />
          <Toggle label="Âm Hán Việt" checked={s.showHanViet} onChange={(v) => set({ showHanViet: v })} />
          <label className="flex items-center justify-between gap-3 text-sm">
            Phân cấp trong Kho theo
            <select className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 dark:border-slate-700 dark:bg-slate-900" value={s.hskSystem} onChange={(e) => set({ hskSystem: e.target.value as '3.0' | '2.0' })}>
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
                  theme === value ? 'border-indigo-500 bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300' : 'border-slate-200 dark:border-slate-700',
                )}
              >
                <Icon className="size-5" /> {label}
              </button>
            ))}
          </div>
        </Section>

        <LinkRow to="/them?tab=huong-dan" icon={Share2} title="Cách bắt câu" sub="Bookmarklet, chia sẻ trên Android, phím tắt iPhone" />
        <LinkRow to="/cai-dat/nguon" icon={Scale} title="Nguồn dữ liệu và giấy phép" sub="CEFR-J, Octanove, HSK, Tatoeba, CC-CEDICT, CVDICT, ảnh" />
        <LinkRow to="/huong-dan" icon={BookOpen} title="Hướng dẫn sử dụng" sub="App này hoạt động thế nào, học mỗi ngày ra sao" />

        <Card className="space-y-3 ring-rose-200 dark:ring-rose-500/30">
          <h2 className="flex items-center gap-2 font-semibold text-rose-700 dark:text-rose-300">
            <Trash2 className="size-5" /> Xóa toàn bộ dữ liệu
          </h2>
          <p className="text-sm text-slate-500">Xóa mọi từ, câu, tiến độ học, ảnh, API key và cài đặt trên trình duyệt này. Không thể hoàn tác — hãy sao lưu trước.</p>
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
