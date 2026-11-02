/** Giao diện sáng / tối / theo hệ thống (lưu trong localStorage, đọc sớm ở index.html). */
export type Theme = 'system' | 'light' | 'dark'

export function getTheme(): Theme {
  try {
    const t = localStorage.getItem('theme')
    return t === 'light' || t === 'dark' ? t : 'system'
  } catch {
    return 'system'
  }
}

const media = () => window.matchMedia('(prefers-color-scheme: dark)')

export function applyTheme(theme: Theme) {
  try {
    if (theme === 'system') localStorage.removeItem('theme')
    else localStorage.setItem('theme', theme)
  } catch {
    /* trình duyệt chặn lưu trữ: vẫn áp dụng cho phiên này */
  }
  const dark = theme === 'dark' || (theme === 'system' && media().matches)
  document.documentElement.classList.toggle('dark', dark)
}

/** Theo dõi hệ điều hành đổi sáng/tối khi đang ở chế độ "theo hệ thống". */
export function watchSystemTheme() {
  media().addEventListener('change', () => getTheme() === 'system' && applyTheme('system'))
}
