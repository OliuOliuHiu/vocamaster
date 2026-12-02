/** Địa chỉ DB trên Dexie Cloud (tạo bằng `npx dexie-cloud create`). Để trống = không bật đồng bộ, app chỉ lưu trên máy. */
export const SYNC_URL: string | undefined = import.meta.env.VITE_DEXIE_CLOUD_URL || undefined

let loaded: Promise<typeof import('./cloud')> | undefined
/** Nạp module đồng bộ (kèm dexie-cloud-addon) chỉ khi đã cấu hình */
export function loadCloud() {
  if (!SYNC_URL) return undefined
  return (loaded ??= import('./cloud').then((m) => (m.initSync(), m)))
}
