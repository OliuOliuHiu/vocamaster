# Luyện viết chữ Hán — design

**Why:** tăng phản xạ: nhìn nghĩa tiếng Việt → viết tay ra chữ Hán (không gõ phím). Bài `write-hanzi` đã có nhưng chỉ xuất hiện ở bậc 3 trong buổi học, ít gặp.

**Approaches**
- A. Buổi học "chỉ viết" (tính vào lịch ôn) — không chọn.
- B. Trang luyện riêng, kiểu Mèo leo thang, không tính lịch ôn — **người dùng chọn**.

**Design**
- Route `/learn/writing`, link trong LearnPage. Chỉ từ `language === 'zh'`.
- Nguồn từ như Hangman: hôm nay / đang học / hay quên / đã ghim. Lượt 10 từ, xáo trộn.
- Thường: hiện nghĩa tiếng Việt → `WritingQuiz` (không nét mờ) viết cả từ.
- Nâng cao (checkbox, nhớ trong localStorage): hiện `example.vi` của câu ví dụ ngắn nhất → viết cả câu (dấu câu bỏ qua — `WritingQuiz` đã lọc chữ Hán). Từ không có câu ví dụ → viết từ.
- Pinyin ẩn, nút "Gợi ý" hiện pinyin (đánh dấu đã dùng gợi ý). Nút nghe phát âm.
- Đúng nếu sai ≤ 2 nét/chữ trung bình (như bài write-hanzi). Sau mỗi từ hiện đáp án + số nét sai.
- Cuối lượt: số đúng/tổng, danh sách viết sai, nút "Luyện lại từ sai" và "Lượt mới".
- Không ghi vào SRS.

**Non-goals:** chấm điểm combo/kỷ lục, gõ phím, tiếng Anh.
**Builder's calls:** câu ví dụ ngắn nhất; câu > 16 chữ Hán thì bỏ (viết từ thay).
