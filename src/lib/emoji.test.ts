import { describe, expect, it } from 'vitest'
import { emojiKeywords, suggestEmojis } from './emoji'

const data = {
  '☕': ['hot_beverage', 'beverage', 'coffee', 'tea', 'drink'],
  '🍜': ['steaming_bowl', 'food', 'noodle', 'noodles', 'soup'],
  '🍵': ['teacup_without_handle', 'drink', 'tea', 'green'],
  '🐱': ['cat_face', 'animal', 'cat', 'pet'],
}

describe('emoji', () => {
  it('lấy từ khóa từ định nghĩa', () => {
    expect(emojiKeywords('to drink (tea, etc)', 'noodles')).toEqual(['drink', 'noodles'])
  })
  it('xếp hạng theo khớp', () => {
    expect(suggestEmojis(['tea'], data)[0]).toBe('☕')
    expect(suggestEmojis(['noodles'], data)).toEqual(['🍜'])
    expect(suggestEmojis(['cat'], data)).toEqual(['🐱'])
    expect(suggestEmojis([], data)).toEqual([])
  })
})
