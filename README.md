# VocaMaster

Web app học **tiếng Anh (A2–C1)** và **tiếng Trung (HSK 1–4)** cho người Việt: từ vựng gắn với câu thật, lặp lại ngắt quãng bằng FSRS, đích cuối là **nói được**.

> Trạng thái: **hoàn thành 8 giai đoạn** — xem phần “Tính năng” bên dưới. Lần đầu dùng: mở app → ⚙️ Cài đặt → Bộ dữ liệu → bật một bộ → “Bắt đầu học” (trong app có trang **Hướng dẫn sử dụng**).

## Tính năng

- **Học hằng ngày:** FSRS (ôn đúng lúc sắp quên) + thang 5 bậc mỗi thẻ: làm quen → nhận diện → nhớ một phần → tái tạo (gõ, chép chính tả, viết chữ Hán) → nói (chấm bằng micro).
- **Dữ liệu:** 11.002 từ (tiếng Anh A2–C1, HSK 1–4) đã làm giàu: nghĩa tiếng Việt, IPA/pinyin, Hán Việt, bộ thủ, ghi chú, câu ví dụ có dịch; 180 câu tình huống + 12 hội thoại mini.
- **Luyện nói:** nhận dạng giọng nói + ghi âm, chấm từng từ, so giọng mẫu/giọng mình; hội thoại đóng vai; nghe rảnh tay.
- **Thêm từ / bắt câu:** tự tìm nghĩa, câu ví dụ, emoji, ảnh (Unsplash/Pexels/Pixabay); Inbox; OCR; phụ đề .srt; bookmarklet; chia sẻ trên Android; phím tắt iPhone.
- **Tiếng Trung:** pinyin trên chữ, màu thanh điệu, Hán Việt, tách bộ thủ, thứ tự nét, luyện viết.
- **Bắt đầu nhanh:** lần đầu mở app đi 3 bước (chọn ngôn ngữ → kiểm tra trình độ 3 phút → chọn số phút mỗi ngày); app tự bật bộ phù hợp và bỏ qua từ đã biết.
- **Giữ thói quen:** mục tiêu theo phút kèm ước lượng thời gian mỗi phiên; nhắc học mỗi ngày (thông báo + file lịch .ics); sao lưu tự động vào một thư mục (Chrome/Edge) hoặc nhắc tải file.
- **Ôn có chủ đích:** ghim (★) từ để ôn riêng; cuối phiên liệt kê thẻ vừa quên và vừa lên bậc, có nút ôn lại ngay; các trò chơi và nghe rảnh tay chọn được nguồn “hay quên” / “đã ghim”.
- **Nói tự do với AI:** tự đặt câu với từ vừa học (nói hoặc gõ), Claude chấm ngữ pháp, cách dùng từ và gợi ý cách nói tự nhiên (cần Claude API key).
- **Khác:** chạm từ để tra, sửa/xóa thẻ, deck riêng, sao lưu JSON, xuất Anki, nhập CSV, thống kê (streak, lịch học, tiến độ cấp, dự báo), kiểm tra trình độ, ôn thẻ hay quên, đấu boss và phiêu lưu đánh quái bằng từ đang học (Mèo đấu Quái Quên, Mèo phiêu lưu ký), nghe đoán thanh điệu, nối chữ Hán, PWA chạy offline, sáng/tối.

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

**Bước 4, kiểm tra.** Bước này đánh dấu các mục có câu ví dụ thiếu từ khóa, quá dài (quá 15 từ tiếng Anh hoặc 20 chữ Hán), dùng từ vượt cấp quá 1 bậc, lệch pinyin so với nguồn, có ký tự lạ hoặc thiếu trường bắt buộc. Kết quả nằm trong `data/report.md`. Câu ví dụ đã rà tay nằm trong `data/overrides/examples.json` (khóa = ID mục từ), được áp dụng ở bước này nên chạy lại bước 3 không làm mất; danh sách còn cần rà ở `data/review-todo.md`. File `data/samples.md` chứa 20 mục ngẫu nhiên mỗi cấp để bạn tự đọc kiểm tra (đổi bộ mẫu bằng `ARGS="--seed 7"`).

**Nguồn dữ liệu:**
- Tiếng Anh: CEFR-J 1.5 (A2–B2) và Octanove C1. Tần suất được đếm trên khoảng 2 triệu câu tiếng Anh của Tatoeba.
- Tiếng Trung: complete-hsk-vocabulary, dùng HSK 3.0 cấp 1–4 và gắn thêm nhãn HSK 2.0. Có 112 từ thuộc HSK 2.0 cấp 1–4 nhưng nằm ngoài HSK 3.0 cấp 1–4; chúng được để riêng trong `zh/hsk-extra.json`.
- Câu ví dụ: cặp câu Tatoeba eng–vie, cmn–vie, cmn–eng. Câu tiếng Trung viết phồn thể bị loại.
- Nghĩa tiếng Việt của từ tiếng Trung khi chưa làm giàu: lấy từ [CVDICT](https://github.com/ph0ngp/CVDICT) (Phong Phan, CC BY-SA 4.0), khớp theo chữ Hán và pinyin, rồi rút gọn còn tối đa 3 nghĩa. Repo gốc hiện không truy cập được nên script tải bản sao nguyên vẹn (có kèm header giấy phép) từ `phucbm/xue-hanzi`. 19 từ không có trong từ điển được viết tay trong `data/overrides/zh-meaning-vi.json`.

## 4. API key (không bắt buộc)

Trong app: **Cài đặt → API key**. Key lưu cục bộ trong trình duyệt (IndexedDB), gửi thẳng tới dịch vụ tương ứng. Khi người dùng đăng nhập đồng bộ, từng key cũng được đồng bộ (`key.<dịch vụ>` trong `src/sync/kinds.ts`) để thiết bị khác không phải nhập lại.

| Dịch vụ | Dùng để | Lấy key |
|---|---|---|
| Claude (Anthropic) | Tự điền nghĩa, ghi chú, câu ví dụ; dịch câu bắt được; “Làm giàu từ này” | [console.anthropic.com](https://console.anthropic.com/settings/keys) — trả theo lượng dùng |
| Unsplash | Tìm ảnh minh họa | [unsplash.com/developers](https://unsplash.com/developers) → New Application → Access Key (miễn phí) |
| Pexels | Tìm ảnh minh họa | [pexels.com/api](https://www.pexels.com/api/) (miễn phí) |
| Pixabay | Tìm ảnh minh họa | [pixabay.com/api/docs](https://pixabay.com/api/docs/) (miễn phí) |

Không có key: tiếng Trung vẫn có nghĩa Việt (CVDICT offline), ảnh dùng emoji hoặc ảnh bạn tải lên/chụp.

## 5. Đồng bộ giữa các thiết bị (không bắt buộc)

Mặc định mọi dữ liệu chỉ nằm trong trình duyệt đang dùng. Bật đồng bộ thì người học đăng nhập bằng email (mã gửi qua email, không mật khẩu) ở **Cài đặt → Đồng bộ giữa các thiết bị**, và tiến độ học trên điện thoại, máy tính, app cài trên màn hình chính sẽ giống nhau. Server là [Dexie Cloud](https://dexie.org/cloud/).

Đồng bộ những gì: tiến độ học (bậc, lịch ôn, đã biết, ghim, tạm ngưng, mức thuộc), lịch sử ôn, từ/câu/bộ thẻ tự tạo, nội dung tự sửa, ảnh, mẹo nhớ, cài đặt học, tiến độ viết chữ Hán, API key. **Không** đồng bộ: lời nhắc học, cài đặt sao lưu (mỗi máy một khác), và nội dung bộ từ có sẵn (máy nào cũng tự tải từ `public/data/`).

Thiết lập một lần:

```bash
npx dexie-cloud create          # nhập email, nhận mã → tạo dexie-cloud.json (URL) và dexie-cloud.key (bí mật, không commit)
npx dexie-cloud whitelist http://localhost:5173
npx dexie-cloud whitelist https://<địa-chỉ-deploy>   # mỗi địa chỉ chạy app
```

Rồi đặt `VITE_DEXIE_CLOUD_URL=<dbUrl trong dexie-cloud.json>` trong `.env` (dev, `make prod`) hoặc trong biến môi trường của Vercel/Netlify, rồi build lại. Gói miễn phí của Dexie Cloud giới hạn số người dùng thật (xem [dexie.org/pricing](https://dexie.org/pricing)).

Cách hoạt động (`src/sync/`): app vẫn đọc/ghi DB cục bộ như trước. `capture.ts` ghi nhận dòng nào vừa đổi; `engine.ts` so ba bên — bản trên máy, bản đồng bộ, và lần khớp trước (bảng `syncSeen`) — để biết bên nào đã sửa gì rồi gộp; `cloud.ts` lo đăng nhập, còn Dexie Cloud lo gửi/nhận với server, kể cả khi mất mạng rồi có mạng lại.

## 6. Bắt câu

- **Bookmarklet (máy tính):** trong app vào Thêm → “Cách bắt câu”, kéo nút “＋ VocaMaster” lên thanh dấu trang. Bôi đen câu trên web → bấm → câu + link nguồn vào Inbox.
- **Android (Share Target):** cài app lên màn hình chính (PWA, hoàn thiện ở giai đoạn 8) → bôi đen → Chia sẻ → VocaMaster.
- **iPhone (Shortcuts):** tạo phím tắt nhận Văn bản từ Bảng chia sẻ → Mã hóa URL → mở `https://<địa-chỉ-app>/share?text=<đầu vào>`. Hướng dẫn chi tiết trong app.
- **OCR ảnh chụp màn hình** (Tesseract.js, lần đầu cần mạng để tải dữ liệu nhận dạng), **phụ đề .srt/.vtt**, ô **Thêm nhanh** có nút đọc clipboard.

## 7. Build và deploy

**Image nginx (Docker):** `make prod` → http://localhost:8080 (dừng: `make prod-stop`). Image tự chứa mọi thứ, chạy được ở bất kỳ máy chủ nào có Docker:

```bash
docker build -f Dockerfile.prod -t vocamaster:prod .
docker run -d -p 80:80 --restart unless-stopped vocamaster:prod
```

**Vercel / Netlify:** đẩy repo lên GitHub rồi import project — cấu hình có sẵn trong `vercel.json` / `netlify.toml` (lệnh build `npm run build`, thư mục `dist`, SPA fallback, header cho service worker). Bộ dữ liệu `public/data/` (~37 MB) được commit sẵn nên không cần chạy pipeline khi deploy.

**Cài lên điện thoại (PWA):** mở bản deploy (HTTPS) bằng Chrome trên Android → ⋮ → “Cài đặt ứng dụng”; Safari trên iPhone → Chia sẻ → “Thêm vào MH chính”. App chạy offline (trừ nhận dạng giọng nói, AI, tìm ảnh). Trên Android, app đã cài xuất hiện trong menu Chia sẻ để bắt câu.

## 8. Thử trên điện thoại qua mạng LAN (HTTPS)

Micro, nhận dạng giọng nói và cài PWA đều cần **secure context** (HTTPS), nên khi mở bằng IP LAN phải bật HTTPS:

1. Trong `.env`, đặt `DEV_HTTPS=1`, rồi chạy `make up`.
2. Tìm IP LAN của máy tính: Linux dùng `hostname -I`, macOS dùng `ipconfig getifaddr en0`, Windows dùng `ipconfig` (dòng IPv4 Address).
3. Trên điện thoại (cùng Wi-Fi), mở `https://<IP-máy>:5173`.
4. Trình duyệt sẽ cảnh báo chứng chỉ tự ký. Chọn **Nâng cao → Tiếp tục truy cập** (Chrome) hoặc **Hiển thị chi tiết → truy cập trang web** (Safari).
5. Nếu không vào được, hãy mở cổng 5173 trên tường lửa của máy tính.

## 9. VS Code Dev Containers

Mở thư mục bằng VS Code, chọn **Reopen in Container**. VS Code dùng `docker-compose.yml` (service `app`), terminal chạy bên trong container, cổng 5173 được chuyển tiếp tự động.

## 10. Cấu trúc thư mục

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

## 11. Nguồn dữ liệu và giấy phép

CEFR-J Vocabulary Profile (Tono Laboratory, TUFS) · Octanove Vocabulary Profile C1/C2 (CC BY-SA 4.0) · complete-hsk-vocabulary (MIT) · Tatoeba (CC BY 2.0 FR) · CC-CEDICT (CC BY-SA 4.0) · CVDICT (CC BY-SA 4.0) · hanzi-writer-data / Make Me a Hanzi (Arphic Public License) · emojilib (MIT) · ảnh: Unsplash, Pexels, Pixabay (theo giấy phép từng dịch vụ, có ghi tác giả). Chi tiết trong app: Cài đặt → Nguồn dữ liệu và giấy phép.
