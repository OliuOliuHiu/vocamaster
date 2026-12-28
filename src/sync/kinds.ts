/**
 * Mỗi loại dữ liệu (từ, câu, bộ thẻ, lượt ôn, ảnh, cài đặt) nói cho bộ đồng bộ biết:
 *  - phần nào là "dữ liệu cá nhân" cần đồng bộ (đọc từ DB chính),
 *  - cách ghi dữ liệu cá nhân nhận về trở lại DB chính.
 *
 * Nội dung có sẵn (bộ từ CEFR/HSK, câu tình huống) KHÔNG đồng bộ: thiết bị nào cũng tự tải từ public/data.
 * Với thẻ có sẵn chỉ đồng bộ tiến độ học và những gì người dùng tự thêm/sửa. Thẻ, bộ thẻ người dùng tự tạo
 * thì đồng bộ toàn bộ.
 */
import type { VocaDB } from '@/db/db'
import type { Deck, ReviewLog, SentenceCard, StoredImage, WordCard } from '@/db/types'
import type { SyncKind } from './capture'

export type Personal = Record<string, unknown>

export interface KindAdapter {
  kind: SyncKind
  /** Lượt ôn, ảnh: không bao giờ sửa, chỉ thêm hoặc xóa */
  immutable?: boolean
  /** Khóa mọi mục trên máy này có dữ liệu cá nhân */
  localKeys(db: VocaDB): Promise<string[]>
  /** null = không có dữ liệu cá nhân (không có trên máy, hoặc thẻ có sẵn chưa học) */
  readLocal(db: VocaDB, keys: string[]): Promise<(Personal | null)[]>
  /**
   * Ghi dữ liệu nhận về vào DB chính; p = null là xóa (thẻ tự tạo) hoặc đưa về như mới (thẻ có sẵn).
   * Trả false cho mục chưa ghi được (vd. thẻ có sẵn mà máy này chưa tải bộ đó) — sẽ thử lại sau.
   */
  applyLocal(db: VocaDB, entries: { key: string; p: Personal | null }[]): Promise<boolean[]>
  /** Chuẩn bị dữ liệu trước khi ghi vào bảng đồng bộ (vd. chép lại ảnh cho Safari) */
  toRemote?(p: Personal): Promise<Personal>
  /** Thời điểm sửa gần nhất trên máy này (ms) — chọn bên mới hơn khi gộp lần đầu; không có thì lấy bản đồng bộ */
  localTime?(p: Personal): number | undefined
}

// ───────────────────────────── Thẻ từ / thẻ câu ─────────────────────────────

/** Trường học tập + cá nhân của thẻ có sẵn. Giá trị mặc định = thẻ mới chưa học. */
const WORD_DEFAULTS: Personal = {
  ladderLevel: 0,
  correctStreak: 0,
  srs: null,
  tags: [],
  mastery: { meaning: false, typed: false, spoken: false },
}
const SENTENCE_DEFAULTS: Personal = { ladderLevel: 0, correctStreak: 0, srs: null, status: 'active' }
/** Trường mặc định là "không có" */
const OPTIONAL_FIELDS = ['due', 'knownAt', 'suspended', 'starred', 'image', 'mnemonic', 'inbox', 'userEdited', 'editedAt', 'contentChangedAt']

export function stable(v: unknown): string {
  return JSON.stringify(v, (_k, x) => {
    if (x && typeof x === 'object' && !Array.isArray(x) && !(x instanceof Date)) {
      return Object.fromEntries(Object.keys(x).sort().map((k) => [k, (x as Record<string, unknown>)[k]]))
    }
    return x
  })
}
export const same = (a: unknown, b: unknown) => stable(a) === stable(b)

const isEmpty = (v: unknown) => v === undefined || v === null || v === false || (Array.isArray(v) && v.length === 0)

type Card = WordCard | SentenceCard

/**
 * Thẻ đồng bộ toàn bộ nội dung (không chỉ tiến độ): thẻ người dùng tự tạo, và thẻ câu đi kèm từ
 * (x-<id từ>, bộ examples-<ngôn ngữ>) — app sinh ra trên máy lúc học nên máy khác không tự có.
 */
export function isFullCard(c: Record<string, unknown>): boolean {
  return c.origin === 'user' || !!c.generatedFrom || (typeof c.deckId === 'string' && c.deckId.startsWith('examples-'))
}

/** Dữ liệu cá nhân của một thẻ (null nếu là thẻ có sẵn chưa có gì của người dùng). */
export function cardPersonal(card: Card | undefined, defaults: Personal): Personal | null {
  if (!card) return null
  const c = card as unknown as Record<string, unknown>
  if (isFullCard(c)) {
    const { id: _id, ...rest } = c
    return rest
  }
  const p: Personal = {}
  for (const [k, d] of Object.entries(defaults)) if (c[k] !== undefined && !same(c[k], d)) p[k] = c[k]
  for (const k of OPTIONAL_FIELDS) if (!isEmpty(c[k])) p[k] = c[k]
  // Nội dung người dùng đã tự sửa (nghĩa, ghi chú, bộ thẻ…) đi theo người dùng
  // null = người dùng đã xóa trống ô đó (khác với "chưa sửa": máy kia vẫn giữ nội dung gốc)
  for (const k of card.userEdited ?? []) p[k] = c[k] ?? null
  return Object.keys(p).length ? p : null
}

/**
 * Gộp lần đầu (chưa có gốc để so ba bên): `winner` thắng về tiến độ học, nhưng nội dung người dùng tự sửa ở bản kia
 * không được mất. Cả hai cùng sửa một trường thì bản có `editedAt` mới hơn thắng.
 */
export function keepEdits(winner: Personal, loser: Personal): Personal {
  const edited = (loser.userEdited as string[] | undefined) ?? []
  if (isFullCard(winner) || isFullCard(loser)) return winner
  const own = (winner.userEdited as string[] | undefined) ?? []
  const time = (p: Personal) => (p.editedAt ? new Date(p.editedAt as Date).getTime() : 0)
  const newer = time(loser) > time(winner)
  const taken = edited.filter((k) => newer || !own.includes(k))
  if (!taken.length) return winner
  const merged: Personal = { ...winner, userEdited: [...new Set([...own, ...edited])] }
  for (const k of taken) merged[k] = loser[k] ?? null
  if (newer) merged.editedAt = loser.editedAt
  return merged
}

function cardAdapter(kind: 'w' | 's'): KindAdapter {
  const defaults = kind === 'w' ? WORD_DEFAULTS : SENTENCE_DEFAULTS
  const table = (db: VocaDB) => (kind === 'w' ? db.words : db.sentences) as unknown as VocaDB['words']
  return {
    kind,
    async localKeys(db) {
      const keys: string[] = []
      await table(db).each((c) => {
        if (cardPersonal(c, defaults)) keys.push(c.id)
      })
      return keys
    },
    async readLocal(db, keys) {
      return (await table(db).bulkGet(keys)).map((c) => cardPersonal(c, defaults))
    },
    async applyLocal(db, entries) {
      const t = table(db)
      const current = await t.bulkGet(entries.map((e) => e.key))
      const ok: boolean[] = []
      const puts: Card[] = []
      const deletes: string[] = []
      const touchedDecks = new Set<string>()
      entries.forEach(({ key, p }, i) => {
        const cur = current[i] as Card | undefined
        if (p && isFullCard(p)) {
          // Thẻ tự tạo / câu đi kèm: bản nhận về là toàn bộ thẻ
          puts.push({ ...(p as unknown as Card), id: key })
          touchedDecks.add(p.deckId as string)
          if (cur && cur.deckId !== p.deckId) touchedDecks.add(cur.deckId)
          ok.push(true)
          return
        }
        if (!cur) {
          // Thẻ có sẵn chưa có trên máy này (chưa tải bộ): đợi tới khi tải
          ok.push(p === null)
          return
        }
        if (p === null && isFullCard(cur as unknown as Record<string, unknown>)) {
          deletes.push(key)
          touchedDecks.add(cur.deckId)
          ok.push(true)
          return
        }
        // Thẻ có sẵn: đặt lại trường cá nhân rồi phủ bản nhận về
        const next = { ...cur } as unknown as Record<string, unknown>
        for (const [k, d] of Object.entries(defaults)) next[k] = structuredClone(d)
        for (const k of OPTIONAL_FIELDS) delete next[k]
        Object.assign(next, p ?? {})
        for (const k of (p?.userEdited as string[] | undefined) ?? []) if (next[k] === null) delete next[k]
        if (!same(next, cur)) puts.push(next as unknown as Card)
        if (next.deckId !== cur.deckId) touchedDecks.add(cur.deckId).add(next.deckId as string)
        ok.push(true)
      })
      if (puts.length) await t.bulkPut(puts as WordCard[])
      if (deletes.length) {
        await db.transaction('rw', db.words, db.sentences, db.reviews, async () => {
          await t.bulkDelete(deletes)
          await db.reviews.where('cardId').anyOf(deletes).delete()
          if (kind === 'w') {
            // Gỡ liên kết từ khóa trong các câu chứa từ đã xóa
            const gone = new Set(deletes)
            const linked = await db.sentences.where('keywordIds').anyOf(deletes).toArray()
            for (const s of linked) {
              await db.sentences.update(s.id, {
                keywords: s.keywords.map((k) => (k.wordId && gone.has(k.wordId) ? { text: k.text, start: k.start, end: k.end } : k)),
                keywordIds: s.keywordIds.filter((x) => !gone.has(x)),
              })
            }
          }
        })
      }
      await recountDecks(db, kind, touchedDecks)
      return ok
    },
    localTime: (p) => (p.updatedAt instanceof Date ? p.updatedAt.getTime() : undefined),
  }
}

/** Số thẻ của bộ (Deck.count) tính lại trên máy này sau khi nhận thẻ về. */
async function recountDecks(db: VocaDB, kind: 'w' | 's', ids: Set<string>) {
  const t = kind === 'w' ? db.words : db.sentences
  for (const id of ids) {
    if (!id) continue
    const deck = await db.decks.get(id)
    // Bộ có sẵn tải từ dữ liệu: số thẻ cố định; bộ người dùng và bộ câu đi kèm thì đếm lại
    if (!deck || (deck.source !== 'user' && !id.startsWith('examples-'))) continue
    const count = await t.where('deckId').equals(id).count()
    if (deck.count !== count) await db.decks.update(id, { count })
  }
}

// ───────────────────────────── Bộ thẻ ─────────────────────────────

/**
 * Bộ người dùng: toàn bộ (trừ số thẻ — mỗi máy tự đếm).
 * Bộ có sẵn: chỉ những trường không đổi giữa các máy (không phiên bản, ngày tải) — để máy mới đăng nhập biết
 * cần tải bộ nào (xem restore.ts), và đồng bộ bật/tắt.
 */
export function deckPersonal(d: Deck | undefined): Personal | null {
  if (!d) return null
  if (d.source === 'user') {
    const { id: _id, count: _count, ...rest } = d
    return rest
  }
  const p: Personal = { source: d.source, kind: d.kind, language: d.language, title: d.title, enabled: d.enabled }
  if (d.level) p.level = d.level
  if (d.file) p.file = d.file
  return p
}

/** Bộ có sẵn phải tải dữ liệu từ public/data (bộ từ theo cấp, câu tình huống); bộ câu đi kèm thì tạo thẳng được */
export function needsImport(key: string, p: Personal): boolean {
  return p.source === 'builtin' && (!!p.file || key.startsWith('situations-'))
}

const deckAdapter: KindAdapter = {
  kind: 'd',
  async localKeys(db) {
    return (await db.decks.toArray()).filter((d) => deckPersonal(d)).map((d) => d.id)
  },
  async readLocal(db, keys) {
    return (await db.decks.bulkGet(keys)).map(deckPersonal)
  },
  async applyLocal(db, entries) {
    const current = await db.decks.bulkGet(entries.map((e) => e.key))
    const ok: boolean[] = []
    for (const [i, { key, p }] of entries.entries()) {
      const cur = current[i]
      if (p && !cur && needsImport(key, p)) ok.push(false) // chưa tải bộ có sẵn này: restore.ts sẽ tải
      else if (p && (p.source === 'user' || !cur)) {
        const kind = p.kind === 'words' ? db.words : db.sentences
        await db.decks.put({ ...(cur ?? {}), ...(p as unknown as Deck), id: key, count: await kind.where('deckId').equals(key).count() })
        ok.push(true)
      } else if (!cur) ok.push(true)
      else if (p === null && cur.source === 'user') {
        // Thẻ trong bộ đã xóa trên máy kia sẽ tự tới qua đồng bộ thẻ
        await db.decks.delete(key)
        ok.push(true)
      } else {
        const enabled = (p?.enabled as boolean | undefined) ?? true
        if (cur.enabled !== enabled) await db.decks.update(key, { enabled })
        ok.push(true)
      }
    }
    return ok
  },
}

// ───────────────────────────── Lượt ôn ─────────────────────────────

const reviewAdapter: KindAdapter = {
  kind: 'r',
  immutable: true,
  async localKeys(db) {
    return (await db.reviews.orderBy('uid').uniqueKeys()) as string[]
  },
  async readLocal(db, keys) {
    const rows = await db.reviews.where('uid').anyOf(keys).toArray()
    const byUid = new Map(rows.map((r) => [r.uid!, r]))
    return keys.map((k) => {
      const r = byUid.get(k)
      if (!r) return null
      const { id: _id, ...rest } = r
      return rest
    })
  },
  async applyLocal(db, entries) {
    const adds = entries.filter((e) => e.p).map((e) => ({ ...(e.p as unknown as ReviewLog), uid: e.key }))
    const dels = entries.filter((e) => !e.p).map((e) => e.key)
    await db.transaction('rw', db.reviews, async () => {
      if (adds.length) {
        const have = new Set((await db.reviews.where('uid').anyOf(adds.map((a) => a.uid)).keys()) as string[])
        const fresh = adds.filter((a) => !have.has(a.uid))
        if (fresh.length) await db.reviews.bulkAdd(fresh)
      }
      if (dels.length) await db.reviews.where('uid').anyOf(dels).delete()
    })
    return entries.map(() => true)
  },
}

// ───────────────────────────── Ảnh ─────────────────────────────

/**
 * Chép ảnh ra một Blob mới nằm trong bộ nhớ. Safari (iPhone) không ghi được Blob vừa đọc từ một DB sang DB khác
 * ("Error preparing Blob/File data to be stored in object store"), nên ảnh đi giữa DB chính và DB đồng bộ phải chép lại.
 */
async function copyBlob(b: unknown): Promise<unknown> {
  return b instanceof Blob ? new Blob([await b.arrayBuffer()], { type: b.type }) : b
}

const imageAdapter: KindAdapter = {
  kind: 'i',
  immutable: true,
  async localKeys(db) {
    return (await db.images.toCollection().primaryKeys()) as string[]
  },
  async readLocal(db, keys) {
    return (await db.images.bulkGet(keys)).map((img) => (img ? { blob: img.blob, createdAt: img.createdAt } : null))
  },
  async toRemote(p) {
    return { ...p, blob: await copyBlob(p.blob) }
  },
  async applyLocal(db, entries) {
    const dels = entries.filter((e) => !e.p).map((e) => e.key)
    if (dels.length) await db.images.bulkDelete(dels)
    // Từng ảnh một: một ảnh không ghi được thì để lần sau thử lại, không chặn các ảnh khác
    return Promise.all(
      entries.map(async ({ key, p }) => {
        if (!p) return true
        try {
          await db.images.put({ ...(p as unknown as StoredImage), blob: (await copyBlob(p.blob)) as Blob, id: key })
          return true
        } catch {
          return false
        }
      }),
    )
  },
}

// ───────────────────────────── Cài đặt ─────────────────────────────

/**
 * Cài đặt chỉ có nghĩa trên máy này: sao lưu ra thư mục/tệp của máy, lời nhắc học (thông báo của máy).
 * Các khóa settings khác ngoài 'app' và tiến độ viết chữ Hán đều là của máy.
 * API key đồng bộ riêng từng key ('key.<tên>'), không phải cả mục 'app.apiKeys': hai máy thêm hai key khác nhau thì giữ cả hai.
 */
const DEVICE_ONLY_APP = new Set(['apiKeys', 'autoBackup', 'lastBackupAt', 'lastBackupKind', 'backupNudgeDismissed', 'reminder'])
const HANZI_KEY = 'hanzi-progress'
const DICTATION_KEY = 'dictation'
const DICTATION_VIDEOS_KEY = 'dictation-videos'

/**
 * Chép chính tả, mỗi mục một khóa để hai máy làm hai bài khác nhau không đè nhau:
 *  - 'dx.<trường>': cấp đã chọn, giọng, gợi ý đã hoãn, bài ghim (cả trường)
 *  - 'dr.<bài>': kết quả một bài; 'dp.<bài>': chỗ đang làm dở một bài
 *  - 'dv.<bài>': một bài tạo từ video YouTube
 */
const DICTATION_FIELDS = ['levels', 'voices', 'snoozed', 'pinned'] as const
const DICTATION_MAPS = { dr: 'lessons', dp: 'progress' } as const

type Obj = Record<string, unknown>

async function readSettingRows(db: VocaDB) {
  const [app, hz, dict, videos] = await db.settings.bulkGet(['app', HANZI_KEY, DICTATION_KEY, DICTATION_VIDEOS_KEY])
  const appValue = (app?.value ?? {}) as Obj
  const keys = (appValue.apiKeys ?? {}) as Obj
  const dictValue = (dict?.value ?? {}) as Obj
  const videoList = (((videos?.value ?? {}) as Obj).lessons ?? []) as Obj[]
  return {
    app: appValue,
    hz: (hz?.value ?? {}) as Obj,
    keys,
    dict: dictValue,
    videos: Object.fromEntries(videoList.filter((l) => typeof l?.id === 'string').map((l) => [l.id as string, l])) as Obj,
  }
}

const isSet = (v: unknown) => v !== undefined && v !== null && !(typeof v === 'object' && Object.keys(v as object).length === 0)

/**
 * Khóa cài đặt: 'app.<tên>' (một mục trong Cài đặt), 'key.<dịch vụ>' (một API key), 'hz.<chữ>' (tiến độ viết
 * một chữ Hán), hoặc các khóa chép chính tả ở trên.
 */
function settingValue(rows: Awaited<ReturnType<typeof readSettingRows>>, key: string): unknown {
  if (key.startsWith('app.')) return DEVICE_ONLY_APP.has(key.slice(4)) ? undefined : rows.app[key.slice(4)]
  if (key.startsWith('key.')) return rows.keys[key.slice(4)] || undefined
  if (key.startsWith('hz.')) return rows.hz[key.slice(3)]
  if (key.startsWith('dx.')) {
    const v = rows.dict[key.slice(3)]
    return (DICTATION_FIELDS as readonly string[]).includes(key.slice(3)) && isSet(v) ? v : undefined
  }
  const map = DICTATION_MAPS[key.slice(0, 2) as keyof typeof DICTATION_MAPS]
  if (map && key[2] === '.') return ((rows.dict[map] ?? {}) as Obj)[key.slice(3)] ?? undefined
  if (key.startsWith('dv.')) return rows.videos[key.slice(3)]
  return undefined
}

const SYNCED_PREFIX = /^(?:hz|key|dx|dr|dp|dv)\./

const settingsAdapter: KindAdapter = {
  kind: 'g',
  async localKeys(db) {
    const rows = await readSettingRows(db)
    return [
      ...Object.keys(rows.app).filter((k) => !DEVICE_ONLY_APP.has(k) && rows.app[k] !== undefined).map((k) => `app.${k}`),
      ...Object.keys(rows.keys).filter((k) => rows.keys[k]).map((k) => `key.${k}`),
      ...Object.keys(rows.hz).map((c) => `hz.${c}`),
      ...DICTATION_FIELDS.filter((f) => isSet(rows.dict[f])).map((f) => `dx.${f}`),
      ...Object.entries(DICTATION_MAPS).flatMap(([pre, field]) => Object.keys((rows.dict[field] ?? {}) as Obj).map((id) => `${pre}.${id}`)),
      ...Object.keys(rows.videos).map((id) => `dv.${id}`),
    ]
  },
  async readLocal(db, keys) {
    const rows = await readSettingRows(db)
    return keys.map((k) => {
      const v = settingValue(rows, k)
      return v === undefined ? null : { v }
    })
  },
  async applyLocal(db, entries) {
    const ok = entries.map((e) => SYNCED_PREFIX.test(e.key) || (e.key.startsWith('app.') && !DEVICE_ONLY_APP.has(e.key.slice(4))))
    if (!ok.some(Boolean)) return ok
    await db.transaction('rw', db.settings, async () => {
      const rows = await readSettingRows(db)
      const app = { ...rows.app }
      const keys = { ...rows.keys }
      const hz = { ...rows.hz }
      const dict: Obj = { ...rows.dict, lessons: { ...((rows.dict.lessons ?? {}) as Obj) }, progress: { ...((rows.dict.progress ?? {}) as Obj) } }
      const videos = { ...rows.videos }
      entries.forEach(({ key, p }, i) => {
        if (!ok[i]) return
        const pre = key.slice(0, key.indexOf('.'))
        const name = key.slice(pre.length + 1)
        const target: Obj =
          pre === 'app' ? app : pre === 'key' ? keys : pre === 'hz' ? hz : pre === 'dx' ? dict : pre === 'dv' ? videos : (dict[DICTATION_MAPS[pre as keyof typeof DICTATION_MAPS]] as Obj)
        if (p) target[name] = p.v
        else delete target[name]
      })
      if (!same(keys, rows.keys)) app.apiKeys = keys
      if (!same(app, rows.app)) await db.settings.put({ key: 'app', value: app })
      if (!same(hz, rows.hz)) await db.settings.put({ key: HANZI_KEY, value: hz })
      const dictBefore = { lessons: {}, progress: {}, ...rows.dict }
      if (!same(dict, dictBefore)) await db.settings.put({ key: DICTATION_KEY, value: { levels: {}, ...dict } })
      if (!same(videos, rows.videos)) {
        // Mới tạo trước; không cắt bớt ở đây (cắt trên máy này sẽ thành xóa luôn trên mọi máy)
        const list = Object.values(videos) as { video?: { createdAt?: string } }[]
        list.sort((a, b) => (b.video?.createdAt ?? '').localeCompare(a.video?.createdAt ?? ''))
        await db.settings.put({ key: DICTATION_VIDEOS_KEY, value: { lessons: list } })
      }
    })
    return ok
  },
}

export const ADAPTERS: Record<SyncKind, KindAdapter> = {
  // Bộ thẻ trước thẻ: thẻ tự tạo nhận về cần bộ của nó
  d: deckAdapter,
  w: cardAdapter('w'),
  s: cardAdapter('s'),
  r: reviewAdapter,
  i: imageAdapter,
  g: settingsAdapter,
}
export const KIND_ORDER: SyncKind[] = ['d', 'w', 's', 'r', 'i', 'g']
