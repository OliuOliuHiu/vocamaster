import { describe, expect, it } from 'vitest'
import { parseDelimited, toAnkiTsv } from './csv'

describe('parseDelimited', () => {
  it('tự nhận tab / phẩy / chấm phẩy', () => {
    expect(parseDelimited('afford\tđủ khả năng\nvibe\tkhông khí')).toEqual([['afford', 'đủ khả năng'], ['vibe', 'không khí']])
    expect(parseDelimited('afford,đủ khả năng\n')).toEqual([['afford', 'đủ khả năng']])
    expect(parseDelimited('afford;đủ khả năng, chi trả')).toEqual([['afford', 'đủ khả năng, chi trả']])
  })
  it('ngoặc kép, dấu phẩy và xuống dòng trong ô; bỏ dòng # của Anki', () => {
    const csv = '#separator:comma\nword,meaning\n"look after","chăm sóc, trông nom"\n"say ""hi""","chào\nhỏi"'
    expect(parseDelimited(csv)).toEqual([
      ['word', 'meaning'],
      ['look after', 'chăm sóc, trông nom'],
      ['say "hi"', 'chào\nhỏi'],
    ])
  })
})

describe('toAnkiTsv', () => {
  it('header Anki + cột, không để tab/xuống dòng lọt vào ô', () => {
    const out = toAnkiTsv([{ front: '经验', back: 'kinh nghiệm', reading: 'jīng yàn', example: '他很有\n经验。', exampleVi: 'Anh ấy rất có kinh nghiệm.', tags: ['HSK3', 'my tag'] }])
    const lines = out.trim().split('\n')
    expect(lines[0]).toBe('#separator:tab')
    expect(lines.at(-1)).toBe('经验\tkinh nghiệm\tjīng yàn\t他很有 经验。\tAnh ấy rất có kinh nghiệm.\tHSK3 my_tag')
  })
})
