import { describe, expect, it } from 'vitest'
import { splitSyllables, viReading } from './viReading'

describe('viReading', () => {
  it('các câu quen thuộc', () => {
    expect(viReading('duì bu qǐ')).toBe('tuầy bu chỉ')
    expect(viReading('nǐ hǎo')).toBe('nỉ hảo')
    expect(viReading('wǒ')).toBe('ủa')
    expect(viReading('xiè xie')).toBe('xiề xiê')
    expect(viReading('zhōng guó')).toBe('trung cúa')
    expect(viReading('shì')).toBe('sừ')
    expect(viReading('chī')).toBe('trư')
    expect(viReading('xué sheng')).toBe('xuế sâng')
    expect(viReading('péng you')).toBe('pấng dâu')
  })
  it('âm tiết y/w, ü sau j/q/x, nhi hóa', () => {
    expect(viReading('yī')).toBe('i')
    expect(viReading('yuè')).toBe('duề')
    expect(viReading('qù')).toBe('chùy')
    expect(viReading('nǚ ér')).toBe('nủy ớ')
    expect(viReading('qún')).toBe('chuýn')
    expect(viReading('yī diǎn r')).toBe('i tiển ơ')
  })
  it('cả câu: giữ dấu câu, chữ hoa', () => {
    expect(viReading('Duì bu qǐ, wǒ lái wǎn le。')).toBe('tuầy bu chỉ, ủa lái oản lưa。')
    expect(viReading('zhè shì wǒ de shǒu jī。')).toBe('trừa sừ ủa tưa sẩu chi。')
  })
  it('tách cụm pinyin viết liền, n/ng không nuốt nguyên âm sau', () => {
    expect(splitSyllables('bùnéng')).toEqual(['bù', 'néng'])
    expect(splitSyllables('xiānsheng')).toEqual(['xiān', 'sheng'])
    expect(viReading('bùnéng')).toBe('bù nấng')
  })
})
