import { beforeEach, describe, expect, it, vi } from 'vitest'

/** sessionStorage giả (môi trường test là Node) */
function fakeStorage() {
  const m = new Map<string, string>()
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k), m }
}

const sample = () => ({
  input: 'afford',
  draft: { language: 'en' as const, word: 'afford', pos: ['verb'], meaningVi: 'có đủ khả năng', meaningEn: ['to have enough money'], isAbstract: false },
  readings: [],
  examples: [{ key: 't:1', text: 'I can afford it.', vi: 'Tôi đủ tiền mua nó.', source: 'tatoeba' as const }],
  selected: ['t:1'],
  image: { emoji: '💸', noImage: false, pending: { blob: new Blob(['x']), url: 'blob:1', meta: { provider: 'upload' as const } } },
})

describe('nháp form Thêm từ', () => {
  let storage: ReturnType<typeof fakeStorage>
  beforeEach(() => {
    vi.resetModules()
    storage = fakeStorage()
    vi.stubGlobal('sessionStorage', storage)
  })

  it('chuyển trang trong app: lấy lại đủ, kể cả ảnh vừa chọn chưa lưu', async () => {
    const { saveComposerDraft, loadComposerDraft } = await import('./draft')
    saveComposerDraft(sample())
    const d = loadComposerDraft()
    expect(d?.draft?.meaningVi).toBe('có đủ khả năng')
    expect(d?.image.pending?.url).toBe('blob:1')
  })

  it('tải lại trang (mất bộ nhớ): lấy lại từ sessionStorage, trừ ảnh chưa lưu', async () => {
    ;(await import('./draft')).saveComposerDraft(sample())
    vi.resetModules() // như tải lại trang: biến trong module mất, sessionStorage còn
    const d = (await import('./draft')).loadComposerDraft()
    expect(d?.input).toBe('afford')
    expect(d?.selected).toEqual(['t:1'])
    expect(d?.image).toEqual({ emoji: '💸', noImage: false })
  })

  it('lưu từ xong thì xóa nháp', async () => {
    const { saveComposerDraft, loadComposerDraft, clearComposerDraft } = await import('./draft')
    saveComposerDraft(sample())
    clearComposerDraft()
    expect(loadComposerDraft()).toBeUndefined()
    expect(storage.m.size).toBe(0)
  })
})
