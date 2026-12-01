/**
 * Gọi Claude API trực tiếp từ trình duyệt bằng API key người dùng nhập trong Cài đặt.
 * Key chỉ lưu trên máy người dùng; request đi thẳng tới api.anthropic.com.
 */
import { z } from 'zod'
import type { Language } from './data-schema'
import { TopicSchema } from './data-schema'

export class AiError extends Error {}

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
