import { describe, expect, it } from 'vitest'
import { easiest, isComprehensible, unknownWords } from './comprehensible'

const known = new Set(['我', '是', '中国', '人', '你', '好', '的'])

describe('câu đọc hiểu được (tiếng Trung)', () => {
  it('mọi từ đã biết → hiểu được, kể cả khi bộ tách từ gộp chữ (中国人, 我的)', () => {
    expect(isComprehensible('我是中国人。', 'zh', known)).toBe(true)
    expect(unknownWords('这是我的。', 'zh', known)).toEqual(['这'])
  })
  it('từ đang học không tính là từ lạ', () => {
    expect(isComprehensible('我是老师。', 'zh', known, '老师')).toBe(true)
    expect(isComprehensible('我是老师。', 'zh', known)).toBe(false)
  })
  it('câu nhiều từ lạ (tên riêng, địa danh) → không hiểu được', () => {
    expect(isComprehensible('我有个朋友住在札幌。', 'zh', known, '有')).toBe(false)
  })
  it('chọn câu ít từ lạ nhất, rồi ngắn nhất', () => {
    const opts = [{ text: '汤姆是我朋友的朋友。' }, { text: '我是中国人。' }, { text: '你好！' }]
    expect(easiest(opts, 'zh', known)?.text).toBe('你好！')
  })
  it('tiếng Anh không lọc', () => {
    expect(isComprehensible('Completely unknown words here.', 'en', new Set())).toBe(true)
  })
})
