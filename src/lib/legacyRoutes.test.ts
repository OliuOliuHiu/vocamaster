import { describe, expect, it } from 'vitest'
import { legacyUrl } from './legacyRoutes'

describe('legacyUrl', () => {
  it('đổi đường dẫn, path param và query param cũ sang tiếng Anh', () => {
    expect(legacyUrl('/hoc/phien', '?che-do=on-lai&the=w1.s2')).toBe('/learn/session?mode=review&cards=w1.s2')
    expect(legacyUrl('/hoc/phien', '?them=1&bo=en-A2')).toBe('/learn/session?extra=1&deck=en-A2')
    expect(legacyUrl('/hoc/phien', '?chu-de=food&ngon-ngu=zh&cap=HSK1')).toBe('/learn/session?theme=food&lang=zh&level=HSK1')
    expect(legacyUrl('/kho/tu/en%3Alast')).toBe('/library/words/en%3Alast')
    expect(legacyUrl('/kho', '?tab=cau&lang=zh')).toBe('/library?tab=sentences&lang=zh')
    expect(legacyUrl('/cai-dat', '', '#nhac-hoc')).toBe('/settings#reminder')
  })
  it('giữ nguyên tham số chia sẻ của bookmarklet', () => {
    expect(legacyUrl('/chia-se', '?text=Hello%20world&url=https%3A%2F%2Fa.b')).toBe('/share?text=Hello+world&url=https%3A%2F%2Fa.b')
  })
  it('bỏ qua đường dẫn không phải đường dẫn cũ', () => {
    expect(legacyUrl('/khong-co')).toBeNull()
    expect(legacyUrl('/hocx')).toBeNull()
    expect(legacyUrl('/learn/session')).toBeNull()
  })
})
