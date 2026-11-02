/// <reference types="vitest/config" />
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import basicSsl from '@vitejs/plugin-basic-ssl'

// DEV_HTTPS=1: HTTPS tự ký để thử mic/PWA trên điện thoại qua mạng LAN (cần secure context)
const useHttps = process.env.DEV_HTTPS === '1'
// VITE_USE_POLLING=1: polling cho file watcher (Windows/macOS mount qua Docker)
const usePolling = process.env.VITE_USE_POLLING === '1'

export default defineConfig({
  plugins: [react(), tailwindcss(), ...(useHttps ? [basicSsl({ name: 'vocamaster-dev' })] : [])],
  // Gom sẵn thư viện khi khởi động dev server — tránh lỗi "Failed to fetch dynamically imported module"
  // khi Vite phát hiện thư viện mới giữa chừng (vd. pinyin-pro chỉ được import động)
  optimizeDeps: {
    include: [
      'pinyin-pro', 'ts-fsrs', 'dexie', 'dexie-react-hooks', 'zod', 'react-router', 'lucide-react',
      'emojilib', 'tesseract.js', '@anthropic-ai/sdk', '@anthropic-ai/sdk/helpers/beta/zod', 'hanzi-writer',
    ],
  },
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,
    watch: usePolling ? { usePolling: true, interval: 300 } : undefined,
  },
  preview: {
    host: '0.0.0.0',
    port: 4173,
  },
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts', 'scripts/**/*.test.ts'],
  },
})
