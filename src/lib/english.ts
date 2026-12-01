/** Xử lý từ tiếng Anh: tách token, sinh dạng biến đổi để tìm từ trong câu. */

// base past participle [other forms…]
const IRREGULAR_VERBS = `
be was were been am is are being|have had has having|do did done does doing|go went gone goes
arise arose arisen|awake awoke awoken|bear bore born borne|beat beat beaten|become became become
begin began begun|bend bent|bet bet|bind bound|bite bit bitten|bleed bled|blow blew blown
break broke broken|breed bred|bring brought|broadcast broadcast|build built|burn burnt burned
burst burst|buy bought|cast cast|catch caught|choose chose chosen|cling clung|come came come
cost cost|creep crept|cut cut|deal dealt|dig dug|draw drew drawn|dream dreamt dreamed
drink drank drunk|drive drove driven|eat ate eaten|fall fell fallen|feed fed|feel felt
fight fought|find found|flee fled|fling flung|fly flew flown|forbid forbade forbidden
forecast forecast|forget forgot forgotten|forgive forgave forgiven|freeze froze frozen
get got gotten|give gave given|grind ground|grow grew grown|hang hung hanged|hear heard
hide hid hidden|hit hit|hold held|hurt hurt|keep kept|kneel knelt|know knew known|lay laid
lead led|lean leant leaned|leap leapt leaped|learn learnt learned|leave left|lend lent|let let
lie lay lain lied|light lit lighted|lose lost|make made|mean meant|meet met|mislead misled
mistake mistook mistaken|overcome overcame overcome|overtake overtook overtaken|pay paid
prove proved proven|put put|quit quit|read read|rid rid|ride rode ridden|ring rang rung
rise rose risen|run ran run|say said|see saw seen|seek sought|sell sold|send sent|set set
sew sewed sewn|shake shook shaken|shed shed|shine shone|shoot shot|show showed shown
shrink shrank shrunk|shut shut|sing sang sung|sink sank sunk|sit sat|sleep slept|slide slid
sling slung|smell smelt smelled|speak spoke spoken|speed sped|spell spelt spelled
spend spent|spill spilt spilled|spin spun|spit spat|split split|spoil spoilt spoiled
spread spread|spring sprang sprung|stand stood|steal stole stolen|stick stuck|sting stung
stink stank stunk|strike struck stricken|string strung|strive strove striven|swear swore sworn
sweep swept|swell swelled swollen|swim swam swum|swing swung|take took taken|teach taught
tear tore torn|tell told|think thought|throw threw thrown|thrust thrust|tread trod trodden
understand understood|undertake undertook undertaken|upset upset|wake woke woken|wear wore worn
weave wove woven|weep wept|win won|wind wound|withdraw withdrew withdrawn|wring wrung
write wrote written|can could|will would|shall should|may might|must
`

const IRREGULAR_PLURALS = `
man men|woman women|child children|person people|tooth teeth|foot feet|mouse mice|goose geese
ox oxen|life lives|wife wives|knife knives|leaf leaves|half halves|wolf wolves|shelf shelves
thief thieves|loaf loaves|calf calves|potato potatoes|tomato tomatoes|hero heroes|echo echoes
crisis crises|analysis analyses|thesis theses|phenomenon phenomena|criterion criteria
medium media|datum data|cactus cacti|fungus fungi|nucleus nuclei|stimulus stimuli
`

const IRREGULAR_ADJ = `good better best|well better best|bad worse worst|far farther further farthest furthest|little less least|many more most|much more most`

function table(src: string): Map<string, string[]> {
  const map = new Map<string, string[]>()
  for (const group of src.split(/[|\n]/)) {
    const words = group.trim().split(/\s+/).filter(Boolean)
    if (words.length) map.set(words[0], words.slice(1))
  }
  return map
}

const VERBS = table(IRREGULAR_VERBS)
const PLURALS = table(IRREGULAR_PLURALS)
const ADJS = table(IRREGULAR_ADJ)

const VOWEL = /[aeiou]/

/** Tách câu thành token chữ thường; giữ dấu nháy trong từ (don't, o'clock), bỏ dấu câu. */
export function tokenizeEnglish(text: string): string[] {
  return (
    text
      .toLowerCase()
      .replace(/[’‘`]/g, "'")
      .match(/[a-z0-9]+(?:['.-][a-z0-9]+)*/g) ?? []
  )
}

function sForm(w: string): string {
  if (/(s|x|z|ch|sh)$/.test(w)) return w + 'es'
  if (/[^aeiou]y$/.test(w)) return w.slice(0, -1) + 'ies'
  return w + 's'
}

function shouldDouble(w: string): boolean {
  // stop → stopped; tránh: open, visit (không chắc) — sinh cả hai dạng nên chỉ cần heuristic rộng
  return /[^aeiou][aeiou][bcdfgklmnprstvz]$/.test(w) && !/[wxy]$/.test(w)
}

function verbForms(w: string): string[] {
  const forms = [w, sForm(w)]
  const stem = w.endsWith('e') && !w.endsWith('ee') ? w.slice(0, -1) : w
  if (w.endsWith('ie')) forms.push(w.slice(0, -2) + 'ying', w + 'd')
  else if (/[^aeiou]y$/.test(w)) forms.push(w.slice(0, -1) + 'ied', w + 'ing')
  else forms.push(stem + 'ed', stem + 'ing', w.endsWith('e') ? w + 'd' : w + 'ed', w + 'ing')
  if (shouldDouble(w)) {
    const last = w[w.length - 1]
    forms.push(w + last + 'ed', w + last + 'ing')
  }
  const irregular = VERBS.get(w)
  if (irregular) forms.push(...irregular)
  return forms
}

function nounForms(w: string): string[] {
  const forms = [w, sForm(w), w + "'s"]
  const irregular = PLURALS.get(w)
  if (irregular) forms.push(...irregular)
  if (w.endsWith('f')) forms.push(w.slice(0, -1) + 'ves')
  if (w.endsWith('fe')) forms.push(w.slice(0, -2) + 'ves')
  return forms
}

function adjForms(w: string): string[] {
  const irregular = ADJS.get(w)
  if (irregular) return [w, ...irregular]
  const forms = [w]
  if (w.length <= 7 && VOWEL.test(w)) {
    if (/[^aeiou]y$/.test(w)) forms.push(w.slice(0, -1) + 'ier', w.slice(0, -1) + 'iest')
    else if (w.endsWith('e')) forms.push(w + 'r', w + 'st')
    else {
      forms.push(w + 'er', w + 'est')
      if (shouldDouble(w)) forms.push(w + w[w.length - 1] + 'er', w + w[w.length - 1] + 'est')
    }
  }
  return forms
}

/**
 * Mọi dạng của một từ đơn theo loại từ (pos theo CEFR-J: noun, verb, adjective…).
 * Cố tình sinh rộng (thà thừa còn hơn bỏ sót) vì dùng để tìm câu chứa từ.
 */
export function englishWordForms(word: string, pos: readonly string[] = []): string[] {
  const w = word.toLowerCase()
  const forms = new Set<string>([w])
  const add = (list: string[]) => list.forEach((f) => forms.add(f))
  const isVerb = pos.some((p) => /verb|modal/.test(p))
  if (isVerb || pos.length === 0) add(verbForms(w))
  if (pos.includes('noun') || pos.length === 0) add(nounForms(w))
  if (pos.includes('adjective') || pos.includes('adverb')) add(adjForms(w))
  if (VERBS.has(w) && !isVerb && pos.length === 0) add(VERBS.get(w)!)
  return [...forms]
}

/** Các mẫu token cần khớp cho một headword (có thể nhiều từ: "look after", "according to"). */
export function englishMatchPatterns(headword: string, pos: readonly string[] = []): string[][] {
  const tokens = tokenizeEnglish(headword)
  if (tokens.length === 0) return []
  if (tokens.length === 1) return englishWordForms(tokens[0], pos).map((f) => [f])
  // Cụm từ: biến đổi từ đầu (thường là động từ: look after → looked after), phần sau giữ nguyên
  const [head, ...rest] = tokens
  const headForms = englishWordForms(head, pos.some((p) => /verb/.test(p)) ? ['verb'] : [])
  // Danh từ ghép: biến đổi từ cuối (alarm clock → alarm clocks)
  const lastForms = englishWordForms(tokens[tokens.length - 1], ['noun'])
  const patterns = headForms.map((f) => [f, ...rest])
  for (const f of lastForms) patterns.push([...tokens.slice(0, -1), f])
  return patterns
}

/** Câu (đã tách token) có chứa headword không. */
export function containsEnglishWord(sentenceTokens: readonly string[], patterns: readonly string[][]): boolean {
  for (const pattern of patterns) {
    outer: for (let i = 0; i + pattern.length <= sentenceTokens.length; i++) {
      for (let j = 0; j < pattern.length; j++) if (sentenceTokens[i + j] !== pattern[j]) continue outer
      return true
    }
  }
  return false
}

/**
 * Các dạng gốc có thể của một token đã biến đổi (worries → worry, meant → mean).
 * Chỉ trả về ứng viên mà englishWordForms(ứng viên) thực sự sinh ra token.
 */
export function englishLemmaCandidates(token: string): string[] {
  const t = token.toLowerCase()
  const guesses = new Set<string>([t])
  const add = (s: string) => s.length > 1 && guesses.add(s)
  if (t.endsWith('ies')) add(t.slice(0, -3) + 'y')
  if (t.endsWith('ied')) add(t.slice(0, -3) + 'y')
  if (t.endsWith('es')) add(t.slice(0, -2))
  if (t.endsWith('s')) add(t.slice(0, -1))
  if (t.endsWith("'s")) add(t.slice(0, -2))
  if (t.endsWith('ves')) (add(t.slice(0, -3) + 'f'), add(t.slice(0, -3) + 'fe'))
  for (const suf of ['ed', 'ing', 'er', 'est']) {
    if (!t.endsWith(suf)) continue
    const stem = t.slice(0, -suf.length)
    add(stem)
    add(stem + 'e')
    if (/(.)\1$/.test(stem)) add(stem.slice(0, -1))
    if (stem.endsWith('i')) add(stem.slice(0, -1) + 'y')
    if (suf === 'ing' && stem.endsWith('y')) add(stem.slice(0, -1) + 'ie')
  }
  if (t.endsWith('d')) add(t.slice(0, -1))
  for (const table of [VERBS, PLURALS, ADJS]) {
    for (const [base, forms] of table) if (forms.includes(t)) add(base)
  }
  return [...guesses].filter((g) => g === t || englishWordForms(g).includes(t) || englishWordForms(g, ['adjective']).includes(t))
}

const MODALS = new Set(['can', 'will', 'shall', 'may'])

/**
 * Dạng gốc chắc chắn của một dạng bất quy tắc (went → go, children → child).
 * Bỏ qua động từ khuyết thiếu và so sánh hơn (would/more là từ riêng, không nên đổi).
 */
export function irregularBaseForms(token: string): string[] {
  const t = token.toLowerCase().trim()
  const out: string[] = []
  for (const table of [VERBS, PLURALS]) for (const [base, forms] of table) if (base !== t && !MODALS.has(base) && forms.includes(t)) out.push(base)
  return out
}
