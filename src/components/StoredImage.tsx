import { useEffect, useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '@/db/db'
import type { ImageRef } from '@/db/types'
import { attribution } from '@/lib/images'
import { cx } from './ui'

/** Hiện ảnh lưu offline trong IndexedDB, kèm dòng ghi nguồn nhỏ bên dưới. */
export function StoredImage({ image, className, caption = true }: { image: ImageRef; className?: string; caption?: boolean }) {
  const row = useLiveQuery(() => db.images.get(image.imageId), [image.imageId])
  const [url, setUrl] = useState<string | null>(null)
  useEffect(() => {
    if (!row) return
    const u = URL.createObjectURL(row.blob)
    setUrl(u)
    return () => URL.revokeObjectURL(u)
  }, [row])
  if (!url) return null
  return (
    <figure className="flex flex-col items-center gap-1">
      <img src={url} alt="" className={cx('rounded-2xl object-cover', className)} />
      {caption && (
        <figcaption className="text-[11px] text-slate-400">
          {image.authorUrl ? (
            <a href={image.authorUrl} target="_blank" rel="noreferrer" className="hover:underline">
              {attribution(image)}
            </a>
          ) : (
            attribution(image)
          )}
          {image.sourceUrl && (
            <>
              {' · '}
              <a href={image.sourceUrl} target="_blank" rel="noreferrer" className="hover:underline">
                nguồn
              </a>
            </>
          )}
        </figcaption>
      )}
    </figure>
  )
}
