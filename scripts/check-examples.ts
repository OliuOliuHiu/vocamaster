/**
 * Kiểm tra câu ví dụ đề xuất TRƯỚC khi đưa vào data/overrides/examples.json, bằng đúng quy tắc của validate.
 *   npx tsx scripts/check-examples.ts <file.json>
 * file.json: { "<id mục từ>": [{ "text": "...", "vi": "...", "pinyin"?: "..." }, ...], ... }
 * In ra từng mục: OK hoặc các cờ, kèm pinyin sẽ hiển thị (tiếng Trung) để soát chữ đa âm.
 */
import { join } from 'node:path'
import { NORMALIZED_DIR, readJson } from './lib/common'
import { check, loadCtx, merge } from './validate'
import type { RawEntry } from '../src/lib/data-schema'

const file = process.argv[2]
if (!file) {
  console.error('Cách dùng: npx tsx scripts/check-examples.ts <file.json>')
  process.exit(1)
}
const proposals = readJson<Record<string, { text: string; vi: string; pinyin?: string }[]>>(file)
const { ctx, zhRaw } = loadCtx()
const raws = new Map([...readJson<RawEntry[]>(join(NORMALIZED_DIR, 'en.json')), ...zhRaw].map((r) => [r.id, r]))
let bad = 0
for (const [id, examples] of Object.entries(proposals)) {
  const raw = raws.get(id)
  if (!raw) {
    console.log(`✗ ${id}: không có ID này`)
    bad++
    continue
  }
  const entry = merge(raw, undefined, [], examples, ctx.erhua)
  const { flags, details } = check(entry, ctx)
  const issues = [...details, ...examples.filter((e) => !e.vi?.trim()).map((e) => `thiếu bản dịch: "${e.text}"`)]
  if (examples.length < 2) issues.push(`chỉ có ${examples.length} câu`)
  if (issues.length) bad++
  console.log(`${issues.length ? '✗' : '✓'} ${id} ${raw.word} (${raw.level})${flags.length ? ` [${flags.join(', ')}]` : ''}`)
  for (const d of issues) console.log(`    - ${d}`)
  if (raw.language === 'zh') for (const ex of entry.examples) console.log(`    ${ex.text}  ${ex.pinyin}`)
}
console.log(`\n${Object.keys(proposals).length - bad}/${Object.keys(proposals).length} mục đạt.`)
