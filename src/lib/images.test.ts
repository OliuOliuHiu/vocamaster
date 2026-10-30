import { describe, expect, it } from 'vitest'
import { attribution, normalizePexels, normalizePixabay, normalizeUnsplash } from './images'

describe('chuẩn hóa kết quả ảnh', () => {
  it('Unsplash: có link tác giả kèm UTM và download_location', () => {
    const [r] = normalizeUnsplash({
      results: [{ id: 'a1', urls: { small: 's', regular: 'r' }, user: { name: 'Ann', links: { html: 'https://unsplash.com/@ann' } }, links: { html: 'https://unsplash.com/photos/a1', download_location: 'dl' } }],
    })
    expect(r).toMatchObject({ id: 'unsplash-a1', provider: 'unsplash', thumb: 's', full: 'r', author: 'Ann', downloadLocation: 'dl' })
    expect(r.authorUrl).toContain('utm_source=vocamaster')
  })
  it('Pexels', () => {
    const [r] = normalizePexels({ photos: [{ id: 7, url: 'u', photographer: 'Bo', photographer_url: 'pu', src: { medium: 'm', large: 'l' } }] })
    expect(r).toEqual({ id: 'pexels-7', provider: 'pexels', thumb: 'm', full: 'l', author: 'Bo', authorUrl: 'pu', sourceUrl: 'u' })
  })
  it('Pixabay', () => {
    const [r] = normalizePixabay({ hits: [{ id: 3, pageURL: 'p', previewURL: 'pv', webformatURL: 'w', user: 'cy', user_id: 9 }] })
    expect(r.authorUrl).toBe('https://pixabay.com/users/cy-9/')
    expect(r.full).toBe('w')
  })
  it('dòng ghi nguồn', () => {
    expect(attribution({ provider: 'pexels', author: 'Bo' })).toBe('Ảnh: Bo / Pexels')
    expect(attribution({ provider: 'upload' })).toBe('Ảnh của bạn')
  })
})
