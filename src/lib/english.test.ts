import { describe, expect, it } from 'vitest'
import { containsEnglishWord, englishLemmaCandidates, englishMatchPatterns, englishWordForms, tokenizeEnglish } from './english'

describe('tokenizeEnglish', () => {
  it('chữ thường, bỏ dấu câu, giữ nháy trong từ', () => {
    expect(tokenizeEnglish("I can't afford it, Tom’s car!")).toEqual(['i', "can't", 'afford', 'it', "tom's", 'car'])
  })
})

describe('englishWordForms', () => {
  it('động từ có quy tắc', () => {
    const f = englishWordForms('afford', ['verb'])
    expect(f).toEqual(expect.arrayContaining(['afford', 'affords', 'afforded', 'affording']))
  })
  it('động từ tận cùng e, y và gấp đôi phụ âm', () => {
    expect(englishWordForms('hope', ['verb'])).toEqual(expect.arrayContaining(['hoped', 'hoping', 'hopes']))
    expect(englishWordForms('study', ['verb'])).toEqual(expect.arrayContaining(['studied', 'studies', 'studying']))
    expect(englishWordForms('stop', ['verb'])).toEqual(expect.arrayContaining(['stopped', 'stopping']))
    expect(englishWordForms('lie', ['verb'])).toEqual(expect.arrayContaining(['lying', 'lay', 'lain']))
  })
  it('động từ bất quy tắc', () => {
    expect(englishWordForms('go', ['verb'])).toEqual(expect.arrayContaining(['went', 'gone', 'goes']))
    expect(englishWordForms('be', ['be-verb'])).toEqual(expect.arrayContaining(['is', 'are', 'was', 'were']))
  })
  it('danh từ số nhiều', () => {
    expect(englishWordForms('child', ['noun'])).toContain('children')
    expect(englishWordForms('box', ['noun'])).toContain('boxes')
    expect(englishWordForms('city', ['noun'])).toContain('cities')
    expect(englishWordForms('knife', ['noun'])).toContain('knives')
  })
  it('tính từ so sánh', () => {
    expect(englishWordForms('big', ['adjective'])).toEqual(expect.arrayContaining(['bigger', 'biggest']))
    expect(englishWordForms('happy', ['adjective'])).toContain('happier')
    expect(englishWordForms('good', ['adjective'])).toContain('better')
  })
})

describe('containsEnglishWord', () => {
  const has = (sentence: string, word: string, pos: string[]) =>
    containsEnglishWord(tokenizeEnglish(sentence), englishMatchPatterns(word, pos))

  it('tìm thấy dạng biến đổi', () => {
    expect(has("We couldn't afford a new car.", 'afford', ['verb'])).toBe(true)
    expect(has('She went home early.', 'go', ['verb'])).toBe(true)
  })
  it('không khớp một phần của từ khác', () => {
    expect(has('That was affordable.', 'afford', ['verb'])).toBe(false)
    expect(has('I like cats.', 'cat', ['noun'])).toBe(true)
    expect(has('Read the catalog.', 'cat', ['noun'])).toBe(false)
  })
  it('cụm từ nhiều chữ', () => {
    expect(has('She looked after her brother.', 'look after', ['verb'])).toBe(true)
    expect(has('According to Tom, it is fine.', 'according to', ['preposition'])).toBe(true)
    expect(has('I set two alarm clocks.', 'alarm clock', ['noun'])).toBe(true)
    expect(has('Look at him after lunch.', 'look after', ['verb'])).toBe(false)
  })
})

describe('englishLemmaCandidates', () => {
  it('đoán dạng gốc', () => {
    expect(englishLemmaCandidates('worries')).toContain('worry')
    expect(englishLemmaCandidates('delayed')).toContain('delay')
    expect(englishLemmaCandidates('looking')).toContain('look')
    expect(englishLemmaCandidates('hoping')).toContain('hope')
    expect(englishLemmaCandidates('stopped')).toContain('stop')
    expect(englishLemmaCandidates('meant')).toContain('mean')
    expect(englishLemmaCandidates('children')).toContain('child')
    expect(englishLemmaCandidates('happier')).toContain('happy')
  })
  it('luôn gồm chính token', () => {
    expect(englishLemmaCandidates('seat')).toEqual(['seat'])
  })
})
