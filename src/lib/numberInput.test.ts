import { describe, expect, it } from 'vitest'
import { parseBoundedInt } from './numberInput'

describe('parseBoundedInt', () => {
  it('số hợp lệ trong khoảng', () => {
    expect(parseBoundedInt('2', 1, 100)).toBe(2)
    expect(parseBoundedInt(' 15 ', 1, 100)).toBe(15)
    expect(parseBoundedInt('0', 0, 100)).toBe(0)
  })
  it('ô trống (đang xoá để gõ lại) thì chưa lưu', () => {
    expect(parseBoundedInt('', 1, 100)).toBeNull()
  })
  it('ngoài khoảng, số âm, số lẻ hoặc chữ thì chưa lưu', () => {
    expect(parseBoundedInt('0', 1, 100)).toBeNull()
    expect(parseBoundedInt('101', 1, 100)).toBeNull()
    expect(parseBoundedInt('-3', 0, 100)).toBeNull()
    expect(parseBoundedInt('2.5', 0, 100)).toBeNull()
    expect(parseBoundedInt('abc', 0, 100)).toBeNull()
  })
})
