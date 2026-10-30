/**
 * Tải dữ liệu gốc vào data/raw/. Đã có file thì bỏ qua (dùng --force để tải lại).
 *   make data-fetch            make data-fetch ARGS="--force"
 */
import { createWriteStream, renameSync, statSync, unlinkSync } from 'node:fs'
import { join } from 'node:path'
import { Readable } from 'node:stream'
import { pipeline } from 'node:stream/promises'
import { RAW_DIR, ensureDir, fileExists, log, parseArgs } from './lib/common'

interface Source {
  file: string
  url: string
  note: string
}

const TATOEBA = 'https://downloads.tatoeba.org/exports/per_language'

export const SOURCES: Source[] = [
  {
    file: 'cefrj-vocabulary-profile-1.5.csv',
    url: 'https://raw.githubusercontent.com/openlanguageprofiles/olp-en-cefrj/master/cefrj-vocabulary-profile-1.5.csv',
    note: 'CEFR-J Vocabulary Profile 1.5 (A1–B2)',
  },
  {
    file: 'octanove-vocabulary-profile-c1c2-1.0.csv',
    url: 'https://raw.githubusercontent.com/openlanguageprofiles/olp-en-cefrj/master/octanove-vocabulary-profile-c1c2-1.0.csv',
    note: 'Octanove Vocabulary Profile C1/C2',
  },
  {
    file: 'complete-hsk.json',
    url: 'https://raw.githubusercontent.com/drkameleon/complete-hsk-vocabulary/main/complete.json',
    note: 'complete-hsk-vocabulary (HSK 2.0 + 3.0)',
  },
  {
    file: 'cedict.txt.gz',
    url: 'https://www.mdbg.net/chinese/export/cedict/cedict_1_0_ts_utf-8_mdbg.txt.gz',
    note: 'CC-CEDICT',
  },
  {
    // Repo gốc github.com/ph0ngp/CVDICT không còn truy cập được; bản sao nguyên vẹn (kèm header giấy phép)
    file: 'CVDICT.u8',
    url: 'https://raw.githubusercontent.com/phucbm/xue-hanzi/HEAD/src/data/CVDICT.u8',
    note: 'CVDICT — từ điển Trung–Việt (CC BY-SA 4.0, Phong Phan)',
  },
  { file: 'eng_sentences.tsv.bz2', url: `${TATOEBA}/eng/eng_sentences.tsv.bz2`, note: 'Tatoeba câu tiếng Anh' },
  { file: 'cmn_sentences.tsv.bz2', url: `${TATOEBA}/cmn/cmn_sentences.tsv.bz2`, note: 'Tatoeba câu tiếng Trung' },
  { file: 'vie_sentences.tsv.bz2', url: `${TATOEBA}/vie/vie_sentences.tsv.bz2`, note: 'Tatoeba câu tiếng Việt' },
  { file: 'vie-eng_links.tsv.bz2', url: `${TATOEBA}/vie/vie-eng_links.tsv.bz2`, note: 'Tatoeba liên kết vie–eng' },
  { file: 'cmn-vie_links.tsv.bz2', url: `${TATOEBA}/cmn/cmn-vie_links.tsv.bz2`, note: 'Tatoeba liên kết cmn–vie' },
  { file: 'cmn-eng_links.tsv.bz2', url: `${TATOEBA}/cmn/cmn-eng_links.tsv.bz2`, note: 'Tatoeba liên kết cmn–eng' },
]

async function download(src: Source, force: boolean): Promise<boolean> {
  const dest = join(RAW_DIR, src.file)
  if (!force && fileExists(dest)) {
    log('fetch', `✓ ${src.file} (đã có, bỏ qua)`)
    return true
  }
  const tmp = `${dest}.part`
  try {
    const res = await fetch(src.url, { redirect: 'follow' })
    if (!res.ok || !res.body) throw new Error(`HTTP ${res.status}`)
    await pipeline(Readable.fromWeb(res.body), createWriteStream(tmp))
    renameSync(tmp, dest)
    const mb = (statSync(dest).size / 1024 / 1024).toFixed(1)
    log('fetch', `✓ ${src.file} — ${mb} MB`)
    return true
  } catch (err) {
    if (fileExists(tmp)) unlinkSync(tmp)
    log('fetch', `✗ ${src.file}: ${(err as Error).message}`)
    return false
  }
}

async function main() {
  const args = parseArgs()
  ensureDir(RAW_DIR)
  const failed: Source[] = []
  for (const src of SOURCES) {
    if (!(await download(src, args.force === true))) failed.push(src)
  }
  if (failed.length) {
    console.log('\nKhông tải được một số file. Hãy tải thủ công và đặt vào data/raw/ với đúng tên:')
    for (const s of failed) console.log(`  - ${s.note}\n    ${s.url}\n    → data/raw/${s.file}`)
    process.exitCode = 1
  } else {
    console.log('\nĐã tải đủ dữ liệu gốc. Bước tiếp theo: make data-normalize')
  }
}

await main()
