import type { Card } from 'ts-fsrs'
import type { Language, Level, WordEntry } from '@/lib/data-schema'

/** Bậc thang độ khó: 0 Làm quen → 4 Nói (xem giai đoạn 4). */
export type LadderLevel = 0 | 1 | 2 | 3 | 4

/** Trạng thái học dùng chung cho thẻ từ và thẻ câu. */
export interface StudyState {
  ladderLevel: LadderLevel
  /** Số lần đúng liên tiếp ở bậc hiện tại (đúng 2 lần → lên bậc) */
  correctStreak: number
  /** null = thẻ mới, chưa đưa vào lịch ôn */
  srs: Card | null
  /** Bản sao srs.due để đánh chỉ mục (chỉ có khi đã vào lịch ôn) */
  due?: Date
  /** Đánh dấu "đã biết" qua bài kiểm tra đầu vào — bỏ qua khi chọn thẻ mới */
  knownAt?: Date
  suspended?: boolean
  /** Người học tự ghim (gắn sao) để ôn riêng, vd. trước khi đi thi */
  starred?: boolean
}

export interface ImageRef {
  /** id trong bảng images (blob lưu offline) */
  imageId: string
  author?: string
  authorUrl?: string
  sourceUrl?: string
  provider?: 'unsplash' | 'pexels' | 'pixabay' | 'upload' | 'camera'
}

export interface WordCard extends WordEntry, StudyState {
  origin: 'builtin' | 'user'
  deckId: string
  /** Từ thêm hàng loạt, chờ duyệt trong Inbox — chưa vào lịch học */
  inbox?: boolean
  /** Trường người dùng đã tự sửa — giữ nguyên khi cập nhật bộ dữ liệu */
  userEdited?: string[]
  /** Lần cuối người dùng sửa nội dung thẻ (đồng bộ: hai máy cùng sửa thì bản sửa sau thắng) */
  editedAt?: Date
  image?: ImageRef
  mnemonic?: string
  tags: string[]
  /** Các kỹ năng để tính "Đã thuộc": nhớ nghĩa + gõ đúng + nói được 1 câu chứa từ */
  mastery: { meaning: boolean; typed: boolean; spoken: boolean }
  createdAt: Date
  updatedAt: Date
}

export type Register = 'casual' | 'neutral' | 'formal'

export interface SentenceKeyword {
  text: string
  /** Vị trí ký tự trong câu (UTF-16, dùng trực tiếp với String.slice) */
  start: number
  end: number
  wordId?: string
}

export interface SentenceSource {
  kind: 'situation' | 'movie' | 'article' | 'url' | 'chat' | 'other'
  title?: string
  url?: string
  /** Mốc thời gian trong phim/video, vd "00:12:31" */
  timestamp?: string
  speaker?: string
}

export interface SentenceCard extends StudyState {
  id: string
  language: Language
  text: string
  pinyin?: string
  translationVi: string
  usageNote?: string
  register?: Register
  keywords: SentenceKeyword[]
  /** Bản sao keywords[].wordId để đánh chỉ mục multiEntry (từ → câu) */
  keywordIds: string[]
  image?: ImageRef
  source?: SentenceSource
  mnemonic?: string
  situation?: string
  level?: Level
  deckId: string
  /** inbox = chờ duyệt, chưa vào lịch ôn */
  status: 'inbox' | 'active'
  origin: 'builtin' | 'user'
  /** Trường nội dung người dùng đã tự sửa — cập nhật dữ liệu không ghi đè */
  userEdited?: string[]
  /** Lần cuối người dùng sửa nội dung thẻ (đồng bộ: hai máy cùng sửa thì bản sửa sau thắng) */
  editedAt?: Date
  /** Thẻ câu tự sinh từ câu ví dụ của một từ (câu đi kèm): sinh từ câu nào */
  generatedFrom?: { wordId: string; text: string }
  /** Lần cuối nội dung câu bị thay bằng câu khác khi cập nhật dữ liệu (học lại từ bậc Làm quen) */
  contentChangedAt?: Date
  createdAt: Date
  updatedAt: Date
}

export interface Deck {
  id: string
  language: Language
  kind: 'words' | 'sentences'
  source: 'builtin' | 'user'
  title: string
  level?: string
  /** Đường dẫn trong public/data (bộ có sẵn) */
  file?: string
  enabled: boolean
  /** Phiên bản dữ liệu đã import (manifest.generatedAt) */
  version?: string
  importedAt?: Date
  count: number
}

export interface DialogueLine {
  speaker: string
  text: string
  pinyin?: string
  vi: string
}

export interface Dialogue {
  id: string
  language: Language
  situation: string
  title: string
  lines: DialogueLine[]
}

export type CardType = 'word' | 'sentence'

export interface ReviewLog {
  id?: number
  cardId: string
  cardType: CardType
  at: Date
  /** Dạng bài: 'intro', 'choose-meaning', 'cloze', 'dictation', 'speak'… */
  exercise: string
  /** 1 Quên, 2 Khó, 3 Được, 4 Dễ — null khi chỉ ghi nhận (từ khóa trong câu) */
  rating: 1 | 2 | 3 | 4 | null
  correct: boolean
  ladderBefore: LadderLevel
  ladderAfter: LadderLevel
  speechScore?: number
  durationMs?: number
  /** Ghi lượt cho từ khóa khi ôn câu chứa nó (không đổi lịch FSRS của từ) */
  viaSentenceId?: string
  /** Phiên học hằng ngày ghi lượt này (để khôi phục phiên đang dở cho đúng) */
  sessionId?: string
  /** Mã ngẫu nhiên, giống nhau trên mọi thiết bị (đồng bộ); tự gán khi ghi */
  uid?: string
}

export interface StoredImage {
  id: string
  blob: Blob
  createdAt: Date
}

export interface Setting<T = unknown> {
  key: string
  value: T
}

/** Trạng thái đã khớp của một mục đồng bộ trên máy này (id = '<loại>:<khóa>') */
export interface SyncSeen {
  id: string
  /** Mốc `t` của bản đồng bộ lúc khớp lần cuối */
  t: number
  /** Dữ liệu cá nhân lúc khớp lần cuối — gốc để so ba bên (máy này / bản đồng bộ / lần khớp trước) */
  base: Record<string, unknown> | null
}

export type { Language, Level }
