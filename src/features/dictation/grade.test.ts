import { describe, expect, it } from 'vitest'
import { attemptScore, blankReading, gradeChinese, gradeEnglish, hanziWithReadings, isPerfect, MAX_TRIES } from './grade'

const ZH = '你这个周末有时间吗？'
const PY = 'nǐ zhè ge zhōu mò yǒu shí jiān ma'

describe('gradeChinese', () => {
  it('gõ đúng chữ Hán → 1, mỗi chữ kèm pinyin, dấu câu không chấm', () => {
    const g = gradeChinese(ZH, PY, '你这个周末有时间吗')
    expect(g.score).toBe(1)
    expect(g.mode).toBe('hanzi')
    expect(g.tokens[3]).toMatchObject({ text: '周', reading: 'zhōu', status: 'ok' })
    expect(g.tokens.at(-1)).toMatchObject({ text: '？', punct: true })
  })

  it('gõ pinyin liền nhau, không dấu vẫn đúng', () => {
    const g = gradeChinese(ZH, PY, 'nizhege zhoumo youshijian ma')
    expect(g.mode).toBe('pinyin')
    expect(g.score).toBe(1)
  })

  it('gõ pinyin sai một âm → chỉ chữ đó sai', () => {
    const g = gradeChinese(ZH, PY, 'ni zhe ge zhou mo you shi jian ba')
    const wrong = g.tokens.filter((t) => t.status && t.status !== 'ok').map((t) => t.text)
    expect(wrong).toEqual(['吗'])
  })

  it('thiếu chữ và thừa chữ', () => {
    const g = gradeChinese('有，星期六下午没有事。', 'yǒu xīng qī liù xià wǔ méi yǒu shì', '有星期天下午没事了')
    expect(g.tokens.find((t) => t.text === '六')?.status).toBe('wrong')
    expect(g.tokens.filter((t) => t.status === 'missing').map((t) => t.text)).toEqual(['有'])
    expect(g.extra).toEqual(['了'])
    expect(g.score).toBeLessThan(1)
  })
})

describe('gradeEnglish', () => {
  it('bỏ qua hoa thường, dấu câu, viết tắt', () => {
    const g = gradeEnglish("It's ten minutes late.", 'it is ten minutes late')
    expect(g.score).toBe(1)
    expect(g.tokens.every((t) => t.status === 'ok')).toBe(true)
  })

  it('số viết bằng chữ số và kiểu Anh-Mỹ vẫn đúng', () => {
    expect(gradeEnglish('It leaves from platform four.', 'it leaves from platform 4').score).toBe(1)
    expect(gradeEnglish('My favourite colour is blue.', 'my favorite color is blue').score).toBe(1)
    expect(gradeEnglish('We need to organise the centre.', 'we need to organize the center').score).toBe(1)
  })

  it('tô màu theo từ gốc: từ sai, từ thiếu, từ thừa', () => {
    const g = gradeEnglish('Is there a coffee shop near here?', 'is there cofee shop near here now')
    const by = Object.fromEntries(g.tokens.map((t) => [t.text, t.status]))
    expect(by['a']).toBe('missing')
    expect(by['coffee']).toBe('near')
    expect(g.extra).toEqual(['now'])
  })
})

describe('hanziWithReadings & blankReading', () => {
  it('ghép pinyin theo từng chữ Hán, bỏ qua dấu câu', () => {
    expect(hanziWithReadings('好，你', 'hǎo nǐ').map((t) => t.reading)).toEqual(['hǎo', undefined, 'nǐ'])
  })
  it('lấy pinyin của phần bị che', () => {
    expect(blankReading(ZH, PY, '周末')).toBe('zhōu mò')
    expect(blankReading(ZH, PY, '没有')).toBeUndefined()
  })
})

describe('làm lại nhiều lần', () => {
  it('bản em gõ được tô màu theo thứ tự, chỗ thiếu là ô trống', () => {
    const g = gradeEnglish('I really like tea.', 'I realy tea now')
    expect(g.typed.map((t) => [t.text, t.status])).toEqual([
      ['i', 'ok'],
      ['realy', 'near'],
      ['', 'missing'],
      ['tea', 'ok'],
      ['now', 'extra'],
    ])
    expect(isPerfect(g)).toBe(false)
  })

  it('chữ Hán: chữ sai màu đỏ, gõ đúng hết thì hoàn hảo', () => {
    const wrong = gradeChinese('我喜欢喝茶。', 'wǒ xǐ huan hē chá', '我喜欢喝水')
    expect(wrong.typed.at(-1)).toEqual({ text: '水', status: 'wrong' })
    expect(isPerfect(gradeChinese('我喜欢喝茶。', 'wǒ xǐ huan hē chá', '我喜欢喝茶'))).toBe(true)
  })

  it('điểm giảm theo số lần thử, xem đáp án được một nửa phần đúng', () => {
    const g = gradeEnglish('I like tea.', 'I like coffee')
    expect(attemptScore(g, 1, false)).toBe(1)
    expect(attemptScore(g, 3, false)).toBeCloseTo(0.8)
    expect(attemptScore(g, 10, false)).toBe(0.3)
    expect(attemptScore(g, 4, true)).toBeCloseTo(0.33)
    expect(MAX_TRIES).toBe(10)
  })
})
