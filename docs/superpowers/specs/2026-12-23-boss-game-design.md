# Thiết kế: game đấu boss ("Mèo đấu Quái Quên")

## Mục đích

Trò hành động 3–4 phút dùng chính các từ đang học (tiếng Anh và tiếng Trung): né chướng ngại, bắn súng, đấu boss. Muốn qua cổng hay làm boss mất máu thì phải nhớ đúng từ; bắn nhanh mà không nhớ từ thì không thắng được.

## Luật chơi

- Mèo lái máy bay giấy trên 3 làn. Có 5 tim; đúng 5 câu liền thì hồi một tim.
- Một ván có 3 chặng. Mỗi chặng: đá và phi tiêu xen với 3 cổng từ, rồi đấu một boss (4, 5, 6 máu).
- **Đá:** phải bắn vỡ; để trôi qua hoặc đụng phải đều mất một tim. **Phi tiêu:** bắn không vỡ, chỉ né. Để đá luôn bắn được: hàng có đá thì chỉ có một hòn đá, và hai hàng sát trước, sát sau không có phi tiêu ở làn đó.
- **Cổng:** ba cửa, ba đáp án; bay qua cửa đúng. **Boss:** ba bảng chữ; bắn bảng đúng thì boss mất máu, bắn sai hoặc để hết giờ thì mất tim. Boss ngắm làn của mèo (làn đỏ lên) rồi mới bắn.
- Dạng câu hỏi khó dần: chặng 1 nghĩa → từ; chặng 2 thêm từ → nghĩa; chặng 3 thêm nghe → từ (chỉ khi bật tự phát âm và máy có giọng đọc).
- Trả lời sai: game dừng 2,2 giây để đọc đáp án, và từ đó quay lại sau hai câu.
- Ba tốc độ: Thong thả, Vừa, Nhanh.

## Chọn từ

- Nguồn: đang học (mặc định), học hôm nay, hay quên, đã ghim. Tối thiểu 4 từ, tối đa 12. Nguồn hẹp thiếu từ thì bù bằng từ đang học.
- Đáp án nhiễu không bao giờ trùng nghĩa, trùng chữ hay đồng âm với đáp án.

## Ranh giới

- Như Mèo leo thang: không đụng lịch ôn FSRS, số lần quên hay điểm kinh nghiệm. Cuối ván có nút ôn lại các từ sai (`practiceHref`). Kỷ lục lưu trên máy (`vm-boss-best`), theo ngôn ngữ và tốc độ.

## Cấu trúc code

- `src/features/games/boss.ts`: luật chơi, thuần, có test.
- `src/features/games/bossScene.ts`: vẽ canvas, chỉ đọc trạng thái.
- `src/pages/BossGamePage.tsx`: trang chọn thiết lập, trận đấu toàn màn hình, tổng kết.

## Tách Hành trình chữ Hán thành game riêng

Bản đồ 19 vùng khiến người chơi phải mở khóa mới tới được game mình cần. Nay bỏ bản đồ, mỗi game vào là chơi:

- `/learn/tones` **Nghe đoán thanh điệu**: chọn nguồn từ và độ khó (2, 3 hoặc 4 thanh), có bài dạy 4 thanh mở lúc nào cũng được.
- `/learn/word-chain` **Nối chữ với mèo**: chọn nguồn từ, 10 câu.
- Đấu trùm: Mèo đấu Quái Quên đảm nhận.

Mọi game dùng chung nguồn từ đang học (`wordSource.ts`). Riêng nối chữ, khi từ đang học không nối được thì mượn từ không vượt cấp HSK cao nhất đang học. Logic ở `zhGames.ts`, câu thoại của mèo ở `catLines.ts`, giao diện ở `ZhGamesPage.tsx`. Link cũ `/learn/journey` về trang Học. Tiến độ cũ trong `localStorage` để nguyên, không xóa.
