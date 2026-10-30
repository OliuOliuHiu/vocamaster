/** Tìm ảnh minh họa (Unsplash / Pexels / Pixabay) và lưu offline vào IndexedDB. */
import { db } from '@/db/db'
import type { ImageRef } from '@/db/types'

export type ImageProvider = 'unsplash' | 'pexels' | 'pixabay'

export interface ImageResult {
  id: string
  provider: ImageProvider
  thumb: string
  full: string
  author: string
  authorUrl: string
  sourceUrl: string
  /** Unsplash: phải gọi khi người dùng chọn ảnh (quy định API) */
  downloadLocation?: string
}

export class ImageSearchError extends Error {}

const UTM = 'utm_source=vocamaster&utm_medium=referral'

// ───────────── Chuẩn hóa kết quả từng dịch vụ (hàm thuần) ─────────────

interface UnsplashJson {
  results: { id: string; urls: { small: string; regular: string }; user: { name: string; links: { html: string } }; links: { html: string; download_location: string } }[]
}
export function normalizeUnsplash(json: UnsplashJson): ImageResult[] {
  return json.results.map((r) => ({
    id: `unsplash-${r.id}`,
    provider: 'unsplash',
    thumb: r.urls.small,
    full: r.urls.regular,
    author: r.user.name,
    authorUrl: `${r.user.links.html}?${UTM}`,
    sourceUrl: `${r.links.html}?${UTM}`,
    downloadLocation: r.links.download_location,
  }))
}

interface PexelsJson {
  photos: { id: number; url: string; photographer: string; photographer_url: string; src: { medium: string; large: string } }[]
}
export function normalizePexels(json: PexelsJson): ImageResult[] {
  return json.photos.map((p) => ({
    id: `pexels-${p.id}`,
    provider: 'pexels',
    thumb: p.src.medium,
    full: p.src.large,
    author: p.photographer,
    authorUrl: p.photographer_url,
    sourceUrl: p.url,
  }))
}

interface PixabayJson {
  hits: { id: number; pageURL: string; previewURL: string; webformatURL: string; user: string; user_id: number }[]
}
export function normalizePixabay(json: PixabayJson): ImageResult[] {
  return json.hits.map((h) => ({
    id: `pixabay-${h.id}`,
    provider: 'pixabay',
    thumb: h.webformatURL || h.previewURL,
    full: h.webformatURL,
    author: h.user,
    authorUrl: `https://pixabay.com/users/${h.user}-${h.user_id}/`,
    sourceUrl: h.pageURL,
  }))
}

export const PROVIDER_LABEL: Record<ImageProvider, string> = { unsplash: 'Unsplash', pexels: 'Pexels', pixabay: 'Pixabay' }

/** Dòng ghi nguồn theo yêu cầu của từng dịch vụ. */
export function attribution(ref: Pick<ImageRef, 'provider' | 'author'>): string {
  if (ref.provider === 'upload' || ref.provider === 'camera') return 'Ảnh của bạn'
  return `Ảnh: ${ref.author ?? '?'} / ${PROVIDER_LABEL[ref.provider as ImageProvider] ?? ref.provider}`
}

// ───────────── Gọi API ─────────────

export async function searchImages(provider: ImageProvider, query: string, key: string): Promise<ImageResult[]> {
  const q = encodeURIComponent(query)
  let res: Response
  try {
    if (provider === 'unsplash')
      res = await fetch(`https://api.unsplash.com/search/photos?query=${q}&per_page=6&content_filter=high`, { headers: { Authorization: `Client-ID ${key}` } })
    else if (provider === 'pexels') res = await fetch(`https://api.pexels.com/v1/search?query=${q}&per_page=6`, { headers: { Authorization: key } })
    else res = await fetch(`https://pixabay.com/api/?key=${encodeURIComponent(key)}&q=${q}&per_page=6&image_type=photo&safesearch=true`)
  } catch {
    throw new ImageSearchError('Mất kết nối mạng — không tìm được ảnh online. Bạn vẫn có thể tải ảnh lên hoặc chụp ảnh.')
  }
  const name = PROVIDER_LABEL[provider]
  if (res.status === 401 || res.status === 403) throw new ImageSearchError(`API key ${name} không hợp lệ. Kiểm tra trong Cài đặt → API key.`)
  if (res.status === 429) throw new ImageSearchError(`Đã hết hạn mức tìm ảnh của ${name} trong giờ này. Thử dịch vụ khác hoặc quay lại sau.`)
  if (!res.ok) throw new ImageSearchError(`${name} đang lỗi (HTTP ${res.status}).`)
  const json = await res.json()
  return provider === 'unsplash' ? normalizeUnsplash(json) : provider === 'pexels' ? normalizePexels(json) : normalizePixabay(json)
}

/** Thu nhỏ ảnh (cạnh dài ≤ max px) và nén WebP để lưu offline gọn nhẹ. */
export async function resizeImage(blob: Blob, max = 800): Promise<Blob> {
  const bitmap = await createImageBitmap(blob)
  const scale = Math.min(1, max / Math.max(bitmap.width, bitmap.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(bitmap.width * scale)
  canvas.height = Math.round(bitmap.height * scale)
  canvas.getContext('2d')!.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
  return new Promise((resolve, reject) => canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Không nén được ảnh'))), 'image/webp', 0.85))
}

/** Tải ảnh đã chọn về máy (theo đúng quy định ghi nhận lượt tải của Unsplash). */
export async function downloadImage(result: ImageResult, key?: string): Promise<Blob> {
  if (result.provider === 'unsplash' && result.downloadLocation && key) {
    fetch(result.downloadLocation, { headers: { Authorization: `Client-ID ${key}` } }).catch(() => {})
  }
  try {
    const res = await fetch(result.full)
    if (!res.ok) throw new Error()
    return await resizeImage(await res.blob())
  } catch {
    throw new ImageSearchError(`Không tải được ảnh từ ${PROVIDER_LABEL[result.provider]}. Thử ảnh khác hoặc dịch vụ khác.`)
  }
}

export async function storeImage(blob: Blob): Promise<string> {
  const id = `img-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`
  await db.images.put({ id, blob, createdAt: new Date() })
  return id
}
