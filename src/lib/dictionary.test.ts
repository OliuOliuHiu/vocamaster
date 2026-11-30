import { afterEach, describe, expect, it, vi } from 'vitest'
import { findInBuiltinDecks } from './dictionary'

afterEach(() => vi.unstubAllGlobals())

describe('findInBuiltinDecks', () => {
  it('tra từ trong bộ bổ sung trả về cấp HSK 2.0 cũ, không phải HSK 7–9', async () => {
    const key = { id: 'zh-钥匙', language: 'zh', word: '钥匙', level: 'HSK7-9', oldHskLevel: 4 }
    vi.stubGlobal('fetch', async (url: string) => ({ ok: true, json: async () => (url.endsWith('hsk-extra.json') ? [key] : []) }))
    const [hit] = await findInBuiltinDecks('zh', '钥匙')
    expect(hit.level).toBe('HSK4')
    expect(hit.oldHskLevel).toBe(4)
  })
})
