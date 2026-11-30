/// <reference types="vitest/config" />
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import basicSsl from '@vitejs/plugin-basic-ssl'
import { VitePWA } from 'vite-plugin-pwa'

// DEV_HTTPS=1: HTTPS tự ký để thử mic/PWA trên điện thoại qua mạng LAN (cần secure context)
const useHttps = process.env.DEV_HTTPS === '1'
// VITE_USE_POLLING=1: polling cho file watcher (Windows/macOS mount qua Docker)
const usePolling = process.env.VITE_USE_POLLING === '1'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    ...(useHttps ? [basicSsl({ name: 'vocamaster-dev' })] : []),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'apple-touch-icon.png'],
      manifest: {
        name: 'VocaMaster — học từ vựng Anh, Trung',
        short_name: 'VocaMaster',
        description: 'Học từ vựng và câu tiếng Anh, tiếng Trung cho người Việt: ôn đúng lúc sắp quên, luyện đến khi nói được.',
        lang: 'vi',
        start_url: '/',
        scope: '/',
        display: 'standalone',
        orientation: 'portrait',
        background_color: '#fbf6ea',
        theme_color: '#fbf6ea',
        categories: ['education'],
        icons: [
          { src: '/pwa-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/pwa-512.png', sizes: '512x512', type: 'image/png' },
          { src: '/pwa-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
        // Android: bôi đen câu → Chia sẻ → VocaMaster
        share_target: { action: '/share', method: 'GET', params: { title: 'title', text: 'text', url: 'url' } },
        shortcuts: [
          { name: 'Bắt đầu học', url: '/learn/session', icons: [{ src: '/pwa-192.png', sizes: '192x192' }] },
          { name: 'Thêm từ', url: '/add', icons: [{ src: '/pwa-192.png', sizes: '192x192' }] },
        ],
      },
      workbox: {
        // Bộ dữ liệu lớn (public/data) không cache sẵn — lưu khi dùng lần đầu
        globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
        globIgnores: ['data/**'],
        maximumFileSizeToCacheInBytes: 4 * 1024 * 1024,
        // Nhắc học: periodicsync + bấm vào thông báo (xem public/reminder-sw.js)
        importScripts: ['/reminder-sw.js'],
        navigateFallback: '/index.html',
        navigateFallbackDenylist: [/^\/data\//],
        runtimeCaching: [
          { urlPattern: ({ url }) => url.pathname === '/data/manifest.json', handler: 'NetworkFirst', options: { cacheName: 'vm-manifest' } },
          {
            urlPattern: ({ url }) => url.pathname.startsWith('/data/'),
            handler: 'StaleWhileRevalidate',
            options: { cacheName: 'vm-data', expiration: { maxEntries: 40 } },
          },
          {
            urlPattern: ({ url }) => url.origin === 'https://fonts.googleapis.com' || url.origin === 'https://fonts.gstatic.com',
            handler: 'CacheFirst',
            options: { cacheName: 'vm-fonts', expiration: { maxEntries: 30, maxAgeSeconds: 60 * 60 * 24 * 365 }, cacheableResponse: { statuses: [0, 200] } },
          },
          {
            // Dữ liệu nét chữ (hanzi-writer) và mô hình OCR (tesseract) — tải một lần, dùng offline
            urlPattern: ({ url }) => url.origin === 'https://cdn.jsdelivr.net' || url.hostname.endsWith('tessdata.projectnaptha.com'),
            handler: 'CacheFirst',
            options: { cacheName: 'vm-cdn', expiration: { maxEntries: 600, maxAgeSeconds: 60 * 60 * 24 * 180 }, cacheableResponse: { statuses: [0, 200] } },
          },
        ],
      },
    }),
  ],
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
