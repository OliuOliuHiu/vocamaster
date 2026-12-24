/**
 * Chạy `fn` không chồng lên nhau. Gọi trong lúc đang chạy thì chạy thêm đúng một lần nữa sau đó,
 * nên không tín hiệu nào bị bỏ sót. Promise trả về xong khi mọi lượt chạy đã xong.
 */
export function coalesce(fn: () => Promise<void>): () => Promise<void> {
  let running: Promise<void> | undefined
  let again = false
  return () => {
    again = true
    return (running ??= (async () => {
      try {
        while (again) {
          again = false
          await fn()
        }
      } finally {
        running = undefined
      }
    })())
  }
}
