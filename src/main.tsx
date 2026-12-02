import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './index.css'
import { registerSW } from 'virtual:pwa-register'
import { watchSystemTheme } from './lib/theme'
import { loadCloud } from './sync/config'

// Service worker: chạy offline, tự cập nhật khi có bản mới
registerSW({ immediate: true })
watchSystemTheme()
// Đồng bộ giữa các thiết bị (chỉ khi đã cấu hình VITE_DEXIE_CLOUD_URL)
void loadCloud()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
