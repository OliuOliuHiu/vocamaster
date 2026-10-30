import { describe, expect, it } from 'vitest'
import { shortViMeaning } from './cvdict'

describe('shortViMeaning', () => {
  it('lấy tối đa 3 nghĩa ngắn gọn', () => {
    expect(shortViMeaning(['kinh nghiệm', 'trải nghiệm'])).toBe('kinh nghiệm; trải nghiệm')
    expect(shortViMeaning(['tôi; mình; của tôi'])).toBe('tôi; mình; của tôi')
  })
  it('bỏ nghĩa có tham chiếu chữ Hán và nghĩa "viết tắt của"', () => {
    expect(shortViMeaning(['xe cab (viết tắt của 的士[di1 shi4])', 'thực sự'])).toBe('thực sự')
    expect(shortViMeaning(['viết tắt của 貼吧|贴吧[tie1 ba1]', 'quán bar'])).toBe('quán bar')
  })
  it('bỏ ghi chú trong ngoặc nếu còn nghĩa', () => {
    expect(shortViMeaning(['anh ấy; ông ấy (dùng cho bất kỳ giới tính nào khi giới tính không được biết)'])).toBe('anh ấy; ông ấy')
  })
  it('giữ ghi chú trong ngoặc khi đó chính là nghĩa (trợ từ)', () => {
    expect(shortViMeaning(['(trợ từ ngữ khí chỉ gợi ý hoặc phỏng đoán)', '...phải không?'])).toBe('(trợ từ ngữ khí chỉ gợi ý hoặc phỏng đoán); ...phải không?')
  })
  it('tách nghĩa con, bỏ trùng và ký tự thừa', () => {
    expect(shortViMeaning(['có', 'có (gì đó)'])).toBe('có')
    expect(shortViMeaning(['của; ~(hậu tố sở hữu)', '(dùng sau định ngữ)'])).toBe('của; (hậu tố sở hữu); (dùng sau định ngữ)')
    expect(shortViMeaning(['cũng', 'họ [Ye3]'])).toBe('cũng')
    expect(shortViMeaning(['không; không phải', '(hình thức kết hợp) không; bất-'])).toBe('không; không phải; bất-')
  })
  it('chỉ còn nghĩa có tham chiếu chữ Hán → bỏ tham chiếu thay vì bỏ nghĩa', () => {
    expect(shortViMeaning(['bạn (ngôi thứ hai thông dụng, khác với kính trọng 您[nin2])'])).toBe('bạn')
  })
  it('không bỏ nhầm "họ và tên"; nghĩa chỉ toàn ghi chú có chữ Hán vẫn giữ', () => {
    expect(shortViMeaning(['họ và tên; tên đầy đủ'])).toBe('họ và tên; tên đầy đủ')
    expect(shortViMeaning(['(trợ từ tương đương với 啊 sau nguyên âm, biểu đạt sự ngạc nhiên)'])).toBe('(trợ từ tương đương với sau nguyên âm, biểu đạt sự ngạc nhiên)')
  })
  it('giới hạn độ dài', () => {
    const long = shortViMeaning(['một nghĩa rất dài '.repeat(3).trim(), 'nghĩa hai dài dài dài dài dài dài dài dài', 'ba'])!
    expect(long.length).toBeLessThanOrEqual(80)
  })
})
