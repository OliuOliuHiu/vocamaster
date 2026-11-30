/** Hiệu ứng chúc mừng nhẹ (CSS thuần, tự tắt khi người dùng chọn giảm chuyển động). */
const COLORS = ['#2f4fb5', '#d14a2e', '#e0a43a', '#2f9e74', '#8fa8e8']

export function Confetti({ pieces = 36 }: { pieces?: number }) {
  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden motion-reduce:hidden" aria-hidden>
      {Array.from({ length: pieces }, (_, i) => (
        <span
          key={i}
          className="absolute top-[-12px] block h-3 w-2 rounded-sm"
          style={{
            left: `${(i * 97) % 100}%`,
            background: COLORS[i % COLORS.length],
            animation: `confetti-fall ${1.8 + (i % 5) * 0.35}s ease-in ${(i % 7) * 0.12}s forwards`,
            transform: `rotate(${i * 37}deg)`,
          }}
        />
      ))}
    </div>
  )
}
