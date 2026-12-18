/**
 * Phiên hằng ngày đang dở: lưu để tiếp tục sau khi tải lại trang hoặc đóng app.
 *
 * Chỉ lưu ID thẻ còn lại và vài con số hiển thị, không lưu bản sao dữ liệu thẻ: khi tiếp tục,
 * thẻ được đọc lại từ database. Kết quả từng thẻ, thời gian học và XP chỉ nằm trong nhật ký ôn
 * (ghi một lần lúc chấm), nên tiếp tục phiên không cộng trùng gì. Lưu trong bảng settings.
 *
 * Mỗi lượt chấm trong phiên ghi kèm `sessionId` vào nhật ký. Nếu app đóng sau khi ghi kết quả nhưng
 * trước khi kịp lưu trạng thái phiên, lúc khôi phục các lượt đó (ID nhật ký > lastLogId, đúng phiên)
 * được áp lại: bỏ thẻ khỏi hàng đợi, cộng vào tổng kết, tiến độ và danh sách kết quả.
 */
import { db } from '@/db/db'
import type { CardType } from '@/db/types'
import type { QueueItem } from './queue'
import { meaningOf, type StudyCard } from './spec'
import type { TopicScope } from './store'

/** Khóa trong bảng settings; không xuất ra file sao lưu (xem backup.ts). */
export const ACTIVE_SESSION_KEY = 'active-session'

export interface SessionOutcome {
  cardType: CardType
  id: string
  language: 'en' | 'zh'
  label: string
  meaning?: string
  forgot: boolean
  levelUp: number | null
}

export interface SessionSummary {
  answered: number
  correct: number
  levelUps: number
  newCards: number
}

export interface SavedSession {
  v: 2
  /** ID phiên, ghi kèm vào mỗi lượt ôn của phiên */
  id: string
  /** Phạm vi phiên (bộ / chủ đề / học thêm): chỉ tiếp tục đúng phiên cùng phạm vi */
  scope: string
  /** Đường dẫn mở lại phiên */
  href: string
  /** Ngày bắt đầu (giờ địa phương): sang ngày khác thì bỏ */
  day: string
  savedAt: string
  /** ID nhật ký của lượt chấm cuối cùng đã tính vào trạng thái này (0 = chưa có) */
  lastLogId: number
  /** Thẻ còn lại, thẻ đầu là thẻ đang làm dở (chưa chấm → làm lại từ đầu) */
  items: QueueItem[]
  /** Số thẻ gốc của phiên / đã xong (không tính thẻ chèn thêm: câu đi kèm, ôn lại ngay) */
  baseTotal: number
  baseDone: number
  summary: SessionSummary
  outcomes: SessionOutcome[]
}

export type SessionState = Omit<SavedSession, 'v' | 'savedAt'>

export function dayOf(d: Date): string {
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`
}

export function sessionScope(opts: { deckId?: string; topic?: TopicScope; extra?: boolean }): string {
  const t = opts.topic
  return [opts.deckId ?? '', t ? `${t.language}/${t.level ?? ''}/${t.theme}` : '', opts.extra ? 'extra' : ''].join('|')
}

export function newSessionId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`
}

// Ghi tuần tự, mới nhất thắng: lần lưu cũ chưa chạy thì bỏ, xóa phiên thì hủy các lần lưu đang chờ.
let chain: Promise<void> = Promise.resolve()
let seq = 0

function enqueue(write: () => Promise<unknown>): Promise<void> {
  const mine = ++seq
  chain = chain.then(async () => {
    if (mine === seq) await write()
  }).catch(() => {})
  return chain
}

export function saveActiveSession(s: SessionState, now = new Date()): Promise<void> {
  const row: SavedSession = { v: 2, ...s, savedAt: now.toISOString() }
  return enqueue(() => db.settings.put({ key: ACTIVE_SESSION_KEY, value: row }))
}

export function clearActiveSession(): Promise<void> {
  return enqueue(() => db.settings.delete(ACTIVE_SESSION_KEY))
}

const valid = (s: SavedSession | undefined, now: Date): s is SavedSession =>
  !!s && s.v === 2 && typeof s.id === 'string' && s.day === dayOf(now) && Array.isArray(s.items) && typeof s.lastLogId === 'number'

/**
 * Áp các lượt chấm của phiên ghi sau lastLogId (app đóng trước khi kịp lưu trạng thái).
 * Mỗi lượt bỏ đúng lần xuất hiện ĐẦU TIÊN của thẻ trong hàng đợi (thẻ đang làm), nên lượt ôn lại
 * chèn thêm phía sau của cùng thẻ vẫn còn. Chỉ đọc, không ghi gì.
 */
async function reconcile(s: SavedSession): Promise<SavedSession> {
  const logs = await db.reviews
    .where(':id')
    .above(s.lastLogId)
    .filter((l) => l.sessionId === s.id && !l.viaSentenceId)
    .toArray()
  if (!logs.length) return s
  const items = [...s.items]
  const summary = { ...s.summary }
  const outcomes = [...s.outcomes]
  let { baseDone, lastLogId } = s
  for (const l of logs.sort((a, b) => a.id! - b.id!)) {
    lastLogId = Math.max(lastLogId, l.id!)
    const i = items.findIndex((it) => it.added !== 'quick' && it.cardType === l.cardType && it.id === l.cardId)
    if (i === -1) continue
    const [item] = items.splice(i, 1)
    const up = l.ladderAfter > l.ladderBefore
    summary.answered++
    if ((l.rating ?? 0) > 1) summary.correct++
    if (up) summary.levelUps++
    if (l.exercise === 'intro' && item.isNew) summary.newCards++
    if (!item.added) baseDone++
    const card = l.cardType === 'word' ? await db.words.get(l.cardId) : await db.sentences.get(l.cardId)
    if (card) {
      const word = 'word' in card ? card : undefined
      outcomes.push({
        cardType: l.cardType,
        id: l.cardId,
        language: card.language,
        label: word ? word.word : (card as { text: string }).text,
        meaning: word ? meaningOf(word) : (card as { translationVi: string }).translationVi,
        forgot: l.rating === 1,
        levelUp: up ? l.ladderAfter : null,
      })
    }
  }
  return { ...s, items, summary, outcomes, baseDone, lastLogId }
}

/** Phiên đang dở của hôm nay (mọi phạm vi), đã áp các lượt chưa kịp lưu. Chỉ đọc: dùng được trong useLiveQuery. */
export async function peekActiveSession(now = new Date()): Promise<SavedSession | undefined> {
  const s = (await db.settings.get(ACTIVE_SESSION_KEY))?.value as SavedSession | undefined
  if (!valid(s, now)) return undefined
  const r = await reconcile(s)
  return r.items.length ? r : undefined
}

/** Phiên đang dở cùng phạm vi để tiếp tục. Phiên cũ/hỏng/không còn thẻ nào thì xóa luôn. */
export async function loadActiveSession(scope: string, now = new Date()): Promise<SavedSession | undefined> {
  const s = (await db.settings.get(ACTIVE_SESSION_KEY))?.value as SavedSession | undefined
  if (!s) return undefined
  if (!valid(s, now)) return void (await clearActiveSession())
  if (s.scope !== scope) return undefined
  const r = await reconcile(s)
  if (!r.items.length) return void (await clearActiveSession())
  return r
}

/** Thẻ trong hàng đợi (nhất là phiên lấy lại từ lần trước) còn nên học không: đọc trạng thái mới nhất. */
export async function stillSuitable(sc: StudyCard, item: QueueItem): Promise<boolean> {
  const c = sc.card
  if (c.suspended) return false
  if (sc.cardType === 'sentence' ? sc.card.status !== 'active' : sc.card.inbox) return false
  if (item.isNew && !item.added && c.knownAt && !c.srs) return false
  const deck = await db.decks.get(c.deckId)
  return !deck || deck.enabled
}
