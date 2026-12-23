# Thiết kế: "Mèo phiêu lưu ký"

## Mục đích

Hành trình dài, khám phá và đánh nhau, dùng chính từ đang học, chung cho tiếng Anh và tiếng Trung. Thay cho Ghép cặp (đã bỏ).

## Luật chơi

- 6 vùng đất, mỗi vùng là một bản đồ sinh ngẫu nhiên phủ sương mù: quái đi lang thang (thấy mèo ở gần thì đuổi), rương, suối hồi tim, sạp hàng, trùm.
- Hạ đủ quái (3–6 con tùy vùng) để phá ấn, rồi mới đánh được trùm. Hạ trùm thì sang vùng sau. Hết 6 vùng thì đi vòng mới, quái mạnh hơn.
- Đánh nhau: trả lời đúng là đánh trúng; nhanh hoặc đúng liền 3 câu thì đau hơn. Thanh sức của quái đầy, hoặc trả lời sai, thì mất tim; game dừng để đọc đáp án và từ đó quay lại sau hai câu.
- Hết tim: tỉnh lại ở đầu vùng, mất 1/3 xu, không mất ấn đã phá.
- Lên cấp thêm tim và sức đánh. Đồ: bình máu, đồng hồ cát, kính lúp.

## Câu hỏi theo ngôn ngữ

Chung: nghĩa → từ, từ → nghĩa, nghe → từ (khi máy đọc được). Riêng tiếng Trung: chọn đúng thanh điệu. Riêng tiếng Anh: chọn đúng chính tả.

## Ranh giới

Không đụng lịch ôn hay điểm kinh nghiệm của app. Tiến độ lưu trên máy (`vm-adventure:en`, `vm-adventure:zh`), mỗi tiếng một hành trình. Khi nghỉ có nút ôn lại các từ sai.

## Cấu trúc code

`adventure.ts` (luật, có test) · `adventureScene.ts` (vẽ canvas) · `AdventurePage.tsx` (giao diện) · `wordSource.ts` (nguồn từ chung cho các game).
