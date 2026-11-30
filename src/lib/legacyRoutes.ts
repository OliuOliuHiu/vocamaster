/**
 * Đường dẫn tiếng Việt cũ → đường dẫn tiếng Anh mới. Giữ cho bookmarklet, phím tắt iPhone,
 * dấu trang và phiên học đang dở (lưu URL trong IndexedDB) vẫn mở đúng trang.
 */
const PATHS: [string, string][] = [
  ['/hoc/phien', '/learn/session'],
  ['/hoc/chu-de', '/learn/topics'],
  ['/hoc/hoi-thoai', '/learn/dialogues'],
  ['/hoc/ranh-tay', '/learn/hands-free'],
  ['/hoc/ghep-cap', '/learn/match'],
  ['/hoc/kiem-tra', '/learn/placement'],
  ['/hoc/noi-tu-do', '/learn/free-speaking'],
  ['/hoc', '/learn'],
  ['/kho/tu', '/library/words'],
  ['/kho', '/library'],
  ['/cai-dat/du-lieu', '/settings/decks'],
  ['/cai-dat/api', '/settings/api-keys'],
  ['/cai-dat/sao-luu', '/settings/backup'],
  ['/cai-dat/nguon', '/settings/sources'],
  ['/cai-dat', '/settings'],
  ['/them', '/add'],
  ['/thong-ke', '/stats'],
  ['/huong-dan', '/guide'],
  ['/bat-dau', '/onboarding'],
  ['/chia-se', '/share'],
]
const KEYS: Record<string, string> = { bo: 'deck', 'chu-de': 'theme', 'ngon-ngu': 'lang', cap: 'level', them: 'extra', 'che-do': 'mode', the: 'cards' }
const VALUES: Record<string, Record<string, string>> = {
  tab: { tu: 'words', cau: 'sentences', 'hang-loat': 'bulk', anh: 'photo', 'phu-de': 'subtitles', 'huong-dan': 'guide' },
  mode: { 'hay-quen': 'leech', 'da-ghim': 'starred', 'on-lai': 'review' },
}
const HASHES: Record<string, string> = { '#hoc-tap': '#study', '#nhac-hoc': '#reminder' }

/** URL mới tương ứng với một URL cũ; `null` nếu không phải đường dẫn cũ. */
export function legacyUrl(pathname: string, search = '', hash = ''): string | null {
  const hit = PATHS.find(([old]) => pathname === old || pathname.startsWith(old + '/'))
  if (!hit) return null
  const params = new URLSearchParams()
  for (const [k, v] of new URLSearchParams(search)) {
    const key = KEYS[k] ?? k
    params.append(key, VALUES[key]?.[v] ?? v)
  }
  const query = params.toString()
  return hit[1] + pathname.slice(hit[0].length) + (query ? `?${query}` : '') + (HASHES[hash] ?? hash)
}
