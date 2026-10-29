import { createReadStream, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { createInterface } from 'node:readline'
import { createGunzip } from 'node:zlib'
import type { Readable } from 'node:stream'
import bz2 from 'unbzip2-stream'

export const ROOT = process.cwd()
export const RAW_DIR = join(ROOT, 'data/raw')
export const NORMALIZED_DIR = join(ROOT, 'data/normalized')
export const ENRICHED_DIR = join(ROOT, 'data/enriched')
export const PUBLIC_DATA_DIR = join(ROOT, 'public/data')

export function ensureDir(path: string) {
  mkdirSync(path, { recursive: true })
}

export function readJson<T>(path: string): T {
  return JSON.parse(readFileSync(path, 'utf8')) as T
}

/** Ghi JSON. pretty=false cho file đóng gói (nhỏ gọn). */
export function writeJson(path: string, data: unknown, pretty = true) {
  ensureDir(dirname(path))
  writeFileSync(path, pretty ? JSON.stringify(data, null, 2) + '\n' : JSON.stringify(data))
}

export function fileExists(path: string) {
  return existsSync(path)
}

/** Đọc từng dòng của file văn bản, tự giải nén .gz / .bz2. */
export async function* readLines(path: string): AsyncGenerator<string> {
  let stream: Readable = createReadStream(path)
  if (path.endsWith('.gz')) stream = stream.pipe(createGunzip())
  else if (path.endsWith('.bz2')) stream = stream.pipe(bz2())
  const rl = createInterface({ input: stream, crlfDelay: Infinity })
  for await (const line of rl) yield line
}

/** Tham số dòng lệnh dạng --key value / --flag. */
export function parseArgs(argv = process.argv.slice(2)): Record<string, string | true> {
  const out: Record<string, string | true> = {}
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i]
    if (!a.startsWith('--')) continue
    const key = a.slice(2)
    const next = argv[i + 1]
    if (next !== undefined && !next.startsWith('--')) {
      out[key] = next
      i++
    } else out[key] = true
  }
  return out
}

/** Bộ sinh số ngẫu nhiên có seed (mulberry32) để lấy mẫu lặp lại được. */
export function seededRandom(seed: number) {
  let t = seed >>> 0
  return () => {
    t = (t + 0x6d2b79f5) >>> 0
    let r = Math.imul(t ^ (t >>> 15), 1 | t)
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296
  }
}

export function log(step: string, msg: string) {
  console.log(`[${step}] ${msg}`)
}
