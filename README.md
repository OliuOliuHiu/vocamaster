# VocaMaster

Web app học **tiếng Anh (A2–C1)** và **tiếng Trung (HSK 1–4)** cho người Việt: từ vựng gắn với câu thật, lặp lại ngắt quãng bằng FSRS, đích cuối là **nói được**.

> Trạng thái: **Giai đoạn 1** — môi trường Docker và khung dự án. Các phần còn lại sẽ được bổ sung theo từng giai đoạn.

## 1. Cài đặt

Máy chỉ cần **Docker** (Docker Desktop trên Windows/macOS, Docker Engine + Compose plugin trên Linux). Không cần cài Node.js hay npm: mọi lệnh đều chạy trong container.

```bash
git clone <repo> vocamaster && cd vocamaster
cp .env.example .env      # make up sẽ tự làm bước này nếu chưa có
make up                   # build image, tự cài thư viện, chạy dev server
```

Mở http://localhost:5173. Sửa code trong `src/` thì trình duyệt tự cập nhật (hot reload).

Lần chạy đầu, container tự chạy `npm install` vào volume `node_modules` (không nằm trên máy). Sau đó, mỗi khi `package.json` hoặc `package-lock.json` thay đổi, thư viện sẽ được cài lại tự động.

## 2. Lệnh thường dùng

| Make (Linux/macOS/WSL) | Docker Compose tương đương (Windows PowerShell) | Ý nghĩa |
|---|---|---|
| `make up` | `docker compose up -d --build app` | Chạy dev server |
| `make down` | `docker compose down` | Dừng |
| `make logs` | `docker compose logs -f app` | Xem log |
| `make shell` | `docker compose run --rm tools bash` | Shell trong container |
| `make install` | `docker compose run --rm tools npm install` | Cài/cập nhật thư viện |
| `make test` | `docker compose run --rm tools npm test` | Unit test (Vitest) |
| `make typecheck` | `docker compose run --rm tools npm run typecheck` | Kiểm tra kiểu |
| `make build` | `docker compose run --rm tools npm run build` | Build vào `dist/` |
| `make data-fetch` | `docker compose run --rm tools npm run data:fetch` | Tải dữ liệu gốc |
| `make data-normalize` | `docker compose run --rm tools npm run data:normalize` | Chuẩn hóa |
| `make data-enrich ARGS="--level A2 --limit 30"` | `docker compose run --rm tools npm run data:enrich -- --level A2 --limit 30` | Làm giàu bằng AI |
| `make data-validate` | `docker compose run --rm tools npm run data:validate` | Kiểm tra dữ liệu |
| `make prod` | `docker build -f Dockerfile.prod -t vocamaster:prod .` rồi `docker run -d --name vocamaster-prod -p 8080:80 vocamaster:prod` | Image nginx production ở cổng 8080 |

Thêm thư viện mới: `docker compose run --rm tools npm install <tên-gói>`.

> **Windows:** nên để mã nguồn trong WSL2 (ví dụ `\\wsl$\Ubuntu\home\...`) để hot reload nhanh. Nếu để trên ổ `C:` mà hot reload không chạy, đặt `VITE_USE_POLLING=1` trong `.env` rồi chạy lại `make up`.
>
> **Linux:** nếu UID/GID của bạn khác 1000 (`id -u`, `id -g`), sửa `HOST_UID`/`HOST_GID` trong `.env` rồi chạy `docker compose build`.

## 3. Thử trên điện thoại qua mạng LAN (HTTPS)

Micro, nhận dạng giọng nói và cài PWA đều cần **secure context** (HTTPS), nên khi mở bằng IP LAN phải bật HTTPS:

1. Trong `.env`, đặt `DEV_HTTPS=1`, rồi chạy `make up`.
2. Tìm IP LAN của máy tính: Linux dùng `hostname -I`, macOS dùng `ipconfig getifaddr en0`, Windows dùng `ipconfig` (dòng IPv4 Address).
3. Trên điện thoại (cùng Wi-Fi), mở `https://<IP-máy>:5173`.
4. Trình duyệt sẽ cảnh báo chứng chỉ tự ký. Chọn **Nâng cao → Tiếp tục truy cập** (Chrome) hoặc **Hiển thị chi tiết → truy cập trang web** (Safari).
5. Nếu không vào được, hãy mở cổng 5173 trên tường lửa của máy tính.

## 4. VS Code Dev Containers

Mở thư mục bằng VS Code, chọn **Reopen in Container**. VS Code dùng `docker-compose.yml` (service `app`), terminal chạy bên trong container, cổng 5173 được chuyển tiếp tự động.

## 5. Cấu trúc thư mục

```
scripts/        Pipeline dữ liệu (chạy trong service "tools")
data/raw/       Dữ liệu gốc tải về (không commit)
data/enriched/  Cache kết quả làm giàu bằng AI
public/data/    Bộ dữ liệu đóng gói cho app (en/, zh/)
src/            components, pages, features, db, hooks, lib
docker/         entrypoint dev, cấu hình nginx
```

`data/` nằm trong thư mục dự án được mount vào container, nên xóa container không làm mất dữ liệu.
