import { afterEach, describe, expect, it, vi } from 'vitest'
import { checkApiKey } from './apiKeyCheck'

const respond = (status: number) => vi.stubGlobal('fetch', vi.fn(async () => ({ ok: status < 400, status })))
afterEach(() => vi.unstubAllGlobals())

describe('checkApiKey', () => {
  it('key đúng thì không báo lỗi, gửi key theo đúng header của Unsplash', async () => {
    respond(200)
    await expect(checkApiKey('unsplash', 'abc')).resolves.toBeUndefined()
    expect(fetch).toHaveBeenCalledWith(expect.stringContaining('api.unsplash.com'), { headers: { Authorization: 'Client-ID abc' } })
  })
  it('key sai: báo rõ, nhắc dùng Access Key với Unsplash', async () => {
    respond(401)
    await expect(checkApiKey('unsplash', 'secret')).rejects.toThrow(/không đúng.*Access Key/)
  })
  it('Pixabay báo key sai bằng HTTP 400', async () => {
    respond(400)
    await expect(checkApiKey('pixabay', 'x')).rejects.toThrow(/không đúng/)
  })
  it('lỗi máy chủ không bị coi là key sai', async () => {
    respond(503)
    await expect(checkApiKey('pexels', 'x')).rejects.toThrow(/HTTP 503/)
  })
})
