// Lời nhắc mỗi ngày (Góc An Nhiên viết, lấy cảm hứng từ tinh thần Phật pháp) và các ngày lễ Phật giáo theo âm lịch.
export const DAILY_REFLECTIONS: string[] = [
  'Hôm nay, hãy dành một hơi thở dài trước khi trả lời người làm bạn khó chịu.',
  'Điều nhỏ làm bằng tâm tử tế cũng là một việc lành trọn vẹn.',
  'Giận một người chỉ làm tay mình nóng, người kia thì không hề hay biết.',
  'Biết ơn bữa cơm hôm nay là cách nhớ đến bao bàn tay đã làm ra nó.',
  'Không cần đợi hoàn cảnh hoàn hảo mới bắt đầu sống tỉnh thức.',
  'Một lời nói dịu dàng có thể gỡ nhiều nút thắt hơn một lời nói đúng nhưng gay gắt.',
  'Khi lòng ồn ào, thử đặt tay lên ngực và đếm ba hơi thở chậm.',
  'Mỗi sáng là một trang trắng. Bạn chọn viết gì lên đó?',
  'Thương mình đúng cách là nghỉ khi mệt, chứ không phải bỏ cuộc.',
  'Người biết đủ thì dù ít vẫn thấy mình đầy.',
  'Điều ta cho đi bằng lòng chân thành thường quay về dưới một hình hài khác.',
  'Hôm nay thử khen một người một cách thật lòng.',
  'Lo lắng về ngày mai chỉ làm hôm nay mất đi một phần bình yên.',
  'Im lặng đúng lúc cũng là một cách nói tử tế.',
  'Hiếu thảo bắt đầu từ một cuộc gọi, một bữa cơm, một lần ngồi nghe.',
  'Nhìn một người với con mắt thương hơn, và bạn sẽ thấy họ khác đi.',
  'Mọi cảm xúc đều như mây trôi qua. Đừng bám lấy, cũng đừng đuổi đi.',
  'Làm một việc cho đến nơi cũng là một cách tu tập.',
  'Có những ngày chỉ cần giữ lòng nhẹ nhàng là đã đủ.',
  'Nhân nào quả nấy. Hôm nay bạn đang gieo hạt gì?',
  'Cảm ơn những khó khăn đã dạy ta kiên nhẫn.',
  'Khi nhận lời góp ý, hãy hít một hơi trước rồi hãy phản ứng.',
  'Sống chậm lại một chút để nhìn thấy điều đang có.',
  'Một nụ cười gửi cho người lạ cũng là bố thí.',
  'Tha thứ không phải để người kia nhẹ lòng, mà để mình đỡ nặng.',
  'Đi bộ chậm, từng bước một, là một buổi thiền không cần tìm chỗ ngồi.',
  'Cái tâm bình thản không phải là không có sóng, mà là biết đứng vững trên sóng.',
  'Hôm nay làm một việc nhỏ giúp người mà không mong ai biết.',
  'Điều quý nhất ta có là thời gian. Hãy dùng nó cho người và việc đáng quý.',
  'Mỗi lần nhận ra mình đang lo nghĩ là một lần được quay về hiện tại.',
  'Sống tử tế hôm nay là món quà tốt nhất cho chính mình của ngày mai.',
];

export interface BuddhistEvent {
  lunarDay: number;
  lunarMonth: number;
  name: string;
  note: string;
}

// Các ngày lễ, vía lớn theo âm lịch (theo truyền thống Phật giáo Việt Nam).
export const BUDDHIST_EVENTS: BuddhistEvent[] = [
  { lunarDay: 1, lunarMonth: 1, name: 'Vía Phật Di Lặc', note: 'Mùng 1 Tết, ngày vía Đức Phật Di Lặc.' },
  { lunarDay: 15, lunarMonth: 1, name: 'Rằm Thượng Nguyên', note: 'Rằm tháng Giêng, ngày lễ đầu năm.' },
  { lunarDay: 8, lunarMonth: 2, name: 'Ngày Phật xuất gia', note: 'Kỷ niệm Thái tử Tất Đạt Đa xuất gia.' },
  { lunarDay: 15, lunarMonth: 2, name: 'Ngày Phật nhập Niết Bàn', note: 'Kỷ niệm Đức Phật nhập Niết Bàn.' },
  { lunarDay: 19, lunarMonth: 2, name: 'Vía Quán Thế Âm đản sinh', note: 'Ngày vía Bồ Tát Quán Thế Âm.' },
  { lunarDay: 15, lunarMonth: 4, name: 'Lễ Phật Đản', note: 'Kỷ niệm ngày Đức Phật đản sinh.' },
  { lunarDay: 19, lunarMonth: 6, name: 'Vía Quán Thế Âm thành đạo', note: 'Ngày vía Bồ Tát Quán Thế Âm thành đạo.' },
  { lunarDay: 15, lunarMonth: 7, name: 'Lễ Vu Lan', note: 'Rằm tháng Bảy, mùa báo hiếu cha mẹ.' },
  { lunarDay: 30, lunarMonth: 7, name: 'Vía Địa Tạng Bồ Tát', note: 'Ngày vía Bồ Tát Địa Tạng.' },
  { lunarDay: 19, lunarMonth: 9, name: 'Vía Quán Thế Âm xuất gia', note: 'Ngày vía Bồ Tát Quán Thế Âm xuất gia.' },
  { lunarDay: 30, lunarMonth: 9, name: 'Vía Phật Dược Sư', note: 'Ngày vía Đức Phật Dược Sư.' },
  { lunarDay: 17, lunarMonth: 11, name: 'Vía Phật A Di Đà', note: 'Ngày vía Đức Phật A Di Đà.' },
  { lunarDay: 8, lunarMonth: 12, name: 'Ngày Phật thành đạo', note: 'Mùng 8 tháng Chạp, kỷ niệm Đức Phật thành đạo.' },
];
