/**
 * Nhãn từ loại tiếng Việt. Dữ liệu tiếng Trung dùng mã ICTCLAS (r, n, v, u…) — người học không đọc được,
 * nên đổi sang tên dễ hiểu. Tiếng Anh giữ nguyên (noun, verb…) vì người học đã quen.
 */
import type { Language } from '@/db/types'

const ZH_POS: Record<string, string> = {
  n: 'danh từ', nr: 'tên riêng', ns: 'địa danh', nz: 'danh từ riêng', vn: 'động/danh từ', an: 'tính/danh từ',
  v: 'động từ', a: 'tính từ', ad: 'tính/phó từ', d: 'phó từ', r: 'đại từ', m: 'số từ', q: 'lượng từ',
  qv: 'lượng từ', qt: 'lượng từ', mq: 'số lượng từ', p: 'giới từ', c: 'liên từ', cc: 'liên từ', u: 'trợ từ',
  y: 'trợ từ ngữ khí', e: 'thán từ', t: 'từ thời gian', tg: 'từ thời gian', f: 'từ phương vị', s: 'từ nơi chốn',
  b: 'từ khu biệt', z: 'từ trạng thái', l: 'thành ngữ', g: 'ngữ tố', k: 'hậu tố',
}

export function posLabel(pos: readonly string[], language: Language): string {
  if (language !== 'zh') return pos.join(', ')
  return [...new Set(pos.map((p) => ZH_POS[p] ?? p))].join(', ')
}
