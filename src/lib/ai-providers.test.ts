import { afterEach, describe, expect, it, vi } from 'vitest'
import { aiAccess, aiSentenceInfo, providerOf } from './ai'

describe('providerOf / aiAccess', () => {
  it('suy hãng từ tên model', () => {
    expect(providerOf('gpt-5.5')).toBe('openai')
    expect(providerOf('o3')).toBe('openai')
    expect(providerOf('gemini-3.5-flash')).toBe('gemini')
    expect(providerOf('claude-sonnet-5-5')).toBe('claude')
  })
  it('dùng model đã chọn nếu có key; thiếu key thì dùng hãng khác có key; không key → null', () => {
    expect(aiAccess({ aiModel: 'gpt-5.5', apiKeys: { openai: 'k' } })).toEqual({ key: 'k', model: 'gpt-5.5' })
    expect(aiAccess({ aiModel: 'claude-sonnet-5-5', apiKeys: { gemini: 'g' } })).toEqual({ key: 'g', model: 'gemini-3.5-flash' })
    expect(aiAccess({ aiModel: 'claude-sonnet-5-5', apiKeys: { unsplash: 'u' } })).toBeNull()
  })
})

describe('OpenAI / Gemini structured output', () => {
  afterEach(() => vi.unstubAllGlobals())
  const info = { translationVi: 'xin chào', usageNote: '', register: 'casual', keywords: ['你好'], emoji: '👋' }
  const mockFetch = (body: unknown, status = 200) => {
    const f = vi.fn().mockResolvedValue(new Response(JSON.stringify(body), { status }))
    vi.stubGlobal('fetch', f)
    return f
  }

  it('OpenAI: gửi json_schema strict, đọc message.content', async () => {
    const f = mockFetch({ choices: [{ message: { content: JSON.stringify(info) } }] })
    await expect(aiSentenceInfo('sk', 'gpt-5.5', { text: '你好', language: 'zh' })).resolves.toEqual(info)
    const [url, init] = f.mock.calls[0]
    expect(url).toBe('https://api.openai.com/v1/chat/completions')
    const body = JSON.parse(init.body)
    expect(body.response_format.json_schema.strict).toBe(true)
    expect(body.response_format.json_schema.schema.$schema).toBeUndefined()
  })

  it('Gemini: gửi responseJsonSchema, đọc candidates[0].content.parts', async () => {
    const f = mockFetch({ candidates: [{ content: { parts: [{ text: JSON.stringify(info) }] } }] })
    await expect(aiSentenceInfo('g', 'gemini-3.5-flash', { text: '你好', language: 'zh' })).resolves.toEqual(info)
    const [url, init] = f.mock.calls[0]
    expect(url).toContain('/models/gemini-3.5-flash:generateContent')
    expect(init.headers['x-goog-api-key']).toBe('g')
    expect(JSON.parse(init.body).generationConfig.responseJsonSchema.type).toBe('object')
  })

  it('lỗi HTTP và JSON sai định dạng → thông báo tiếng Việt', async () => {
    mockFetch({ error: {} }, 401)
    await expect(aiSentenceInfo('bad', 'gpt-5.5', { text: 'hi', language: 'en' })).rejects.toThrow('API key OpenAI không hợp lệ')
    mockFetch({ candidates: [{ content: { parts: [{ text: '{"oops":1}' }] } }] })
    await expect(aiSentenceInfo('g', 'gemini-3.5-flash', { text: 'hi', language: 'en' })).rejects.toThrow('không đúng định dạng')
  })
})
