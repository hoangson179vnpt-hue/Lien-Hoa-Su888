import type { BuddhaArtwork, DharmaTalk, ZenPoem } from '../types/dharma';

/** Hình minh họa do Liên Hoa Sư tự vẽ (SVG), không dùng ảnh bên thứ ba. */
export const EXTRA_IMAGES = {
  diaTang: '/images/dia-tang-bo-tat.svg',
  quanAm: '/images/quan-the-am-binh-duong-lieu.svg',
  cucLac: '/images/cuc-lac-hoang-hon.svg',
  duocSu: '/images/duoc-su-luu-ly.svg',
} as const;

export const EXTRA_TALKS: DharmaTalk[] = [
  {
    id: 'talk-hieu-hanh-bao-an',
    title: 'Chữ Hiếu Trong Đạo Phật: Báo Ân Cha Mẹ Khi Còn Và Khi Mất',
    subtitle: 'Từ câu chuyện hiếu nữ trong kinh Địa Tạng đến những việc nhỏ có thể làm cho cha mẹ mỗi ngày.',
    teacher: 'Liên Hoa Sư biên soạn',
    category: 'Đời Sống Tỉnh Thức',
    readMinutes: 6,
    publishedDate: 'Tháng 12, 2026',
    image: EXTRA_IMAGES.diaTang,
    imageAlt: 'Hình họa Địa Tạng Bồ Tát cầm tích trượng và minh châu trên tòa sen',
    pullQuote: 'Hiếu không phải là món nợ phải trả, mà là cách ta học biết ơn bằng hành động cụ thể.',
    paragraphs: [
      'Trong kinh Địa Tạng, nền móng của đại nguyện lại bắt đầu từ một nỗi niềm rất gần gũi: lòng thương mẹ. Cô gái Bà-la-môn trong tiền thân của Bồ Tát và cô Quang Mục đều vì mẹ mà phát tâm làm lành, rồi từ tình thương riêng mở rộng thành tình thương muôn loài.',
      'Đạo Phật xem hiếu là gốc của nhiều đức hạnh khác. Một người biết cúi đầu cảm ơn cha mẹ thường cũng biết cảm ơn thầy cô, bạn bè và những người xa lạ đã giúp mình. Chữ hiếu vì vậy là bài tập đầu tiên của lòng biết ơn.',
      'Hiếu khi cha mẹ còn: dành thời gian hỏi han, ngồi ăn với nhau một bữa cơm, lắng nghe mà không vội sửa lời. Những điều ấy nhỏ nhưng quý hơn nhiều món quà đắt tiền. Hiếu cũng là giúp cha mẹ có đời sống tinh thần lành mạnh, như cùng đi chùa, cùng làm một việc thiện.',
      'Hiếu khi cha mẹ đã khuất: giữ gìn nếp nhà, làm phước, tụng kinh, bố thí và hồi hướng công đức. Quan trọng hơn cả là sống tử tế, vì cách sống của con cháu chính là lời tri ân đẹp nhất dành cho người đã nuôi mình khôn lớn.',
    ],
    takeaways: [
      'Hiếu là hạt giống đầu tiên của lòng từ bi rộng lớn.',
      'Một bữa cơm, một cuộc gọi, một lần lắng nghe đều là hành động báo ân.',
      'Làm lành và hồi hướng là cách nối tình thương với người đã khuất.',
    ],
  },
  {
    id: 'talk-niem-phat-doi-thuong',
    title: 'Niệm Phật Giữa Đời Thường: Mỗi Hơi Thở Một Danh Hiệu',
    subtitle: 'Cách đưa câu niệm Phật vào giờ đi làm, nấu cơm, chờ xe mà không cần thêm thời gian.',
    teacher: 'Liên Hoa Sư biên soạn',
    category: 'Thiền Quán',
    readMinutes: 5,
    publishedDate: 'Tháng 12, 2026',
    image: EXTRA_IMAGES.cucLac,
    imageAlt: 'Hoàng hôn rực vàng trên ao sen và bảo tháp, gợi hình ảnh cõi Cực Lạc',
    pullQuote: 'Một câu niệm Phật nhẹ nhàng có thể là chiếc neo giữ tâm giữa cơn sóng công việc.',
    paragraphs: [
      'Kinh A Di Đà dạy pháp trì danh: giữ danh hiệu Phật với tâm nhất định. Điều này nghe có vẻ cao xa, nhưng thực tế có thể bắt đầu rất đơn giản, ngay trong những khoảng trống nhỏ của ngày.',
      'Thử gắn câu niệm với hơi thở. Thở vào thầm niệm "Nam Mô", thở ra niệm "A Di Đà Phật". Đi bộ có thể niệm theo bước chân. Khi chờ đèn đỏ, khi nấu cơm hay khi đợi cuộc họp bắt đầu, bạn chỉ cần mỉm cười và trở về câu niệm.',
      'Nếu tâm chạy sang chuyện khác, đừng trách mình. Chỉ cần biết "à, mình đang nghĩ ngợi" rồi nhẹ nhàng quay về. Chính khoảnh khắc nhận ra và quay về là điều rèn luyện chánh niệm.',
      'Có thể kết hợp chuỗi 108 hạt trong ứng dụng để đếm vòng, mỗi ngày vài chục câu là đủ. Quan trọng là đều đặn và thật lòng, chứ không phải nhiều hay ít.',
    ],
    takeaways: [
      'Gắn câu niệm với hơi thở hoặc bước chân để thực hành mọi lúc.',
      'Khi tâm đi lạc, nhận ra rồi quay về chính là tu tập.',
      'Đều đặn mỗi ngày quan trọng hơn số lượng.',
    ],
  },
  {
    id: 'talk-tu-bi-cua-quan-am',
    title: 'Lắng Nghe Như Quán Thế Âm',
    subtitle: 'Danh hiệu Quán Thế Âm gợi mở một cách sống: nghe tiếng kêu của người khác bằng cả trái tim.',
    teacher: 'Liên Hoa Sư biên soạn',
    category: 'Bát Chánh Đạo',
    readMinutes: 5,
    publishedDate: 'Tháng 12, 2026',
    image: EXTRA_IMAGES.quanAm,
    imageAlt: 'Hình họa Quán Thế Âm Bồ Tát áo trắng cầm bình dương liễu',
    pullQuote: 'Lắng nghe trọn vẹn là món quà từ bi mà ai cũng có thể trao tặng.',
    paragraphs: [
      '"Quán" là xem xét, "Thế Âm" là âm thanh của thế gian. Quán Thế Âm là vị Bồ Tát biết lắng nghe tiếng kêu của những người đang khổ. Từ danh hiệu ấy, có thể rút ra một bài thực tập giản dị: nghe người khác bằng sự hiện diện trọn vẹn.',
      'Khi một người thân kể về nỗi buồn, ta thường vội khuyên nhủ hoặc so sánh với trường hợp của mình. Quán Thế Âm dạy ta dừng lại: để điện thoại xuống, nhìn người ấy, và chỉ nghe. Nhiều khi, được nghe đã là một nửa sự chữa lành.',
      'Ngoài ra, chiếc bình dương liễu trong tay Bồ Tát tượng trưng cho nước cam lộ làm dịu nóng bức, còn nhành liễu mềm mại nhắc rằng từ bi cần sự dịu dàng, uyển chuyển, không cứng nhắc phán xét.',
      'Mỗi ngày, hãy chọn một người và dành cho họ năm phút lắng nghe không ngắt lời. Đó là cách ta trở thành một hóa thân nhỏ của lòng từ bi.',
    ],
    takeaways: [
      'Lắng nghe không phán xét là gốc rễ của từ bi.',
      'Dừng việc đang làm, nhìn và nghe trọn vẹn một người trong năm phút.',
      'Dịu dàng và mềm mại cũng là một dạng sức mạnh.',
    ],
  },
  {
    id: 'talk-duoc-su-chua-lanh',
    title: 'Chữa Lành Thân Tâm Theo Tinh Thần Phật Dược Sư',
    subtitle: 'Mười hai đại nguyện nhắc ta chăm sóc sức khỏe, giúp người yếu thế và giữ tâm sáng.',
    teacher: 'Liên Hoa Sư biên soạn',
    category: 'Đời Sống Tỉnh Thức',
    readMinutes: 6,
    publishedDate: 'Tháng 12, 2026',
    image: EXTRA_IMAGES.duocSu,
    imageAlt: 'Hình họa Phật Dược Sư mặc áo xanh lưu ly, tay cầm bát thuốc',
    pullQuote: 'Thân khỏe giúp ta có sức thực hành, tâm an giúp ta biết dùng sức ấy cho điều tốt.',
    paragraphs: [
      'Phật Dược Sư được gọi là Vị Thầy Thuốc của chúng sinh. Điều quý ở Ngài không chỉ là nguyện chữa bệnh thân mà còn là nguyện chữa cái khổ do nghèo thiếu, lo sợ, bị bỏ rơi và lạc lối.',
      'Từ tinh thần ấy, ta có thể tự đặt vài việc nhỏ: ngủ đủ giấc, ăn uống điều độ, vận động nhẹ, và dành vài phút ngồi thở yên tĩnh. Chăm sóc thân thể không phải ích kỷ, đó là giữ gìn phương tiện để làm việc tốt.',
      'Khi người thân hoặc bạn bè đau yếu, một lời hỏi thăm, một bữa cháo, một lần đưa đi khám đều là hạnh Dược Sư. Với những vấn đề sức khỏe thực sự, hãy tìm đến bác sĩ; thực hành tâm linh là nguồn hỗ trợ tinh thần song hành, không thay thế điều trị y khoa.',
      'Cuối cùng, chữa tâm là giảm bớt tham, sân, si. Mỗi lần ta nhận ra cơn giận và dịu lại, ta đã uống một giọt thuốc quý.',
    ],
    takeaways: [
      'Chăm sóc thân khỏe và tâm an là nền tảng để làm việc thiện.',
      'Giúp người bệnh bằng những việc cụ thể, và luôn tìm đến y tế khi cần.',
      'Nhận ra và làm dịu cơn giận là cách chữa tâm hằng ngày.',
    ],
  },
];

export const EXTRA_POEMS: ZenPoem[] = [
  {
    id: 'poem-van-hanh-than-nhu-dien-anh',
    title: 'Thị Đệ Tử (Thân Như Bóng Chớp)',
    author: 'Thiền sư Vạn Hạnh',
    era: 'Thời Lý · Thế kỷ X–XI',
    lines: [
      'Thân như điện ảnh hữu hoàn vô,',
      'Vạn mộc xuân vinh thu hựu khô.',
      'Nhậm vận thịnh suy vô bố úy,',
      'Thịnh suy như lộ thảo đầu phô.',
    ],
    reflection:
      'Thân người như bóng chớp, có rồi lại không; cây cỏ mùa xuân tươi tốt, mùa thu lại khô. Hãy bình thản trước thịnh suy, vì thịnh suy cũng chỉ như giọt sương trên đầu ngọn cỏ. Bài kệ nhắc về vô thường và sự an nhiên.',
  },
  {
    id: 'poem-loi-nguyen-dia-tang',
    title: 'Lời Nguyện Trước Tôn Tượng Địa Tạng',
    author: 'Liên Hoa Sư sáng tác',
    era: 'Đương đại',
    lines: [
      'Con xin cúi lạy Địa Tạng Vương,',
      'Nguyện độ muôn loài thoát khổ thương.',
      'Địa ngục chưa không lòng chẳng dứt,',
      'Con theo hạnh Ngài, bước thiện lương.',
    ],
    reflection:
      'Bài thơ ngắn lấy cảm hứng từ đại nguyện của Bồ Tát Địa Tạng: không bỏ sót ai. Khi đọc, có thể khép mắt nghĩ về một người thân đã khuất hoặc một người đang khổ, và gửi đến họ lời chúc bình an.',
  },
  {
    id: 'poem-quan-am-nuoc-cam-lo',
    title: 'Nước Cam Lộ',
    author: 'Liên Hoa Sư sáng tác',
    era: 'Đương đại',
    lines: [
      'Nhành dương một giọt trong veo,',
      'Rưới lên nỗi nóng cho chiều bớt oi.',
      'Ai nghe tiếng khóc trong đời,',
      'Dừng chân lắng lại, là nơi từ bi.',
    ],
    reflection:
      'Hình ảnh bình dương liễu của Quán Thế Âm là biểu tượng của sự dịu mát. Ý thơ nhắc rằng lắng nghe và dừng lại với nỗi đau của người khác đã là một cách thực hành từ bi.',
  },
  {
    id: 'poem-duoc-su-anh-sang',
    title: 'Ánh Sáng Lưu Ly',
    author: 'Liên Hoa Sư sáng tác',
    era: 'Đương đại',
    lines: [
      'Lưu ly một cõi xanh trong,',
      'Bát thuốc ân tình ấm lòng người đau.',
      'Thân an tâm tĩnh nhiệm mầu,',
      'Ngày xanh khỏe mạnh, đường sau nhẹ nhàng.',
    ],
    reflection:
      'Lấy hình ảnh Phật Dược Sư làm cảm hứng, bài thơ gợi lời chúc sức khỏe và bình an cho người đang đau yếu và người chăm sóc họ.',
  },
];

export const EXTRA_ARTWORKS: BuddhaArtwork[] = [
  {
    id: 'art-dia-tang-tich-truong',
    accessionNo: 'LHT.2026.07',
    title: 'Địa Tạng Bồ Tát Và Tích Trượng Minh Châu',
    subject: 'Hình họa Bồ Tát Địa Tạng',
    medium: 'Tranh minh họa vector do Liên Hoa Sư vẽ',
    lighting: 'Hào quang vàng trên nền đêm',
    image: EXTRA_IMAGES.diaTang,
    alt: 'Hình họa Địa Tạng Bồ Tát ngồi trên tòa sen, tay cầm minh châu, bên cạnh là tích trượng vàng',
    aspect: '3/4',
    caption: 'Fig. 7 — Tích trượng soi đường, minh châu soi sáng: hai biểu tượng của đại nguyện cứu khổ.',
    contemplation:
      'Ánh sáng nhỏ trong lòng bàn tay nhắc ta rằng một việc thiện nhỏ cũng đủ soi sáng một góc tối.',
  },
  {
    id: 'art-quan-am-binh-duong',
    accessionNo: 'LHT.2026.08',
    title: 'Quán Thế Âm Và Bình Dương Liễu',
    subject: 'Hình họa Bồ Tát Quán Thế Âm áo trắng',
    medium: 'Tranh minh họa vector do Liên Hoa Sư vẽ',
    lighting: 'Ánh trăng dịu trên mặt nước',
    image: EXTRA_IMAGES.quanAm,
    alt: 'Hình họa Quán Thế Âm áo trắng ngồi trên tòa sen cạnh bình dương liễu và mặt nước núi non',
    aspect: '4/3',
    caption: 'Fig. 8 — Bình nước cam lộ và nhành liễu xanh: biểu tượng của lòng từ bi dịu mát.',
    contemplation:
      'Nhìn nhành liễu mềm trong gió, ta hiểu rằng dịu dàng cũng có thể vững chãi.',
  },
  {
    id: 'art-cuc-lac-hoang-hon',
    accessionNo: 'LHT.2026.09',
    title: 'Hoàng Hôn Cõi Cực Lạc',
    subject: 'Hình tượng cõi Tịnh Độ',
    medium: 'Tranh minh họa vector do Liên Hoa Sư vẽ',
    lighting: 'Ánh vàng cam của hoàng hôn',
    image: EXTRA_IMAGES.cucLac,
    alt: 'Mặt trời lặn đỏ vàng phía sau núi và bảo tháp, ao sen hồng phía trước',
    aspect: '16/9',
    caption: 'Fig. 9 — Mặt trời lặn nhắc hình ảnh quán tưởng trong kinh Quán Vô Lượng Thọ.',
    contemplation:
      'Khi mặt trời xuống, tâm dịu lại; đó là lúc thích hợp để niệm Phật và nhìn lại một ngày đã qua.',
  },
  {
    id: 'art-duoc-su-luu-ly',
    accessionNo: 'LHT.2026.10',
    title: 'Phật Dược Sư Trong Đêm Lưu Ly',
    subject: 'Hình họa Phật Dược Sư',
    medium: 'Tranh minh họa vector do Liên Hoa Sư vẽ',
    lighting: 'Hào quang xanh lưu ly trong đêm sao',
    image: EXTRA_IMAGES.duocSu,
    alt: 'Hình họa Phật Dược Sư mặc áo xanh lưu ly, tay cầm bát thuốc, ngồi trên tòa sen dưới trời đêm đầy sao',
    aspect: '4/3',
    caption: 'Fig. 10 — Màu xanh lưu ly trong suốt tượng trưng cho sự thanh tịnh và chữa lành.',
    contemplation:
      'Trong đêm tĩnh lặng, hãy gửi lời chúc sức khỏe đến những người đang đau yếu mà bạn thương.',
  },
];
