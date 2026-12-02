import 'fake-indexeddb/auto'
import { beforeEach, describe, expect, it } from 'vitest'
import { db } from '@/db/db'
import { addCaptured } from './addCaptured'

beforeEach(async () => {
  await db.delete()
  await db.open()
})

describe('addCaptured', () => {
  it('một từ → thẻ từ chờ duyệt có pinyin; câu → thẻ câu; từ trùng thì bỏ qua', async () => {
    expect(await addCaptured('要', 'zh')).toBe('word')
    const [w] = await db.words.filter((x) => !!x.inbox).toArray()
    expect(w).toMatchObject({ word: '要', language: 'zh' })
    expect(w.pinyin).toBeTruthy()
    expect(await addCaptured('要', 'zh')).toBe('exists')
    expect(await addCaptured('我走了。', 'zh')).toBe('sentence')
    expect(await db.sentences.count()).toBe(1)
  })
})
