# Thiết kế: game Hangman tiếng Anh ("Mèo leo thang")

## Mục đích

Sau khi học, người dùng chơi một màn ngắn **bằng chính các từ vừa học**: thấy nghĩa tiếng Việt và emoji, phải nhớ ra từ rồi đánh vần đúng. Mục tiêu là luyện nhớ chủ động và chính tả trong một trò có nhịp nhanh, hồi hộp, dễ thương. Game không phải trò đoán chữ cái cho vui.

- **Mục tiêu:** chơi 2–3 phút một màn, chỉ dùng từ đã học, đoán sai thì có đường ôn lại ngay.
- **Không làm:** tiếng Trung, chơi nhiều người, bảng xếp hạng online, cộng vào điểm kinh nghiệm/cấp bậc.
- **Tránh:** game làm lệch lịch ôn FSRS hoặc số lần quên; hình ảnh treo cổ; màn chơi dài lê thê.

## Cách tiếp cận đã chọn

Đoán sai thì xử lý thế nào:

- **A (đã chọn):** cuối màn có nút "Ôn lại N từ đoán sai", mở `practiceHref()` (chế độ luyện có sẵn, không đổi bậc, không đổi lịch ôn). Không viết thêm logic dữ liệu.
- B: kéo lịch ôn các từ sai về hôm nay. Không chọn vì phải sửa dữ liệu lịch ôn.
- C: ghi như một lượt "Quên". Loại vì làm lệch FSRS và số lần quên.

Điểm của game tách riêng, kỷ lục lưu trên máy (`localStorage`), giống trò Ghép cặp. Điểm kinh nghiệm hiện chỉ tính từ lịch sử ôn, nên ý "chơi sau khi học được thưởng gấp đôi" bị bỏ.

## Thiết kế

**Đường dẫn và lối vào**
- Trang mới `/learn/hangman` (`src/pages/HangmanPage.tsx`, nạp lười trong `App.tsx`).
- Trang Học: thêm một dòng "Mèo leo thang" cạnh Ghép cặp. Trang chủ: thêm một ô lối tắt.
- Màn tổng kết phiên học: nếu hôm nay đã học từ tiếng Anh, có nút "Chơi Mèo leo thang với từ vừa học", dẫn tới `/learn/hangman?source=today`.

**Chọn từ**
- Nguồn: `today` (từ tiếng Anh đã ôn/học hôm nay, lấy từ bảng `reviews`), `learning`, `leech`, `starred`, đặt tên giống Ghép cặp. Mặc định là `today` nếu có đủ từ, không thì `learning`.
- Từ hợp lệ: tiếng Anh, có nghĩa, chỉ gồm chữ cái, khoảng trắng, `-` hoặc `'`, có 3–14 chữ cái. Khoảng trắng và dấu được hiện sẵn.
- Mỗi màn 6 từ. Nếu không đủ 6 thì chơi với số từ có (tối thiểu 3). Dưới 3 từ thì hiện hướng dẫn "học thêm vài từ", giống Ghép cặp.

**Một lượt đoán từ**
- Gợi ý luôn hiện: nghĩa tiếng Việt (phần đầu, trước dấu `;`), emoji nếu có và người dùng bật hiện emoji, loại từ.
- Có 6 mạng (6 bậc thang). Mỗi chữ cái sai làm gãy một bậc và mèo tụt xuống.
- Đoán chữ: bàn phím QWERTY trên màn hình (nút to, dễ chạm) và bàn phím thật (`useKeys`).
- Có thể **đoán cả từ** bất cứ lúc nào bằng ô nhập. Đoán sai cả từ mất 2 mạng.
- Gợi ý tốn điểm: 🔊 nghe phát âm (−20), xem phiên âm IPA (−15), xem câu ví dụ có chỗ trống (−25). Mỗi gợi ý dùng một lần cho mỗi từ.
- Thắng: mèo lên tới đỉnh, ăn cá, phát âm từ. Thua: hiện từ đúng, phát âm, câu ví dụ; từ được ghi vào danh sách "đoán sai".

**Tính điểm** (hàm thuần, có test)
- Từ đúng: 100 + 10 × số mạng còn lại + 5 × số chữ cái chưa lộ lúc đoán đúng cả từ − điểm gợi ý (không thấp hơn 10).
- Combo khi đúng liên tiếp: từ thứ 3 nhân 1,5, từ thứ 5 trở đi nhân 2. Thua một từ thì combo về 0.

**Cuối màn**
- Tổng điểm, kỷ lục theo nguồn từ (`vm-hangman-best`), pháo giấy (`Confetti`) khi phá kỷ lục.
- Danh sách 6 từ kèm nghĩa, đánh dấu đúng/sai.
- Nút "Ôn lại N từ đoán sai" (`practiceHref`) khi có từ sai, và nút "Chơi màn mới".

**Hình ảnh**
- Mèo leo thang vẽ bằng SVG ngay trong trang, dùng bộ màu hiện có. Bậc gãy bằng `transform`/`opacity`. Khi người dùng bật giảm chuyển động thì bỏ hiệu ứng.

**Cấu trúc code**
- `src/features/games/hangman.ts`: logic thuần gồm chọn từ hợp lệ, xử lý đoán chữ/đoán từ, tính mạng, điểm, combo. Có test `hangman.test.ts`.
- `src/pages/HangmanPage.tsx`: giao diện, dùng lại `Button`, `Card`, `EmptyState`, `useSpeak`, `playCorrect`/`playWrong`, `Confetti`.
- Không đổi schema DB, không đổi lịch ôn hay điểm kinh nghiệm.

## Để người làm tự quyết

- Hình vẽ chi tiết của mèo và thang, chữ hiển thị, hiệu ứng âm thanh.
- Bố cục bàn phím trên màn hình hẹp (390px).
