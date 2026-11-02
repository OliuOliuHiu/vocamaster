import 'fake-indexeddb/auto'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { beforeEach, describe, expect, it } from 'vitest'
import { pinyin } from 'pinyin-pro'
import { VocaDB } from './db'
import { importSituations, importWordDeck, wordDeckId, type Fetcher } from './importer'
import { SituationFileSchema, buildWordCard } from './cards'
import { findKeywordSpan } from '@/lib/keywords'
import { countHanzi } from '@/lib/chinese'
import { tokenizeEnglish } from '@/lib/english'
import type { WordEntry } from '@/lib/data-schema'

const publicData = (p: string) => JSON.parse(readFileSync(join(process.cwd(), 'public/data', p), 'utf8'))

const word = (over: Partial<WordEntry>): WordEntry => ({
  id: 'en-worry-v',
  language: 'en',
  word: 'worry',
  level: 'A2',
  pos: ['verb'],
  meaningEn: [],
  examples: [],
  enriched: false,
  flagged: false,
  flags: [],
  ...over,
})

const fakeFetcher =
  (files: Record<string, unknown>): Fetcher =>
  async (path) => {
    if (path in files) return files[path]
    return publicData(path)
  }

let db: VocaDB
beforeEach(async () => {
  db = new VocaDB(`test-${Math.random()}`)
  await db.open()
})

describe('bộ câu tình huống (dữ liệu viết tay)', () => {
  for (const lang of ['en', 'zh'] as const) {
    const file = SituationFileSchema.parse(publicData(`situations/${lang}.json`))
    it(`${lang}: 6 tình huống × 15 câu, có hội thoại 4–6 câu`, () => {
      expect(file.situations).toHaveLength(6)
      for (const s of file.situations) {
        expect(s.sentences, s.id).toHaveLength(15)
        expect(s.dialogue.lines.length).toBeGreaterThanOrEqual(4)
        expect(s.dialogue.lines.length).toBeLessThanOrEqual(6)
      }
    })
    it(`${lang}: mọi từ khóa có trong câu, câu không quá dài`, () => {
      for (const s of file.situations.flatMap((x) => x.sentences)) {
        for (const kw of s.keywords) expect(findKeywordSpan(s.text, kw, lang), `${kw} | ${s.text}`).not.toBeNull()
        const len = lang === 'en' ? tokenizeEnglish(s.text).length : countHanzi(s.text)
        expect(len, s.text).toBeLessThanOrEqual(lang === 'en' ? 15 : 20)
        if (lang === 'zh') expect(s.text, 'không lẫn chữ Latin').not.toMatch(/[A-Za-z]/)
      }
    })
  }
})

describe('buildWordCard', () => {
  it('giữ tiến độ học và dữ liệu người dùng khi cập nhật', () => {
    const now = new Date('2026-01-01')
    const old = { ...buildWordCard(word({}), 'en-A2', undefined, now), ladderLevel: 2 as const, mnemonic: 'mẹo', tags: ['x'] }
    const updated = buildWordCard(word({ meaningVi: 'lo lắng', enriched: true }), 'en-A2', old, new Date('2026-02-01'))
    expect(updated.meaningVi).toBe('lo lắng')
    expect(updated.ladderLevel).toBe(2)
    expect(updated.mnemonic).toBe('mẹo')
    expect(updated.tags).toEqual(['x'])
    expect(updated.createdAt).toEqual(now)
  })
  it('giữ trường người dùng tự sửa khi cập nhật bộ dữ liệu', () => {
    const now = new Date()
    const mine = { ...buildWordCard(word({ meaningVi: 'lo lắng' }), 'en-A2', undefined, now), meaningVi: 'lo âu (nghĩa của tôi)', userEdited: ['meaningVi'] }
    const updated = buildWordCard(word({ meaningVi: 'lo lắng, bận tâm', enriched: true }), 'en-A2', mine, now)
    expect(updated.meaningVi).toBe('lo âu (nghĩa của tôi)')
    expect(updated.userEdited).toEqual(['meaningVi'])
  })
  it('không ghi đè nội dung đã làm giàu bằng dữ liệu chưa làm giàu', () => {
    const now = new Date()
    const enriched = buildWordCard(word({ meaningVi: 'lo lắng', enriched: true }), 'en-A2', undefined, now)
    const again = buildWordCard(word({}), 'en-A2', enriched, now)
    expect(again.meaningVi).toBe('lo lắng')
  })
})

describe('import vào IndexedDB', () => {
  it('import bộ từ, câu tình huống và liên kết từ khóa hai chiều', async () => {
    const meta = { file: 'test/A2.json', language: 'en' as const, level: 'A2', count: 2, enriched: 0 }
    const fetcher = fakeFetcher({
      'test/A2.json': [word({}), word({ id: 'en-seat-n', word: 'seat', pos: ['noun'] })],
    })
    await importSituations('en', { db, fetcher })
    await importWordDeck(meta, 'v1', { db, fetcher })

    expect(await db.words.count()).toBe(2)
    expect((await db.decks.get(wordDeckId(meta)))?.enabled).toBe(true)
    expect(await db.sentences.count()).toBe(90)
    expect(await db.dialogues.count()).toBe(6)

    // "I'm a bit worried about the exam." → từ khóa worried liên kết tới worry
    const linked = await db.sentences.where('keywordIds').equals('en-worry-v').toArray()
    expect(linked.map((s) => s.text)).toContain("I'm a bit worried about the exam.")
    const seat = await db.sentences.where('keywordIds').equals('en-seat-n').toArray()
    expect(seat.map((s) => s.text)).toContain('Is this seat taken?')
  })

  it('import lại giữ tiến độ học', async () => {
    const meta = { file: 'test/A2.json', language: 'en' as const, level: 'A2', count: 1, enriched: 0 }
    const fetcher = fakeFetcher({ 'test/A2.json': [word({})] })
    await importWordDeck(meta, 'v1', { db, fetcher })
    await db.words.update('en-worry-v', { ladderLevel: 3 })
    await importWordDeck(meta, 'v2', { db, fetcher })
    expect((await db.words.get('en-worry-v'))?.ladderLevel).toBe(3)
  })

  it('tiếng Trung: câu tình huống có pinyin', async () => {
    await importSituations('zh', { db, toPinyin: (t) => pinyin(t), fetcher: fakeFetcher({}) })
    const s = await db.sentences.get('s-zh-feelings-02')
    expect(s?.text).toBe('我觉得还可以。')
    expect(s?.pinyin).toContain('jué')
  })
})
