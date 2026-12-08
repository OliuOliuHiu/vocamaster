/** Thử kết nối bằng API key người dùng vừa nhập, trước khi cho lưu. Gọi rẻ nhất có thể (1 request nhỏ). */
import type { AppSettings } from './settings'

export type KeyName = keyof AppSettings['apiKeys']

const LABEL: Record<KeyName, string> = { claude: 'Claude', openai: 'OpenAI', gemini: 'Gemini', unsplash: 'Unsplash', pexels: 'Pexels', pixabay: 'Pixabay' }

/** Thành công thì trả về; key sai hoặc lỗi mạng thì ném Error kèm thông báo tiếng Việt. */
export async function checkApiKey(name: KeyName, key: string): Promise<void> {
  if (name === 'claude') {
    const { checkClaudeKey } = await import('./ai')
    return checkClaudeKey(key)
  }
  if (name === 'openai' || name === 'gemini') {
    const { checkProviderKey } = await import('./ai')
    return checkProviderKey(name, key)
  }
  let res: Response
  try {
    if (name === 'unsplash') res = await fetch('https://api.unsplash.com/photos?per_page=1', { headers: { Authorization: `Client-ID ${key}` } })
    else if (name === 'pexels') res = await fetch('https://api.pexels.com/v1/curated?per_page=1', { headers: { Authorization: key } })
    else res = await fetch(`https://pixabay.com/api/?key=${encodeURIComponent(key)}&q=test&per_page=3`)
  } catch {
    throw new Error(navigator.onLine ? `Không kết nối được tới ${LABEL[name]}. Thử lại sau.` : 'Mất kết nối mạng — không kiểm tra được key.')
  }
  // Pixabay báo key sai bằng HTTP 400
  if (res.status === 401 || res.status === 403 || (name === 'pixabay' && res.status === 400))
    throw new Error(`Key ${LABEL[name]} không đúng. Kiểm tra lại đã copy đủ${name === 'unsplash' ? ' Access Key (không phải Secret Key)' : ''}.`)
  if (res.status === 429) throw new Error(`${LABEL[name]} đang giới hạn lượt gọi — key có vẻ đúng nhưng hãy thử kiểm tra lại sau ít phút.`)
  if (!res.ok) throw new Error(`${LABEL[name]} đang lỗi (HTTP ${res.status}). Thử lại sau.`)
}
