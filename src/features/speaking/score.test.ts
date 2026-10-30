import { describe, expect, it } from 'vitest'
import { pinyin } from 'pinyin-pro'
import {
  applyHintCap,
  bestOfAlternatives,
  chineseNumber,
  englishNumberWords,
  ratingFromSpeech,
  scoreSpeech,
  speechHint,
  type CharPinyin,
} from './score'

const charPinyin: CharPinyin = (text) =>
  pinyin(text, { type: 'all', toneType: 'none' }).map((x) => ({ ch: x.origin, py: x.pinyin }))

describe('số', () => {
  it('tiếng Anh', () => {
    expect(englishNumberWords(7)).toEqual(['seven'])
    expect(englishNumberWords(42)).toEqual(['forty', 'two'])
    expect(englishNumberWords(105)).toEqual(['one', 'hundred', 'five'])
  })
  it('tiếng Trung', () => {
    expect(chineseNumber(10)).toBe('十')
    expect(chineseNumber(15)).toBe('十五')
    expect(chineseNumber(42)).toBe('四十二')
    expect(chineseNumber(105)).toBe('一百零五')
  })
})

describe('scoreSpeech — tiếng Anh', () => {
  it('bỏ qua hoa thường, dấu câu, viết tắt', () => {
    expect(scoreSpeech('en', "I'm on my way!", 'i am on my way').score).toBe(1)
    expect(scoreSpeech('en', "Let's call it a day.", 'lets call it a day').score).toBe(1)
  })
  it('chữ số máy trả về = chữ viết', () => {
    expect(scoreSpeech('en', 'It takes about ten minutes.', 'it takes about 10 minutes').score).toBe(1)
  })
  it('thiếu và thừa từ bị trừ điểm', () => {
    const r = scoreSpeech('en', 'Can I get a coffee, please?', 'can I get coffee please now')
    expect(r.score).toBeLessThan(1)
    expect(r.ops.some((o) => o.type === 'missing' && o.expected === 'a')).toBe(true)
    expect(r.ops.some((o) => o.type === 'extra' && o.actual === 'now')).toBe(true)
  })
})

describe('scoreSpeech — tiếng Trung', () => {
  it('khớp chữ Hán, bỏ dấu câu', () => {
    expect(scoreSpeech('zh', '我觉得还可以。', '我觉得还可以', charPinyin).score).toBe(1)
  })
  it('đồng âm khác chữ vẫn tính đúng, có ghi chú', () => {
    const r = scoreSpeech('zh', '他在家。', '她在家', charPinyin)
    expect(r.score).toBe(1)
    expect(r.homophones).toEqual([{ expected: '他', actual: '她' }])
  })
  it('chữ số → chữ Hán', () => {
    expect(scoreSpeech('zh', '大概十分钟吧。', '大概10分钟吧', charPinyin).score).toBe(1)
  })
  it('khác âm thì sai', () => {
    expect(scoreSpeech('zh', '我饿了。', '我累了', charPinyin).score).toBeLessThan(1)
  })
})

describe('bestOfAlternatives', () => {
  it('chọn phương án khớp nhất', () => {
    const r = bestOfAlternatives('en', 'See you later!', ['sea you letter', 'see you later'])
    expect(r.score).toBe(1)
    expect(r.transcript).toBe('see you later')
  })
})

describe('điểm và mức FSRS', () => {
  it('gợi ý giảm điểm tối đa', () => {
    expect(applyHintCap(1, 0)).toBe(1)
    expect(applyHintCap(1, 2)).toBe(0.8)
    expect(applyHintCap(0.6, 1)).toBe(0.6)
  })
  it('ngưỡng gợi ý mức nhớ', () => {
    expect(ratingFromSpeech(0.4, false)).toBe(1)
    expect(ratingFromSpeech(0.7, false)).toBe(2)
    expect(ratingFromSpeech(0.9, false)).toBe(3)
    expect(ratingFromSpeech(0.97, false)).toBe(4)
    expect(ratingFromSpeech(0.97, true)).toBe(3)
  })
})

describe('speechHint', () => {
  it('tiếng Anh: số từ → chữ cái đầu → nửa câu', () => {
    expect(speechHint('en', 'Is this seat taken?', 1)).toBe('4 từ')
    expect(speechHint('en', 'Is this seat taken?', 2)).toBe('I… t… s… t…')
    expect(speechHint('en', 'Is this seat taken?', 3)).toBe('Is this …')
  })
  it('tiếng Trung', () => {
    expect(speechHint('zh', '我觉得还可以。', 1)).toBe('6 chữ')
    expect(speechHint('zh', '我觉得还可以。', 3)).toBe('我觉得…')
  })
})
