import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './index.css'
import { registerSW } from 'virtual:pwa-register'
import { watchSystemTheme } from './lib/theme'

// Service worker: chạy offline, tự cập nhật khi có bản mới
registerSW({ immediate: true })
watchSystemTheme()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
