# Rà soát câu ví dụ (cập nhật 2026-11-15)

## Đã làm

- Đã rà **toàn bộ 781 mục** mang cờ tự động (HSK1–4, HSK 2.0 bổ sung, tiếng Anh A2–C1).
  - **657 mục được sửa câu ví dụ.** Câu mới hoặc câu giữ lại đều qua `scripts/check-examples.ts`, công cụ dùng cùng quy tắc với pipeline.
  - **124 mục giữ nguyên** vì cờ báo nhầm, kèm lý do trong `data/review-accepted.json`.
- Câu sửa tay nằm ở `data/overrides/examples.json` (671 mục). File này được áp dụng ở `make data-validate`, nên chạy lại bước làm giàu không làm mất bản sửa.
- Nghĩa tiếng Việt bị lẫn chữ Hán được sửa ở `data/overrides/fields.json` (`en-piety-n`, `en-layabout-n`). Chỉ sửa chữ, không đổi nghĩa.
- Đã sửa pinyin đọc sai trong câu: chữ đa âm (得/地/为/重/调/处…), thanh nhẹ (东西, 太太…), và 儿 nhi hóa (141 câu, sửa trong `scripts/lib/pinyin.ts`).
- Đã sửa các quy tắc kiểm tra báo nhầm có hệ thống:
  - tách bộ thủ của từ láy;
  - Hán Việt của từ nhi hóa;
  - pinyin nguồn viết gộp kiểu “yǒujìnr5”;
  - biến điệu 一/不;
  - pinyin đã sửa tay.
- Kết quả: số mục mang cờ giảm **823 → 128**. Cả 128 mục còn lại đều đã rà và có lý do trong `data/review-accepted.json`. Phần lớn là bộ tách từ cắt nhầm (图书 trong 图书馆, 样 trong 怎么样) hoặc dạng chia/bất quy tắc (strode, grandchildren, 请一天假).

## Trường gốc đã sửa theo yêu cầu (data/overrides/fields.json)

- `zh-好处`: pinyin hǎo chǔ → **hǎo chù**.
- `zh-下载`: pinyin xià zǎi → **xià zài**.
- `en-tastebud-n`: từ đầu mục “tastebud” → **“taste bud”** (giữ “tastebud” làm cách viết khác). ID không đổi.

## Giới hạn

- Câu được rà bằng AI (trong phiên làm việc này, không gọi API làm giàu). Mỗi câu đều qua bộ kiểm tra tự động. Ngoài ra đã đọc tay một mẫu ngẫu nhiên, nhưng **chưa có người bản ngữ duyệt toàn bộ**.
- Câu được giữ nguyên có thể vẫn còn lỗi pinyin nhỏ ở chữ không phải từ đích (vd. 告诉 gào sù, 时候 shí hòu): pinyin-pro đôi khi đọc thanh nhẹ thành thanh gốc.
- Vài câu Tatoeba được giữ vẫn có tên phiên âm (汤姆, 玛丽).
