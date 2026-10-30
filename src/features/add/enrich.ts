import { db } from '@/db/db'
import type { Example } from '@/lib/data-schema'
import type { WordCard } from '@/db/types'
import { aiWordInfo } from '@/lib/ai'
import { toPinyin } from './store'

/**
 * "Làm giàu từ này": AI điền phần còn thiếu của một thẻ từ (nghĩa Việt, IPA, ghi chú,
 * Hán Việt, emoji, câu ví dụ). Nghĩa từ từ điển (CVDICT) được thay bằng nghĩa AI gọn hơn;
 * nội dung người dùng tự gõ được giữ nguyên.
 */
export async function enrichWordWithAi(card: WordCard, apiKey: string, model: string): Promise<void> {
  const info = await aiWordInfo(apiKey, model, { word: card.word, language: card.language, pinyin: card.pinyin })
  const keepVi = card.meaningVi && card.meaningViSource === 'user'
  const aiExamples: Example[] = await Promise.all(
    info.examples.map(async (e) => ({
      text: e.text,
      vi: e.vi,
      source: 'ai' as const,
      viSource: 'ai' as const,
      ...(card.language === 'zh' ? { pinyin: await toPinyin(e.text) } : {}),
    })),
  )
  const withVi = card.examples.filter((e) => e.vi)
  await db.words.update(card.id, {
    meaningVi: keepVi ? card.meaningVi : info.meaningVi,
    meaningViSource: keepVi ? 'user' : 'ai',
    ...(card.language === 'en' && !card.meaningEn.length ? { meaningEn: [info.meaningEn] } : {}),
    ipa: card.ipa || info.ipa || undefined,
    pos: card.pos.length ? card.pos : [info.pos],
    hanViet: card.hanViet || info.hanViet || undefined,
    usageNote: card.usageNote || info.usageNote,
    emoji: card.emoji || info.emoji,
    isAbstract: info.isAbstract,
    topic: card.topic ?? info.topic,
    // Giữ câu đã có bản dịch tiếng Việt, bổ sung câu AI cho đủ 2 câu
    examples: [...withVi, ...aiExamples].slice(0, Math.max(2, withVi.length)),
    enriched: true,
    updatedAt: new Date(),
  })
}
