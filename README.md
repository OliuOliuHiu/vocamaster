# VocaMaster

Web app học **tiếng Anh (A2–C1)** và **tiếng Trung (HSK 1–4)** cho người Việt: từ vựng gắn với câu thật, lặp lại ngắt quãng bằng FSRS, đích cuối là **nói được**.

> Trạng thái: **Giai đoạn 6** — phiên học (FSRS, thang 0–4), bài nói, hội thoại mini, nghe rảnh tay, Thêm từ của tôi, Bắt câu (Thêm nhanh, Inbox, OCR, phụ đề, bookmarklet, chia sẻ). Các phần còn lại sẽ được bổ sung theo từng giai đoạn.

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

## 3. Pipeline dữ liệu

Bốn bước, mỗi bước chạy được lại độc lập:

```bash
make data-fetch       # 1. Tải nguồn gốc vào data/raw/ (~40 MB, bỏ qua file đã có; ARGS="--force" để tải lại)
make data-normalize   # 2. Chuẩn hóa → data/normalized/ (~30 giây)
make data-enrich ARGS="--lang en --limit 30"   # 3. Làm giàu bằng Claude API (chạy thử)
make data-validate    # 4. Kiểm tra + đóng gói → data/report.md, data/samples.md, public/data/
```

**Bước 3, làm giàu bằng AI.** Bước này cần `ANTHROPIC_API_KEY` trong `.env`. Model mặc định là `claude-sonnet-5-5`, đổi được bằng `ENRICH_MODEL` hoặc `--model`. Trước khi chạy, script in số lô, số lần gọi API và chi phí ước tính rồi hỏi xác nhận. Kết quả được lưu theo từng lô vào `data/enriched/`. Nếu bị dừng giữa chừng, chỉ cần chạy lại: những mục đã xong sẽ được bỏ qua.

| Tùy chọn | Ý nghĩa |
|---|---|
| `--lang en\|zh` | Chỉ một ngôn ngữ |
| `--level B1` / `--level HSK2` | Chỉ một cấp |
| `--limit 30` | Chỉ N mục phổ biến nhất chưa làm giàu |
| `--batch 25` `--concurrency 3` | Số từ mỗi lần gọi API, số lần gọi chạy song song |
| `--effort low\|medium\|high` | Mức suy luận của model (mặc định `medium`) |
| `--yes` | Không hỏi xác nhận |
| `--batch-api` | Gửi qua Message Batches API: **rẻ 50%**, thường xong trong 1 giờ (tối đa 24 giờ); script tự chờ và lấy kết quả |
| `--collect` | Lấy kết quả batch đã gửi (dùng khi lệnh `--batch-api` bị ngắt giữa chừng) |

Chưa làm giàu thì app vẫn chạy được: mỗi từ có nghĩa tiếng Anh (CC-CEDICT với tiếng Trung) và câu ví dụ Tatoeba.

**Bước 4, kiểm tra.** Bước này đánh dấu các mục có câu ví dụ thiếu từ khóa, quá dài (quá 15 từ tiếng Anh hoặc 20 chữ Hán), dùng từ vượt cấp quá 1 bậc, lệch pinyin so với nguồn, có ký tự lạ hoặc thiếu trường bắt buộc. Kết quả nằm trong `data/report.md`. File `data/samples.md` chứa 20 mục ngẫu nhiên mỗi cấp để bạn tự đọc kiểm tra (đổi bộ mẫu bằng `ARGS="--seed 7"`).

**Nguồn dữ liệu:**
- Tiếng Anh: CEFR-J 1.5 (A2–B2) và Octanove C1. Tần suất được đếm trên khoảng 2 triệu câu tiếng Anh của Tatoeba.
- Tiếng Trung: complete-hsk-vocabulary, dùng HSK 3.0 cấp 1–4 và gắn thêm nhãn HSK 2.0. Có 112 từ thuộc HSK 2.0 cấp 1–4 nhưng nằm ngoài HSK 3.0 cấp 1–4; chúng được để riêng trong `zh/hsk-extra.json`.
- Câu ví dụ: cặp câu Tatoeba eng–vie, cmn–vie, cmn–eng. Câu tiếng Trung viết phồn thể bị loại.
- Nghĩa tiếng Việt của từ tiếng Trung khi chưa làm giàu: lấy từ [CVDICT](https://github.com/ph0ngp/CVDICT) (Phong Phan, CC BY-SA 4.0), khớp theo chữ Hán và pinyin, rồi rút gọn còn tối đa 3 nghĩa. Repo gốc hiện không truy cập được nên script tải bản sao nguyên vẹn (có kèm header giấy phép) từ `phucbm/xue-hanzi`. 19 từ không có trong từ điển được viết tay trong `data/overrides/zh-meaning-vi.json`.

## 4. API key (không bắt buộc)

Trong app: **Cài đặt → API key**. Key lưu cục bộ trong trình duyệt (IndexedDB), gửi thẳng tới dịch vụ tương ứng.

| Dịch vụ | Dùng để | Lấy key |
|---|---|---|
| Claude (Anthropic) | Tự điền nghĩa, ghi chú, câu ví dụ; dịch câu bắt được; “Làm giàu từ này” | [console.anthropic.com](https://console.anthropic.com/settings/keys) — trả theo lượng dùng |
| Unsplash | Tìm ảnh minh họa | [unsplash.com/developers](https://unsplash.com/developers) → New Application → Access Key (miễn phí) |
| Pexels | Tìm ảnh minh họa | [pexels.com/api](https://www.pexels.com/api/) (miễn phí) |
| Pixabay | Tìm ảnh minh họa | [pixabay.com/api/docs](https://pixabay.com/api/docs/) (miễn phí) |

Không có key: tiếng Trung vẫn có nghĩa Việt (CVDICT offline), ảnh dùng emoji hoặc ảnh bạn tải lên/chụp.

## 5. Bắt câu

- **Bookmarklet (máy tính):** trong app vào Thêm → “Cách bắt câu”, kéo nút “＋ VocaMaster” lên thanh dấu trang. Bôi đen câu trên web → bấm → câu + link nguồn vào Inbox.
- **Android (Share Target):** cài app lên màn hình chính (PWA, hoàn thiện ở giai đoạn 8) → bôi đen → Chia sẻ → VocaMaster.
- **iPhone (Shortcuts):** tạo phím tắt nhận Văn bản từ Bảng chia sẻ → Mã hóa URL → mở `https://<địa-chỉ-app>/chia-se?text=<đầu vào>`. Hướng dẫn chi tiết trong app.
- **OCR ảnh chụp màn hình** (Tesseract.js, lần đầu cần mạng để tải dữ liệu nhận dạng), **phụ đề .srt/.vtt**, ô **Thêm nhanh** có nút đọc clipboard.

## 6. Thử trên điện thoại qua mạng LAN (HTTPS)

Micro, nhận dạng giọng nói và cài PWA đều cần **secure context** (HTTPS), nên khi mở bằng IP LAN phải bật HTTPS:

1. Trong `.env`, đặt `DEV_HTTPS=1`, rồi chạy `make up`.
2. Tìm IP LAN của máy tính: Linux dùng `hostname -I`, macOS dùng `ipconfig getifaddr en0`, Windows dùng `ipconfig` (dòng IPv4 Address).
3. Trên điện thoại (cùng Wi-Fi), mở `https://<IP-máy>:5173`.
4. Trình duyệt sẽ cảnh báo chứng chỉ tự ký. Chọn **Nâng cao → Tiếp tục truy cập** (Chrome) hoặc **Hiển thị chi tiết → truy cập trang web** (Safari).
5. Nếu không vào được, hãy mở cổng 5173 trên tường lửa của máy tính.

## 7. VS Code Dev Containers

Mở thư mục bằng VS Code, chọn **Reopen in Container**. VS Code dùng `docker-compose.yml` (service `app`), terminal chạy bên trong container, cổng 5173 được chuyển tiếp tự động.

## 8. Cấu trúc thư mục

```
scripts/        Pipeline dữ liệu (chạy trong service "tools")
data/raw/       Dữ liệu gốc tải về (không commit)
data/normalized/ Dữ liệu chuẩn hóa trung gian (không commit, tạo lại bằng make data-normalize)
data/enriched/  Cache kết quả làm giàu bằng AI
public/data/    Bộ dữ liệu đóng gói cho app (en/, zh/)
src/            components, pages, features, db, hooks, lib
docker/         entrypoint dev, cấu hình nginx
```

`data/` nằm trong thư mục dự án được mount vào container, nên xóa container không làm mất dữ liệu.
