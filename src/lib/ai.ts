/**
 * Gọi AI (Claude, OpenAI hoặc Gemini) trực tiếp từ trình duyệt bằng API key người dùng nhập trong Cài đặt.
 * Key chỉ lưu trên máy người dùng; request đi thẳng tới máy chủ của nhà cung cấp.
 */
import { z } from 'zod'
import type { Language } from './data-schema'
import { TopicSchema } from './data-schema'
import type { AppSettings } from './settings'

export class AiError extends Error {}

export type AiProvider = 'claude' | 'openai' | 'gemini'
export const AI_PROVIDERS: AiProvider[] = ['claude', 'openai', 'gemini']
const PROVIDER_NAME: Record<AiProvider, string> = { claude: 'Claude', openai: 'OpenAI', gemini: 'Gemini' }
export const DEFAULT_MODEL: Record<AiProvider, string> = { claude: 'claude-sonnet-5-5', openai: 'gpt-5.6-sol', gemini: 'gemini-3.5-flash' }

/** Nhà cung cấp suy ra từ tên model: gpt-*, o1/o3… → OpenAI; gemini-* → Gemini; còn lại Claude. */
export const providerOf = (model: string): AiProvider => (/^(gpt-|o\d)/.test(model) ? 'openai' : model.startsWith('gemini-') ? 'gemini' : 'claude')

/**
 * Key + model để gọi AI, hoặc null nếu chưa có key AI nào.
 * Model đã chọn mà thiếu key của hãng đó thì dùng model mặc định của hãng đầu tiên có key.
 */
export function aiAccess(s: Pick<AppSettings, 'apiKeys' | 'aiModel'>): { key: string; model: string } | null {
  const own = s.apiKeys[providerOf(s.aiModel)]
  if (own) return { key: own, model: s.aiModel }
  const other = AI_PROVIDERS.find((p) => s.apiKeys[p])
  return other ? { key: s.apiKeys[other]!, model: DEFAULT_MODEL[other] } : null
}

function httpError(name: string, status: number, body: string): AiError {
  if (status === 401 || status === 403 || (status === 400 && /api[ _]?key/i.test(body))) return new AiError(`API key ${name} không hợp lệ. Kiểm tra lại trong Cài đặt → API key.`)
  if (status === 400 && /youtube|video|file_?uri/i.test(body)) return new AiError(`${name} không mở được video này: có thể video để riêng tư, giới hạn độ tuổi hoặc quá dài. Thử video công khai khác nhé.`)
  if (status === 404) return new AiError(`${name} không có model này (hoặc key chưa được dùng model này). Chọn model khác trong Cài đặt → API key.`)
  if (status === 429) return new AiError(`${name} đang giới hạn lượt gọi hoặc hết hạn mức. Đợi một chút hoặc kiểm tra billing.`)
  if (status >= 500) return new AiError(`Máy chủ ${name} đang lỗi tạm thời. Thử lại sau ít phút.`)
  return new AiError(`Lỗi ${name} API (HTTP ${status}).`)
}

async function call(provider: Exclude<AiProvider, 'claude'>, url: string, init: RequestInit): Promise<unknown> {
  const name = PROVIDER_NAME[provider]
  let res: Response
  try {
    res = await fetch(url, init)
  } catch {
    throw new AiError(navigator.onLine ? `Không kết nối được tới ${name}. Thử lại sau.` : `Mất kết nối mạng — không gọi được ${name}.`)
  }
  if (!res.ok) throw httpError(name, res.status, await res.text().catch(() => ''))
  return res.json()
}

const GEMINI = 'https://generativelanguage.googleapis.com/v1beta/models'
const openaiHeaders = (key: string) => ({ 'Content-Type': 'application/json', Authorization: `Bearer ${key}` })
const geminiHeaders = (key: string) => ({ 'Content-Type': 'application/json', 'x-goog-api-key': key })

/** Kiểm tra key OpenAI/Gemini bằng cách liệt kê model (miễn phí). Lỗi → AiError tiếng Việt. */
export async function checkProviderKey(provider: Exclude<AiProvider, 'claude'>, apiKey: string): Promise<void> {
  if (provider === 'openai') await call(provider, 'https://api.openai.com/v1/models', { headers: openaiHeaders(apiKey) })
  else await call(provider, `${GEMINI}?pageSize=1`, { headers: geminiHeaders(apiKey) })
}

/** OpenAI / Gemini: ép trả JSON theo schema (structured output), rồi kiểm lại bằng zod. */
async function parseJson<T extends z.ZodType>(provider: Exclude<AiProvider, 'claude'>, apiKey: string, model: string, system: string, user: string, schema: T): Promise<z.infer<T>> {
  const { $schema: _drop, ...json } = z.toJSONSchema(schema, { io: 'output' }) as Record<string, unknown>
  let text: string | undefined
  if (provider === 'openai') {
    const data = (await call(provider, 'https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: openaiHeaders(apiKey),
      body: JSON.stringify({
        model,
        messages: [{ role: 'system', content: system }, { role: 'user', content: user }],
        response_format: { type: 'json_schema', json_schema: { name: 'result', strict: true, schema: json } },
      }),
    })) as { choices?: { message?: { content?: string; refusal?: string } }[] }
    const msg = data.choices?.[0]?.message
    if (msg?.refusal) throw new AiError('OpenAI từ chối xử lý nội dung này.')
    text = msg?.content
  } else {
    const data = (await call(provider, `${GEMINI}/${encodeURIComponent(model)}:generateContent`, {
      method: 'POST',
      headers: geminiHeaders(apiKey),
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: system }] },
        contents: [{ role: 'user', parts: [{ text: user }] }],
        generationConfig: { responseMimeType: 'application/json', responseJsonSchema: json },
      }),
    })) as { candidates?: { content?: { parts?: { text?: string }[] } }[] }
    text = data.candidates?.[0]?.content?.parts?.map((p) => p.text ?? '').join('')
  }
  let raw: unknown
  try {
    raw = JSON.parse(text ?? '')
  } catch {
    raw = undefined
  }
  const parsed = schema.safeParse(raw)
  if (!parsed.success) throw new AiError(`${PROVIDER_NAME[provider]} trả về dữ liệu không đúng định dạng. Thử lại nhé.`)
  return parsed.data as z.infer<T>
}

async function getClient(apiKey: string) {
  const { default: Anthropic } = await import('@anthropic-ai/sdk')
  return new Anthropic({ apiKey, dangerouslyAllowBrowser: true, maxRetries: 2 })
}

function toAiError(e: unknown): AiError {
  const err = e as { status?: number; message?: string; name?: string }
  if (err.status === 401) return new AiError('API key Claude không hợp lệ. Kiểm tra lại trong Cài đặt → API key.')
  if (err.status === 429) return new AiError('Claude API đang giới hạn tốc độ. Đợi một chút rồi thử lại.')
  if (err.status === 400 && /credit/i.test(err.message ?? '')) return new AiError('Tài khoản Claude API đã hết credit. Nạp thêm tại console.anthropic.com → Billing.')
  if (err.status && err.status >= 500) return new AiError('Máy chủ Claude đang lỗi tạm thời. Thử lại sau ít phút.')
  if (!navigator.onLine || err.name === 'APIConnectionError' || err.name === 'TypeError') return new AiError('Mất kết nối mạng — không gọi được Claude API.')
  return new AiError(`Lỗi Claude API: ${err.message ?? String(e)}`)
}

/** Kiểm tra key Claude bằng cách liệt kê model (miễn phí, không tốn token). Lỗi → AiError với thông báo tiếng Việt. */
export async function checkClaudeKey(apiKey: string): Promise<void> {
  try {
    const client = await getClient(apiKey)
    await client.models.list({ limit: 1 })
  } catch (e) {
    throw toAiError(e)
  }
}

async function parse<T extends z.ZodType>(apiKey: string, model: string, system: string, user: string, schema: T): Promise<z.infer<T>> {
  const provider = providerOf(model)
  if (provider !== 'claude') return parseJson(provider, apiKey, model, system, user, schema)
  try {
    const client = await getClient(apiKey)
    const { betaZodOutputFormat } = await import('@anthropic-ai/sdk/helpers/beta/zod')
    const res = await client.beta.messages.parse({
      model,
      max_tokens: 6000,
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      output_config: { effort: 'low', format: betaZodOutputFormat(schema) },
      system,
      messages: [{ role: 'user', content: user }],
    })
    if (res.stop_reason === 'refusal') throw new AiError('Claude từ chối xử lý nội dung này.')
    if (!res.parsed_output) throw new AiError('Claude trả về dữ liệu không đúng định dạng. Thử lại nhé.')
    return res.parsed_output as z.infer<T>
  } catch (e) {
    throw e instanceof AiError ? e : toAiError(e)
  }
}

const COMMON = `You help Vietnamese adults learn everyday {LANG}. All Vietnamese must sound natural (not word-by-word), with natural pronouns and particles. Example sentences: everyday spoken style, short ({MAX}), simple vocabulary.`
const langName = (l: Language) => (l === 'en' ? 'English' : 'Mandarin Chinese (Simplified)')
const maxLen = (l: Language) => (l === 'en' ? 'max 15 words' : 'max 20 characters')

export const AiWordInfo = z.object({
  meaningVi: z.string(),
  meaningEn: z.string(),
  ipa: z.string(),
  pos: z.string(),
  hanViet: z.string(),
  usageNote: z.string(),
  emoji: z.string(),
  isAbstract: z.boolean(),
  topic: TopicSchema,
  examples: z.array(z.object({ text: z.string(), vi: z.string() })),
})
export type AiWordInfo = z.infer<typeof AiWordInfo>

export function aiWordInfo(apiKey: string, model: string, input: { word: string; language: Language; pinyin?: string; context?: string }) {
  const system = `${COMMON.replace('{LANG}', langName(input.language)).replace('{MAX}', maxLen(input.language))}
Return for the given word: meaningVi (short gloss, 1–3 senses separated by "; "), meaningEn (short), ipa (General American IPA in slashes; "" for Chinese), pos (e.g. "verb", "noun"), hanViet (Sino-Vietnamese reading in lowercase for Chinese; "" for English), usageNote (1–2 short Vietnamese sentences: most useful tip or common mistake), emoji (one), isAbstract (true if a photo would not help), topic, and exactly 2 examples that contain the word itself.${input.pinyin ? ' The reading is fixed — use the word with exactly that pinyin.' : ''}`
  const user = JSON.stringify({ word: input.word, ...(input.pinyin ? { pinyin: input.pinyin } : {}), ...(input.context ? { seenIn: input.context } : {}) })
  return parse(apiKey, model, system, user, AiWordInfo)
}

export const AiSentenceInfo = z.object({
  translationVi: z.string(),
  usageNote: z.string(),
  register: z.enum(['casual', 'neutral', 'formal']),
  keywords: z.array(z.string()),
  emoji: z.string(),
})
export type AiSentenceInfo = z.infer<typeof AiSentenceInfo>

export function aiSentenceInfo(apiKey: string, model: string, input: { text: string; language: Language }) {
  const system = `${COMMON.replace('{LANG}', langName(input.language)).replace('{MAX}', maxLen(input.language))}
For the given sentence a learner captured from real life, return: translationVi (natural Vietnamese a native speaker would say), usageNote (1–2 short Vietnamese sentences: when/how natives use it, any slang or structure worth noticing), register, keywords (1–3 words or set phrases from the sentence worth learning, copied exactly as they appear in the sentence), emoji (one).`
  return parse(apiKey, model, system, input.text, AiSentenceInfo)
}

export const AiSpeakingFeedback = z.object({
  usesWord: z.boolean(),
  isCorrect: z.boolean(),
  score: z.number(),
  corrected: z.string(),
  natural: z.string(),
  feedbackVi: z.string(),
  meaningVi: z.string(),
})
export type AiSpeakingFeedback = z.infer<typeof AiSpeakingFeedback>

/**
 * Luyện nói tự do: người học tự đặt một câu có dùng từ đích, AI chấm ngữ pháp, cách dùng từ,
 * độ tự nhiên và gợi ý câu hay hơn. `spoken`: câu đến từ nhận dạng giọng nói (có thể sai chính tả, thiếu dấu câu).
 */
export function aiSpeakingFeedback(apiKey: string, model: string, input: { language: Language; word: string; meaningVi?: string; sentence: string; spoken: boolean }) {
  const system = `You are a warm, precise ${langName(input.language)} speaking coach for Vietnamese adults. The learner made up their own sentence using a target word.
${input.spoken ? 'The sentence came from speech recognition: ignore capitalization, punctuation and obvious recognition slips; judge what they meant to say.' : 'The sentence was typed.'}
Return:
- usesWord: whether the sentence uses the target word (any inflected form counts; for Chinese, the exact word).
- isCorrect: true only if the sentence is grammatical and uses the word with a fitting meaning.
- score: 0–100 for grammar + word usage + naturalness together. 90+ means a native speaker would say it as is.
- corrected: the learner's sentence with the minimum changes needed to be correct (identical if already correct).
- natural: how a native speaker would most naturally say the same idea in everyday speech (${maxLen(input.language)}).
- feedbackVi: 1–3 short, encouraging sentences in natural Vietnamese: what was good, the main mistake and why, one tip. No markdown.
- meaningVi: natural Vietnamese translation of the corrected sentence.`
  const user = JSON.stringify({ targetWord: input.word, ...(input.meaningVi ? { targetMeaningVi: input.meaningVi } : {}), learnerSentence: input.sentence })
  return parse(apiKey, model, system, user, AiSpeakingFeedback)
}

// ───────────── Chép chính tả từ video YouTube (chỉ Gemini đọc được link YouTube) ─────────────

export const AiVideoTranscript = z.object({
  /** false nếu đoạn video không có lời nói bằng ngôn ngữ đã chọn */
  hasSpeech: z.boolean(),
  title: z.string(),
  titleVi: z.string(),
  level: z.string(),
  theme: z.string(),
  lines: z.array(
    z.object({
      start: z.number(),
      end: z.number(),
      text: z.string(),
      vi: z.string(),
      blank: z.string(),
    }),
  ),
})
export type AiVideoTranscript = z.infer<typeof AiVideoTranscript>

/**
 * Gemini xem một đoạn video YouTube (công khai) và chép lại lời nói thành từng câu kèm mốc thời gian.
 * Chỉ gửi đoạn [startSec, endSec) để tốn ít token.
 */
export async function aiTranscribeYouTube(
  apiKey: string,
  model: string,
  input: { url: string; language: Language; startSec: number; endSec: number; levels: readonly string[]; themes: readonly string[] },
): Promise<AiVideoTranscript> {
  const lang = langName(input.language)
  const system = `You transcribe ${lang} speech from a video for a dictation exercise for Vietnamese learners.
Only transcribe the part of the video from ${input.startSec}s to ${input.endSec}s. Transcribe exactly what is said, word for word (verbatim, no paraphrasing, no summarising); skip music, sound effects and speech in other languages.${input.language === 'zh' ? ' Use Simplified Chinese characters and Chinese punctuation.' : ' Use standard spelling and punctuation; write numbers as spoken words only when clearer.'}
Split into natural sentences of ${input.language === 'zh' ? '4–25 characters' : '3–20 words'}; split longer sentences at a natural pause.
For each line: start and end = absolute time in the video in seconds (decimals allowed), as tight as possible around the spoken words; text; vi = natural Vietnamese translation; blank = the single most useful word or short phrase copied exactly from text (for a fill-in-the-blank exercise).
Also return: hasSpeech (false if there is no ${lang} speech in that part), title (short, in ${lang}, describing the content), titleVi, level = the closest of ${input.levels.join(', ')} for this speech, theme = the closest of ${input.themes.join(', ')}.`
  const { $schema: _drop, ...json } = z.toJSONSchema(AiVideoTranscript, { io: 'output' }) as Record<string, unknown>
  const data = (await call('gemini', `${GEMINI}/${encodeURIComponent(model)}:generateContent`, {
    method: 'POST',
    headers: geminiHeaders(apiKey),
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: system }] },
      contents: [
        {
          role: 'user',
          parts: [
            { fileData: { fileUri: input.url }, videoMetadata: { startOffset: `${input.startSec}s`, endOffset: `${input.endSec}s` } },
            { text: `Transcribe ${input.startSec}s–${input.endSec}s.` },
          ],
        },
      ],
      generationConfig: { responseMimeType: 'application/json', responseJsonSchema: json, mediaResolution: 'MEDIA_RESOLUTION_LOW' },
    }),
  })) as { candidates?: { content?: { parts?: { text?: string }[] }; finishReason?: string }[]; promptFeedback?: { blockReason?: string } }
  if (data.promptFeedback?.blockReason) throw new AiError('Gemini không xử lý được video này (bị chặn). Thử video khác nhé.')
  const text = data.candidates?.[0]?.content?.parts?.map((p) => p.text ?? '').join('')
  let raw: unknown
  try {
    raw = JSON.parse(text ?? '')
  } catch {
    raw = undefined
  }
  const parsed = AiVideoTranscript.safeParse(raw)
  if (!parsed.success) throw new AiError('Gemini trả về dữ liệu không đúng định dạng. Thử lại nhé.')
  return parsed.data
}
