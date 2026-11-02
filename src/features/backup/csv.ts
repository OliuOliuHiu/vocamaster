/** CSV/TSV cho nhập/xuất (tương thích Anki). Hàm thuần. */

/** Đọc văn bản phân cách (tab, phẩy hoặc chấm phẩy — tự nhận), hỗ trợ ngoặc kép. */
export function parseDelimited(text: string): string[][] {
  const body = text.replace(/^﻿/, '').replace(/\r\n?/g, '\n')
  const lines = body.split('\n').filter((l) => l.trim() && !l.startsWith('#'))
  const sample = lines.slice(0, 5)
  // Tab nếu có; chấm phẩy khi dòng nào cũng có (kiểu CSV của Excel tiếng Việt); còn lại là phẩy
  const delim = sample.some((l) => l.includes('\t')) ? '\t' : sample.length && sample.every((l) => l.includes(';')) ? ';' : ','
  const rows: string[][] = []
  let row: string[] = []
  let cell = ''
  let quoted = false
  const content = body
    .split('\n')
    .filter((l) => !l.startsWith('#'))
    .join('\n')
  for (let i = 0; i < content.length; i++) {
    const ch = content[i]
    if (quoted) {
      if (ch === '"' && content[i + 1] === '"') {
        cell += '"'
        i++
      } else if (ch === '"') quoted = false
      else cell += ch
    } else if (ch === '"' && cell === '') quoted = true
    else if (ch === delim) {
      row.push(cell.trim())
      cell = ''
    } else if (ch === '\n') {
      row.push(cell.trim())
      if (row.some((c) => c)) rows.push(row)
      row = []
      cell = ''
    } else cell += ch
  }
  row.push(cell.trim())
  if (row.some((c) => c)) rows.push(row)
  return rows
}

export interface AnkiRow {
  front: string
  back: string
  reading: string
  example: string
  exampleVi: string
  tags: string[]
}

const clean = (s: string) => s.replace(/[\t\r\n]+/g, ' ').trim()

/**
 * Xuất cho Anki: file .txt phân cách tab, có header để Anki tự nhận cột
 * (File → Import, chọn kiểu ghi chú Basic; cột 1 = Front, cột 2 = Back…).
 */
export function toAnkiTsv(rows: readonly AnkiRow[]): string {
  const header = ['#separator:tab', '#html:true', '#tags column:6', '#columns:Front\tBack\tReading\tExample\tExampleVi\tTags']
  const lines = rows.map((r) =>
    [r.front, r.back, r.reading, r.example, r.exampleVi, r.tags.map((t) => t.replace(/\s+/g, '_')).join(' ')].map(clean).join('\t'),
  )
  return [...header, ...lines].join('\n') + '\n'
}
