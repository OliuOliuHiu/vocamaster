import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router'
import { useLiveQuery } from 'dexie-react-hooks'
import { ArrowLeft, Eye, EyeOff, Play, RotateCcw, Square, Users, Volume2 } from 'lucide-react'
import { db } from '@/db/db'
import type { Dialogue } from '@/db/types'
import { speakAndWait, stopSpeaking } from '@/lib/speech'
import { useSettings } from '@/lib/settings'
import { useSpeak } from '@/hooks/useSpeak'
import { SpeechPractice, type SpeechOutcome } from '@/features/speaking/SpeechPractice'
import { InteractiveText } from '@/components/InteractiveText'
import { Badge, Button, Card, PageHeader, cx } from '@/components/ui'

type Phase = 'listen' | 'roleplay' | 'done'

export default function DialoguePage() {
  const id = useParams().id ?? ''
  const dialogue = useLiveQuery(() => db.dialogues.get(id), [id])
  if (dialogue === undefined) return null
  if (!dialogue) return <p className="text-ink-500">Không tìm thấy hội thoại.</p>
  return <DialoguePractice key={dialogue.id} dialogue={dialogue} />
}

function DialoguePractice({ dialogue }: { dialogue: Dialogue }) {
  const settings = useSettings()
  const { say: sayRaw } = useSpeak()
  const lang = dialogue.language
  const say = useCallback((t: string, rate?: number) => sayRaw(t, lang, rate), [sayRaw, lang])
  const speakers = [...new Set(dialogue.lines.map((l) => l.speaker))]

  const [phase, setPhase] = useState<Phase>('listen')
  const [showVi, setShowVi] = useState(true)
  const [playingLine, setPlayingLine] = useState<number | null>(null)
  const [role, setRole] = useState<string | null>(null)
  const [turn, setTurn] = useState(0)
  const [scores, setScores] = useState<Record<number, SpeechOutcome>>({})
  const abort = useRef<AbortController | null>(null)

  const stopAll = () => {
    abort.current?.abort()
    abort.current = null
    stopSpeaking()
    setPlayingLine(null)
  }
  useEffect(() => stopAll, [])

  const playAll = async () => {
    stopAll()
    const ctrl = new AbortController()
    abort.current = ctrl
    for (let i = 0; i < dialogue.lines.length && !ctrl.signal.aborted; i++) {
      setPlayingLine(i)
      await speakAndWait(dialogue.lines[i].text, lang, { rate: settings.speechRate, enVoice: settings.enVoice, signal: ctrl.signal })
      await new Promise((r) => setTimeout(r, 350))
    }
    if (!ctrl.signal.aborted) setPlayingLine(null)
  }

  const startRole = (r: string) => {
    stopAll()
    setRole(r)
    setTurn(0)
    setScores({})
    setPhase('roleplay')
  }

  // Lượt của bên kia: app tự đọc rồi sang lượt tiếp
  useEffect(() => {
    if (phase !== 'roleplay') return
    if (turn >= dialogue.lines.length) {
      setPhase('done')
      return
    }
    const line = dialogue.lines[turn]
    if (line.speaker === role) return
    const ctrl = new AbortController()
    abort.current = ctrl
    setPlayingLine(turn)
    speakAndWait(line.text, lang, { rate: settings.speechRate, enVoice: settings.enVoice, signal: ctrl.signal }).then(() => {
      if (ctrl.signal.aborted) return
      setPlayingLine(null)
      setTimeout(() => !ctrl.signal.aborted && setTurn((t) => t + 1), 400)
    })
    return () => ctrl.abort()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, turn, role])

  const onSpoken = async (i: number, r: SpeechOutcome) => {
    // Không tiện nói: sang lượt sau, không ghi kết quả nói nào
    if (r.unavailable) return setTurn((t) => t + 1)
    setScores((s) => ({ ...s, [i]: r }))
    // Lưu điểm nói để thống kê (không ảnh hưởng lịch ôn)
    await db.reviews.add({
      cardId: `${dialogue.id}#${i}`,
      cardType: 'sentence',
      at: new Date(),
      exercise: 'dialogue',
      rating: null,
      correct: r.passed,
      ladderBefore: 4,
      ladderAfter: 4,
      ...(r.score !== undefined ? { speechScore: r.score } : {}),
    })
    setTurn((t) => t + 1)
  }

  const spoken = Object.values(scores).filter((s) => s.score !== undefined)
  const avg = spoken.length ? spoken.reduce((a, s) => a + (s.score ?? 0), 0) / spoken.length : null
  const visibleLines = phase === 'listen' ? dialogue.lines.length : Math.min(turn + 1, dialogue.lines.length)

  return (
    <>
      <Link to="/learn/dialogues" className="mb-4 inline-flex items-center gap-1 text-sm text-ink-500 hover:text-brand-600">
        <ArrowLeft className="size-4" /> Hội thoại mini
      </Link>
      <PageHeader
        title={dialogue.title}
        subtitle={phase === 'listen' ? 'Bước 1: nghe cả đoạn' : phase === 'roleplay' ? `Bước 2: bạn đóng vai ${role}` : 'Hoàn thành!'}
        actions={
          <Button variant="ghost" onClick={() => setShowVi((v) => !v)} className="text-sm">
            {showVi ? <EyeOff className="size-4" /> : <Eye className="size-4" />} {showVi ? 'Ẩn' : 'Hiện'} nghĩa
          </Button>
        }
      />

      <ol className="mb-6 space-y-3">
        {dialogue.lines.slice(0, visibleLines).map((l, i) => {
          const mine = phase !== 'listen' && l.speaker === role
          const right = speakers.indexOf(l.speaker) % 2 === 1
          const pending = phase === 'roleplay' && i === turn && mine
          const score = scores[i]
          return (
            <li key={i} className={cx('flex flex-col', right && 'items-end text-right')}>
              <span className="mb-0.5 flex items-center gap-1 text-xs font-medium text-ink-500">
                {l.speaker} {mine && <Badge tone="amber">Bạn</Badge>}
              </span>
              {pending ? (
                <div className="w-full rounded-2xl border-2 border-dashed border-brand-300 bg-brand-50/50 p-4 dark:border-brand-500/40 dark:bg-brand-500/5">
                  <SpeechPractice
                    key={`${role}-${i}`}
                    language={lang}
                    expected={l.text}
                    expectedPinyin={l.pinyin}
                    prompt={l.vi}
                    sub={`Nói câu này bằng ${lang === 'en' ? 'tiếng Anh' : 'tiếng Trung'}`}
                    threshold={settings.speakingThreshold}
                    forceRetry={settings.forceRetry}
                    say={say}
                    onDone={(r) => onSpoken(i, r)}
                    compact
                  />
                </div>
              ) : (
                <button
                  onClick={() => say(l.text)}
                  className={cx(
                    'max-w-[85%] rounded-2xl px-4 py-2.5 text-left transition',
                    right ? 'bg-brand-50 ring-1 ring-brand-200 dark:bg-brand-500/15 dark:ring-brand-500/30' : 'bg-white ring-1 ring-ink-200 dark:bg-ink-800 dark:ring-ink-700',
                    playingLine === i && 'ring-4 ring-amber-300',
                  )}
                >
                  <span className="block text-lg leading-loose">
                    <InteractiveText text={l.text} language={lang} tappable={false} />
                  </span>
                </button>
              )}
              {showVi && !pending && <span className="mt-1 text-sm text-ink-500">{l.vi}</span>}
              {score?.score !== undefined && (
                <span className={cx('mt-1 text-xs font-semibold', score.passed ? 'text-emerald-600' : 'text-rose-600')}>
                  🎙 {Math.round(score.score * 100)}%{score.attempts > 1 ? ` (${score.attempts} lần)` : ''}
                </span>
              )}
            </li>
          )
        })}
      </ol>

      {phase === 'listen' && (
        <Card className="flex flex-col items-center gap-4 text-center">
          <div className="flex gap-2">
            {playingLine === null ? (
              <Button onClick={playAll}>
                <Play className="size-4" /> Nghe cả đoạn
              </Button>
            ) : (
              <Button variant="secondary" onClick={stopAll}>
                <Square className="size-4" /> Dừng
              </Button>
            )}
          </div>
          <p className="flex items-center gap-1.5 text-sm text-ink-500">
            <Users className="size-4" /> Nghe xong, chọn vai để luyện nói:
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {speakers.map((s) => (
              <Button key={s} variant="secondary" onClick={() => startRole(s)}>
                Đóng vai {s}
              </Button>
            ))}
          </div>
        </Card>
      )}

      {phase === 'roleplay' && playingLine !== null && (
        <p className="flex items-center justify-center gap-2 text-sm text-ink-500">
          <Volume2 className="size-4 animate-pulse" /> {dialogue.lines[playingLine]?.speaker} đang nói…
        </p>
      )}

      {phase === 'done' && (
        <Card className="flex flex-col items-center gap-3 text-center">
          <p className="text-4xl">🎉</p>
          <p className="text-lg font-semibold">Xong vai {role}!</p>
          {avg !== null && <p className="text-ink-500">Điểm nói trung bình: <strong>{Math.round(avg * 100)}%</strong></p>}
          <div className="flex flex-wrap justify-center gap-2">
            <Button variant="secondary" onClick={() => startRole(role!)}>
              <RotateCcw className="size-4" /> Làm lại
            </Button>
            {speakers
              .filter((s) => s !== role)
              .map((s) => (
                <Button key={s} onClick={() => startRole(s)}>
                  Đổi sang vai {s}
                </Button>
              ))}
          </div>
        </Card>
      )}
    </>
  )
}
