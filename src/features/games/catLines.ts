/** Câu thoại của mèo trong các game tiếng Trung. Hỗn = cà khịa (mặc định), hiền = động viên. Chê cho vui, không phạt. */
export type CatEvent = 'right' | 'streak' | 'wrong' | 'wrongAgain' | 'win' | 'lose'

const SASSY: Record<CatEvent, string[]> = {
  right: ['Ừ, cũng được. Đừng có tự mãn.', 'Đúng rồi đó, mèo hơi bất ngờ.', 'Ăn may à? Thôi mèo cho qua.', 'Được, lần này mèo không chê.', 'Hừm… đúng. Mèo ghi nhận.'],
  streak: ['Ủa, học lén mèo hả?', 'Đúng liền mấy câu, mèo bắt đầu thấy sợ rồi đó.', 'Ghê ta, ai dạy vậy? À, mèo dạy.', 'Cứ đà này mèo thất nghiệp mất.'],
  wrong: ['Sai rồi nha, mèo nhìn mà ngượng giùm.', 'Câu này mèo con cũng làm được đó.', 'Bấm đại phải không? Mèo biết hết.', 'Mèo nghe xong rụng mất ba sợi râu.', 'Không sao, sai riết rồi quen.', 'Câu dễ vậy mà… thôi, mèo im.'],
  wrongAgain: ['Lại sai. Bạn có đang ngủ không đó?', 'Sai liên hoàn, mèo bắt đầu lo cho tương lai của bạn.', 'Mèo đề nghị nghỉ uống miếng nước rồi quay lại.', 'Kỷ lục sai liên tiếp sắp bị phá rồi kìa.'],
  win: ['Xong ván rồi. Mèo công nhận… một chút xíu.', 'Thắng rồi đó, đừng đi khoe khắp nơi nha.', 'Được lắm, ván sau mèo không nương tay đâu.'],
  lose: ['Thua rồi. Mèo không nói gì đâu, chỉ cười thôi.', 'Ván này mà cũng thua… làm lại đi, mèo chờ.', 'Không sao, thua nhiều mới biết mình yếu chỗ nào. Mà yếu nhiều chỗ ghê.'],
}

const KIND: Record<CatEvent, string[]> = {
  right: ['Đúng rồi, giỏi lắm!', 'Chuẩn luôn!', 'Tuyệt vời!'],
  streak: ['Đang vào phong độ nè!', 'Liên tiếp luôn, siêu thật!'],
  wrong: ['Chưa đúng, thử câu tiếp nha.', 'Không sao, sai là để nhớ lâu.'],
  wrongAgain: ['Bình tĩnh, từ từ thôi nè.', 'Nghỉ một chút cũng được nha.'],
  win: ['Xong ván rồi, giỏi quá!', 'Làm tốt lắm!'],
  lose: ['Chưa đủ sao, mình làm lại nhé.', 'Suýt rồi, thử lại nào!'],
}

export function catLine(event: CatEvent, sassy: boolean, rng: () => number = Math.random): string {
  const lines = (sassy ? SASSY : KIND)[event]
  return lines[Math.floor(rng() * lines.length)]
}

/** Lời chê riêng khi nhầm thanh điệu */
export function toneRoast(right: number, picked: number, sassy: boolean): string {
  if (!sassy) return `Chữ này thanh ${right}, bạn chọn thanh ${picked}.`
  if (right === 3 && picked === 4) return 'Thanh 3 mà đọc thành thanh 4, mèo nghe xong rụng ba sợi râu.'
  if (right === 1) return `Thanh 1 phẳng lì như mặt hồ mà bạn bấm thanh ${picked}. Tai bị gì vậy?`
  if (right === 4) return `Thanh 4 dứt khoát như mèo quát mà bạn tưởng thanh ${picked}…`
  return `Thanh ${right} chứ không phải thanh ${picked}. Người Trung nghe chắc hiểu nhầm to.`
}
