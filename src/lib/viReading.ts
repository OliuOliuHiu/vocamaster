/**
 * Phiên âm kiểu Việt ("bồi") từ pinyin, cho người mới chưa quen pinyin: 对不起 duì bu qǐ → "tuầy bu chỉ".
 * Chỉ gần đúng — tiếng Việt không có đủ âm của tiếng Trung. Thanh: 1 không dấu, 2 sắc, 3 hỏi, 4 huyền, nhẹ không dấu.
 */
import { splitTone } from './chinese'

const INITIALS = ['zh', 'ch', 'sh', 'b', 'p', 'm', 'f', 'd', 't', 'n', 'l', 'g', 'k', 'h', 'j', 'q', 'x', 'r', 'z', 'c', 's', 'y', 'w']
const FINALS = ['iang', 'iong', 'uang', 'ueng', 'ang', 'eng', 'ing', 'ong', 'ian', 'iao', 'uai', 'uan', 'üan', 'ai', 'ei', 'ao', 'ou', 'an', 'en', 'er', 'ia', 'ie', 'in', 'iu', 'ua', 'uo', 'ui', 'un', 'ue', 'üe', 'a', 'o', 'e', 'i', 'u', 'ü']
const VOWELS = /[aeiouü]/

const INITIAL_VI: Record<string, string> = {
  b: 'b', p: 'p', m: 'm', f: 'ph', d: 't', t: 'th', n: 'n', l: 'l', g: 'c', k: 'kh', h: 'h',
  j: 'ch', q: 'ch', x: 'x', zh: 'tr', ch: 'tr', sh: 's', r: 'r', z: 'ch', c: 'x', s: 'x',
}
const FINAL_VI: Record<string, string> = {
  a: 'a', o: 'ua', e: 'ưa', i: 'i', u: 'u', ü: 'uy', ai: 'ai', ei: 'ây', ao: 'ao', ou: 'âu', an: 'an', en: 'ân', ang: 'ang', eng: 'âng',
  ong: 'ung', er: 'ơ', ia: 'ia', ie: 'iê', iao: 'eo', iu: 'iêu', ian: 'iên', in: 'in', iang: 'iêng', ing: 'inh', iong: 'iung',
  ua: 'oa', uo: 'ua', ui: 'uây', uai: 'oai', uan: 'oan', un: 'uân', uang: 'oang', ueng: 'uâng', ue: 'uê', üe: 'uê', üan: 'oen', ün: 'uyn',
}
/** Âm tiết bắt đầu bằng y/w viết riêng */
const YW: Record<string, string> = {
  yi: 'i', ya: 'da', yao: 'dao', ye: 'dê', you: 'dâu', yan: 'den', yin: 'in', yang: 'dang', ying: 'inh', yong: 'dung',
  yu: 'uy', yue: 'duê', yuan: 'doen', yun: 'uyn', yo: 'dua',
  wu: 'u', wa: 'oa', wo: 'ua', wai: 'oai', wei: 'uây', wan: 'oan', wen: 'uân', wang: 'oang', weng: 'uâng',
}
/** Sau z/c/s/zh/ch/sh/r, "i" đọc như "ư" */
const RETROFLEX = new Set(['z', 'c', 's', 'zh', 'ch', 'sh', 'r'])
/** Sau j/q/x, "u" là "ü" */
const PALATAL = new Set(['j', 'q', 'x'])

/** Tách một cụm pinyin không dấu cách (vd. "bùnéng") thành âm tiết; n/ng không nuốt nguyên âm của âm tiết sau. */
export function splitSyllables(token: string): string[] {
  const s = token.normalize('NFC')
  const plain = [...s].map((ch) => splitTone(ch).base.toLowerCase()).join('')
  const out: string[] = []
  let i = 0
  while (i < plain.length) {
    const init = INITIALS.find((x) => plain.startsWith(x, i)) ?? ''
    let fin = ''
    for (const f of FINALS) {
      if (!plain.startsWith(f, i + init.length)) continue
      const after = plain[i + init.length + f.length]
      if (/n$|ng$|r$/.test(f) && after && VOWELS.test(after)) continue
      fin = f
      break
    }
    // "r" đứng riêng (nhi hóa) hoặc ký tự lạ: lấy nguyên một ký tự
    const len = init.length + fin.length || 1
    out.push([...s].slice(i, i + len).join(''))
    i += len
  }
  return out
}

const MARK = ['', '', '́', '̉', '̀', '']
const VI_VOWEL = /[aăâeêioôơuưy]/

/** Đặt dấu thanh tiếng Việt lên đúng nguyên âm */
function placeTone(syl: string, tone: number): string {
  const mark = MARK[tone] ?? ''
  if (!mark) return syl
  const chars = [...syl]
  const idx = chars.map((c, i) => (VI_VOWEL.test(c) ? i : -1)).filter((i) => i >= 0)
  if (!idx.length) return syl
  const cluster = idx.map((i) => chars[i]).join('')
  let at: number
  const hooked = idx.filter((i) => 'ăâêôơư'.includes(chars[i]))
  if (hooked.length) at = hooked.at(-1)!
  else if (idx.at(-1)! < chars.length - 1) at = idx.at(-1)!
  else if (['oa', 'oe'].includes(cluster.slice(-2)) && cluster.length === 2) at = idx[1]
  else if (cluster.length === 3) at = idx[1]
  else at = idx[0]
  chars[at] = (chars[at] + mark).normalize('NFC')
  return chars.join('')
}

function syllableVi(pinyinSyllable: string): string {
  const { base, tone } = splitTone(pinyinSyllable)
  const b = base.toLowerCase().replace(/v/g, 'ü')
  if (b === 'r') return 'ơ'
  let vi: string
  if (YW[b]) vi = YW[b]
  else {
    const init = INITIALS.find((x) => b.startsWith(x)) ?? ''
    let fin = b.slice(init.length)
    if (PALATAL.has(init) && fin.startsWith('u')) fin = 'ü' + fin.slice(1)
    const finVi = RETROFLEX.has(init) && fin === 'i' ? 'ư' : (FINAL_VI[fin] ?? fin)
    let ini = INITIAL_VI[init] ?? init
    if (ini === 'c' && /^[eêiy]/.test(finVi)) ini = 'k'
    vi = ini + finVi
  }
  return placeTone(vi, tone)
}

/** Cả từ hoặc cả câu: dấu câu giữ nguyên, dính vào âm tiết đứng trước */
export function viReading(pinyin: string): string {
  return pinyin
    .trim()
    .split(/\s+/)
    .map((token) => {
      let out = ''
      let prevSyllable = false
      for (const piece of splitSyllables(token)) {
        const syllable = /\p{L}/u.test(piece)
        out += syllable ? (prevSyllable ? ' ' : '') + syllableVi(piece) : piece
        prevSyllable = syllable
      }
      return out
    })
    .filter(Boolean)
    .join(' ')
}
