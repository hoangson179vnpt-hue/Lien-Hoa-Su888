import type { BuddhistSutra } from '../types/dharma';

/**
 * Các bộ kinh bổ sung. Phần "commentary" là lược giải do Góc An Nhiên tự biên soạn
 * bằng lời văn riêng (không sao chép bản dịch có bản quyền). Những câu kệ, danh hiệu
 * và chân ngôn trong phần "stanza" là văn truyền thống đã lưu hành rộng rãi.
 */
export const EXTRA_SUTRAS: BuddhistSutra[] = [
  // ───────────────────────── KINH ĐỊA TẠNG ─────────────────────────
  {
    id: 'sutra-dia-tang',
    title: 'Kinh Địa Tạng Bồ Tát Bản Nguyện',
    paliOrSanskrit: 'Kṣitigarbha Bodhisattva Pūrvapraṇidhāna Sūtra',
    tradition: 'Đại Thừa · 13 phẩm · Lược giải đại ý',
    chantMinutes: 90,
    openingInvocation: 'Nam Mô Đại Nguyện Địa Tạng Vương Bồ Tát (3 lần)',
    verses: [
      {
        id: 'dt-0',
        stanza:
          'Vô thượng thậm thâm vi diệu pháp, bách thiên vạn kiếp nan tao ngộ. Ngã kim kiến văn đắc thọ trì, nguyện giải Như Lai chân thật nghĩa.',
        commentary:
          'Bài kệ khai kinh truyền thống. Ý nói: giáo pháp cao tột, sâu mầu này trăm ngàn muôn kiếp khó gặp; nay con được thấy, được nghe và được thọ trì, xin nguyện hiểu thấu nghĩa chân thật của Đức Như Lai. Trước khi tụng hoặc đọc, đây là lúc để lắng tâm.',
      },
      {
        id: 'dt-1',
        stanza: 'Phẩm 1 — Thần Thông Ở Cung Trời Đao Lợi',
        commentary:
          'Đức Phật lên cung trời Đao Lợi để thuyết pháp cho thân mẫu và đại chúng, vô số chư Phật, Bồ Tát từ muôn cõi về dự. Ngài bảo Bồ Tát Văn Thù Sư Lợi rằng Bồ Tát Địa Tạng từ vô lượng kiếp đã và đang độ thoát chúng sinh khổ nạn. Kinh kể lại tiền thân của Ngài: một cô gái Bà-la-môn có lòng hiếu thảo sâu nặng, vì thương mẹ mà lễ Phật, cúng dường, cầu nguyện cho mẹ thoát khổ. Đây là hạt giống của đại nguyện về sau.',
      },
      {
        id: 'dt-2',
        stanza: 'Phẩm 2 — Phân Thân Tập Hội',
        commentary:
          'Vô số thân Bồ Tát Địa Tạng ở khắp các cõi cùng quy tụ về nghe Phật dạy. Đức Phật xoa đầu thọ ký, nhắc rằng chúng sinh đời sau còn cang cường, khó điều phục, mong Ngài tiếp tục giáo hóa. Địa Tạng thưa rằng Ngài nguyện độ hết chúng sinh trong vô số kiếp, nên xin Phật chớ lo lắng. Phẩm này nói về sự kiên trì của lòng đại bi: thương không mỏi, giúp không bỏ ai.',
      },
      {
        id: 'dt-3',
        stanza: 'Phẩm 3 — Quán Sát Nghiệp Duyên Của Chúng Sinh',
        commentary:
          'Thân mẫu của Đức Phật hỏi về nghiệp, tội và phước của chúng sinh Diêm Phù Đề (cõi người). Địa Tạng giải thích đại ý: mọi việc thiện, ác đều tạo thành nhân, rồi chín muồi thành quả, không ai thay thế được ai gánh nghiệp của mình. Phẩm nhấn mạnh nhân quả như một quy luật tự nhiên, không phải sự trừng phạt từ bên ngoài, nhờ đó người nghe biết cẩn trọng trong từng ý nghĩ, lời nói, việc làm.',
      },
      {
        id: 'dt-4',
        stanza: 'Phẩm 4 — Nghiệp Cảm Của Chúng Sinh Cõi Diêm Phù',
        commentary:
          'Địa Tạng nói chi tiết hơn về việc nghiệp nào dẫn đến cảnh khổ nào, từ sát sinh, trộm cắp, tà dâm, nói dối đến bất hiếu và không tin nhân quả. Trong phẩm có câu chuyện cô Quang Mục: vì cứu mẹ đã mất, cô chí thành niệm danh hiệu Phật, cúng dường và hồi hướng công đức, nhờ đó mẹ được thoát khổ, còn cô phát nguyện cứu giúp những người đang khổ. Bài học cốt lõi: lòng hiếu thảo kết hợp với niệm Phật và làm lành có sức chuyển hóa lớn.',
      },
      {
        id: 'dt-5',
        stanza: 'Phẩm 5 — Danh Hiệu Các Địa Ngục',
        commentary:
          'Bồ Tát Vô Biên Thân thỉnh hỏi, Địa Tạng nêu tên và tính chất các cảnh giới khổ để người nghe sinh lòng sợ ác, ưa thiện. Có thể đọc phẩm này như lời nhắc về hậu quả của tham, sân, si: những thói quen xấu nuôi dưỡng mãi sẽ kéo ta vào vòng khổ não ngay cả trong đời này. Mục đích của kinh là khơi dậy tâm sám hối và hướng thiện, không phải để gieo nỗi sợ.',
      },
      {
        id: 'dt-6',
        stanza: 'Phẩm 6 — Như Lai Tán Thán',
        commentary:
          'Đức Phật ca ngợi đại nguyện và uy thần của Địa Tạng, nói rằng công đức ấy chư Phật cũng khó nói hết. Phật dạy rằng ai nghe danh, lễ lạy, cúng dường, tán thán Bồ Tát sẽ gieo được nhiều thiện căn, được các vị hộ pháp gìn giữ. Phẩm đóng vai trò khích lệ: Phật tin chắc nơi sức mạnh của hạnh nguyện cứu khổ.',
      },
      {
        id: 'dt-7',
        stanza: 'Phẩm 7 — Lợi Ích Cho Người Còn Và Người Mất',
        commentary:
          'Phẩm này thường được tụng khi cầu siêu và cũng là phẩm gần gũi nhất với đời sống. Kinh dạy rằng khi người thân qua đời, việc thiện của người còn sống như bố thí, cúng dường, tụng kinh, phóng sinh, làm phước hồi hướng sẽ đem lại lợi lạc cho người mất; đồng thời người làm cũng nhận phần lớn công đức. Lời nhắc quan trọng: đừng chờ đến khi cuối đời mới làm lành, hãy làm phước ngay khi còn khỏe mạnh.',
      },
      {
        id: 'dt-8',
        stanza: 'Phẩm 8 — Chúng Vua Diêm La Tán Thán',
        commentary:
          'Diêm La Vương cùng các vị quỷ vương đến đảnh lễ Phật, thưa rằng họ thấy người nào ở cõi người làm lành sẽ nhẹ nhàng, người nào tạo ác thì gánh khổ, và mong Bồ Tát Địa Tạng hộ trì chúng sinh. Phật khen ngợi sự thành tâm hộ pháp ấy. Ý nghĩa: ngay cả những cảnh giới tưởng như đáng sợ cũng có những người nguyện hỗ trợ việc cứu khổ, cho thấy tinh thần từ bi bao trùm khắp nơi.',
      },
      {
        id: 'dt-9',
        stanza: 'Phẩm 9 — Xưng Danh Hiệu Chư Phật',
        commentary:
          'Địa Tạng nói về công đức niệm danh hiệu các Đức Phật. Chỉ cần một niệm thành khẩn, tâm đã gieo duyên giải thoát; niệm nhiều thì phước lớn, nghiệp chướng giảm bớt. Phẩm này khuyến khích hành giả duy trì niệm Phật hằng ngày, xem đó như cách giữ cho tâm không rời khỏi chánh niệm giữa bao việc đời.',
      },
      {
        id: 'dt-10',
        stanza: 'Phẩm 10 — So Sánh Công Đức Bố Thí',
        commentary:
          'Phật dạy cách đánh giá phước báo bố thí: không chỉ tính nhiều hay ít vật chất, mà còn tính ở tâm. Một người nghèo có lòng chân thành, giúp đỡ người khác bằng chút ít của mình, công đức có thể lớn hơn người giàu bố thí mà tâm cao ngạo. Bố thí đối với bậc đáng kính, người nghèo khổ hay cúng dường Tam Bảo đều có phước khác nhau, nhưng gốc rễ vẫn là tâm chân thành và không mong cầu đền đáp.',
      },
      {
        id: 'dt-11',
        stanza: 'Phẩm 11 — Địa Thần Hộ Pháp',
        commentary:
          'Bồ Tát Kiên Lao Địa Thần bạch Phật rằng ông thường thấy người cúng dường, thờ phụng Địa Tạng thì nơi ở được bình an, tai họa tiêu trừ, mùa màng thuận lợi. Địa Thần nguyện che chở những nơi có hình tượng Bồ Tát hoặc nơi có người tụng kinh. Hình ảnh đất đai làm nền tảng nâng đỡ nhắc ta nhớ: đời sống an lành luôn gắn với lòng biết ơn và sự gìn giữ môi trường sống.',
      },
      {
        id: 'dt-12',
        stanza: 'Phẩm 12 — Lợi Ích Khi Thấy Nghe',
        commentary:
          'Đức Phật phóng ánh sáng và nói về vô số lợi ích khi người ta thấy, nghe, lễ bái, chiêm ngưỡng tôn tượng hoặc tụng đọc kinh này: nghiệp chướng giảm, gia đình hòa thuận, bệnh tật được nhẹ nhàng, tâm lành tăng trưởng. Kinh cũng nhắc rằng ánh sáng và danh hiệu chỉ là phương tiện; điều chuyển hóa thật sự là sự thực hành, thay đổi trong cách sống hàng ngày.',
      },
      {
        id: 'dt-13',
        stanza: 'Phẩm 13 — Phó Chúc Người Trời',
        commentary:
          'Đức Phật xoa đầu Địa Tạng, giao phó việc giáo hóa chúng sinh đời vị lai cho Ngài, đặc biệt những ai còn mê lầm, chưa gặp chánh pháp. Địa Tạng thưa nguyện không bỏ sót một ai. Từ đó có câu nguyện nổi tiếng gắn với Ngài: địa ngục chưa trống thì chưa thành Phật, chúng sinh độ hết mới chứng quả Bồ Đề. Đây là tinh thần Bồ Tát đạo: hạnh phúc của mình không tách khỏi hạnh phúc của muôn loài.',
      },
    ],
    closingDedication:
      'Nguyện đem công đức này hồi hướng cho cha mẹ, ông bà, người thân đã khuất được siêu sinh an lạc; người còn sống được bình an, chánh niệm; tất cả chúng sinh cùng thoát khổ, thành tựu đạo lành.',
  },

  // ───────────────────────── PHẨM PHỔ MÔN ─────────────────────────
  {
    id: 'sutra-pho-mon',
    title: 'Phẩm Phổ Môn — Quán Thế Âm Bồ Tát',
    paliOrSanskrit: 'Samantamukha Parivarta · Diệu Pháp Liên Hoa Kinh',
    tradition: 'Đại Thừa · Phẩm thứ 25 kinh Pháp Hoa · Lược giải',
    chantMinutes: 25,
    openingInvocation: 'Nam Mô Đại Từ Đại Bi Cứu Khổ Cứu Nạn Quán Thế Âm Bồ Tát (3 lần)',
    verses: [
      {
        id: 'pm-1',
        stanza: 'Vì sao gọi là Quán Thế Âm?',
        commentary:
          'Bồ Tát Vô Tận Ý hỏi Đức Phật lý do Bồ Tát được gọi là Quán Thế Âm. Đức Phật đáp: khi chúng sinh chịu khổ, nếu nhất tâm xưng niệm danh hiệu Ngài, Bồ Tát quán sát âm thanh ấy tức thời đến cứu độ. "Quán" là lắng nghe bằng tâm, "Thế Âm" là tiếng kêu khổ của thế gian. Danh hiệu mang đúng ý nghĩa của lòng từ bi biết lắng nghe.',
      },
      {
        id: 'pm-2',
        stanza: 'Cứu khổ nạn nơi lửa, nước, gươm đao và hiểm họa',
        commentary:
          'Phẩm liệt kê nhiều tai nạn: lửa lớn, nước cuốn, giặc cướp, xiềng xích, thú dữ, bão tố. Người xưng danh hiệu với lòng chí thành đều được che chở. Có thể hiểu ở hai tầng: bên ngoài là sự gia hộ khi gặp nguy hiểm, bên trong là sức mạnh của tâm bình tĩnh giúp ta vượt qua biến cố mà không hoảng loạn.',
      },
      {
        id: 'pm-3',
        stanza: 'Hóa giải tham, sân, si và ước nguyện chính đáng',
        commentary:
          'Người thường niệm Quán Thế Âm với lòng cung kính sẽ dần giảm nhẹ ba độc: nhiều tham dục thì bớt tham, nhiều giận dữ thì bớt sân, nhiều mê muội thì thêm sáng suốt. Kinh cũng nói người cầu con, cầu một gia đình thuận hòa với tâm lành đều được viên mãn. Điều cốt lõi ở đây là chuyển hóa nội tâm trước, phước lành sẽ theo sau.',
      },
      {
        id: 'pm-4',
        stanza: 'Ba mươi ba ứng thân — Hiện thân tùy duyên',
        commentary:
          'Quán Thế Âm hóa hiện nhiều thân: khi cần thân Phật thì hiện thân Phật; cần thân vua, quan, học giả, người thường, phụ nữ, trẻ em… thì hiện thân ấy để thuyết pháp phù hợp. Nghĩa là từ bi không đóng khung trong một hình thức. Mỗi người có thể là "Quán Thế Âm" của người khác bằng cách lắng nghe và giúp đỡ đúng lúc, đúng cách.',
      },
      {
        id: 'pm-5',
        stanza: 'Hạnh vô úy và lời kệ khuyên niệm danh hiệu',
        commentary:
          'Phẩm nhắc rằng Quán Thế Âm ban sự không sợ hãi (thí vô úy) cho chúng sinh giữa cảnh khốn cùng. Cuối phẩm, Vô Tận Ý cởi chuỗi anh lạc cúng dường, Bồ Tát nhận vì lòng thương chúng sinh. Phần kệ tóm lại: hãy niệm niệm không nghi, vì Quán Thế Âm là nơi nương tựa thanh tịnh cho người khổ nạn, tử vong, tai ách.',
      },
    ],
    closingDedication:
      'Nguyện lòng từ bi của Quán Thế Âm soi sáng nơi chúng con, khiến chúng con biết lắng nghe, biết thương yêu, và biết cứu giúp người khổ khi có thể.',
  },

  // ───────────────────────── KINH A DI ĐÀ ─────────────────────────
  {
    id: 'sutra-a-di-da',
    title: 'Kinh A Di Đà',
    paliOrSanskrit: 'Sukhāvatīvyūha Sūtra (bản ngắn) · Phật Thuyết A Di Đà Kinh',
    tradition: 'Đại Thừa · Tịnh Độ Tông · Lược giải',
    chantMinutes: 30,
    openingInvocation: 'Nam Mô A Di Đà Phật (3 lần)',
    verses: [
      {
        id: 'ad-1',
        stanza: 'Duyên khởi — Đức Phật thuyết kinh cho ngài Xá Lợi Phất',
        commentary:
          'Tại tinh xá Kỳ Viên, Đức Phật nói với Xá Lợi Phất, vị đệ tử có trí tuệ bậc nhất. Điểm đặc biệt: đây là kinh Phật tự nói ra, không do ai thưa hỏi, cho thấy pháp môn này rất thiết tha, như lời chỉ đường trực tiếp.',
      },
      {
        id: 'ad-2',
        stanza: 'Cõi Cực Lạc phương Tây',
        commentary:
          'Phật kể về thế giới Cực Lạc ở phương Tây, nơi chúng sinh không có khổ, chỉ có an vui. Cõi ấy có ao bảy báu, nước công đức, hàng cây, lan can và lưới báu; chim đủ màu cất tiếng pháp nhắc người nghe nhớ Phật, nhớ Pháp, nhớ Tăng. Hình ảnh rực rỡ ấy là cách diễn tả một cõi thanh tịnh, nơi mọi cảnh vật đều nuôi dưỡng tâm giác ngộ.',
      },
      {
        id: 'ad-3',
        stanza: 'Vì sao gọi là A Di Đà?',
        commentary:
          'Đức Phật A Di Đà có ánh sáng vô lượng, chiếu khắp mười phương không chướng ngại, và thọ mạng vô lượng. Ngài cùng đại chúng Thanh Văn, Bồ Tát đông không kể xiết. Danh hiệu "A Di Đà" mang nghĩa vô lượng quang, vô lượng thọ: ánh sáng của trí tuệ và đời sống của từ bi không giới hạn.',
      },
      {
        id: 'ad-4',
        stanza: 'Pháp môn trì danh — Nhất tâm bất loạn',
        commentary:
          'Cốt lõi của kinh: nếu có người nghe danh hiệu A Di Đà Phật mà chấp trì, niệm một ngày đến bảy ngày, nhất tâm không loạn, thì lúc lâm chung sẽ được Phật cùng Thánh chúng hiện đến tiếp dẫn. Điều Phật nhấn mạnh là sự nhất tâm, chứ không phải số lượng. Với người bận rộn, đây là phương pháp thực hành giản dị: niệm Phật trong từng khoảnh khắc đời thường.',
      },
      {
        id: 'ad-5',
        stanza: 'Chư Phật sáu phương cùng tán thán, khuyên tin nhận',
        commentary:
          'Phật nêu các Đức Phật ở các phương Đông, Nam, Tây, Bắc, Trên, Dưới cùng ca ngợi pháp môn này và khuyên chúng sinh tin nhận. Kinh kết với lời nhắc: nên phát nguyện sanh về Cực Lạc vì gặp được pháp này là điều rất hiếm. Nghe xong, đại chúng hoan hỷ, tin nhận, làm lễ rồi lui ra.',
      },
    ],
    closingDedication:
      'Nguyện sanh Tây phương Tịnh độ trung, chín phẩm hoa sen làm cha mẹ; hoa nở thấy Phật ngộ vô sinh, Bồ Tát bất thoái làm bạn lữ.',
  },

  // ───────────────────────── KINH DƯỢC SƯ ─────────────────────────
  {
    id: 'sutra-duoc-su',
    title: 'Kinh Dược Sư Lưu Ly Quang Như Lai Bản Nguyện',
    paliOrSanskrit: 'Bhaiṣajyaguru Sūtra',
    tradition: 'Đại Thừa · Phật Dược Sư · Lược giải',
    chantMinutes: 45,
    openingInvocation: 'Nam Mô Tiêu Tai Diên Thọ Dược Sư Phật (3 lần)',
    verses: [
      {
        id: 'ds-1',
        stanza: 'Cõi Tịnh Lưu Ly phương Đông',
        commentary:
          'Đức Phật giới thiệu với Bồ Tát Văn Thù Sư Lợi về Đức Dược Sư Lưu Ly Quang Như Lai, vị Phật trụ ở cõi Tịnh Lưu Ly phía Đông, nơi đất trong suốt như ngọc lưu ly. Thân Ngài xanh biếc như bảo ngọc, sáng ngời, đem lại sức khỏe, trí tuệ và sự an lành cho chúng sinh.',
      },
      {
        id: 'ds-2',
        stanza: 'Mười hai đại nguyện',
        commentary:
          'Khi còn tu hạnh Bồ Tát, Ngài phát mười hai đại nguyện. Có thể chia thành mấy nhóm: nguyện cho thân có ánh sáng giúp chúng sinh; nguyện giải trừ bệnh tật, nghèo khổ, thiếu thốn; nguyện hỗ trợ người bị ràng buộc, bị áp bức, người thiếu ăn thiếu mặc; nguyện đưa người lạc lối về đường chánh. Tinh thần chung: chữa lành thân, chữa lành tâm, rồi đưa đến giác ngộ.',
      },
      {
        id: 'ds-3',
        stanza: 'Nhật Quang Biến Chiếu và Nguyệt Quang Biến Chiếu Bồ Tát',
        commentary:
          'Hai vị Bồ Tát đứng bên Đức Dược Sư, như mặt trời và mặt trăng: Nhật Quang soi sáng ban ngày, Nguyệt Quang dịu mát ban đêm. Hai vị là hình ảnh của trí tuệ và từ bi luôn song hành: có sáng suốt mới biết giúp đúng, có dịu dàng mới giúp được lâu dài.',
      },
      {
        id: 'ds-4',
        stanza: 'Công đức trì danh, cúng dường, phóng sinh',
        commentary:
          'Kinh khuyến khích niệm danh hiệu Phật Dược Sư, thắp đèn, tụng kinh, giữ giới, bố thí và phóng sinh. Mục đích không chỉ cầu khỏi bệnh mà còn nuôi dưỡng thiện tâm, giúp người thực hành sống nhẹ nhàng, ít phiền não. Kinh nhắc: người đau yếu hoặc sắp mất, thân nhân làm điều lành hồi hướng cũng có lợi ích.',
      },
      {
        id: 'ds-5',
        stanza: 'Mười hai đại tướng Dược Xoa hộ trì',
        commentary:
          'Mười hai vị đại tướng cùng bảy ngàn quyến thuộc phát nguyện bảo vệ những người thọ trì danh hiệu và kinh Dược Sư. Họ nguyện hộ trì để người thực hành tránh được tai họa, gia đình yên ổn. Hình ảnh này nhắc ta rằng sự che chở lớn nhất đến từ việc sống lương thiện và biết nương tựa Tam Bảo.',
      },
    ],
    closingDedication:
      'Nguyện đem công đức này hồi hướng cho người bệnh được nhẹ khổ, người lo âu được an tâm, người nghèo thiếu được nâng đỡ, tất cả cùng sống lành mạnh và an vui.',
  },

  // ───────────────────────── KINH KIM CANG ─────────────────────────
  {
    id: 'sutra-kim-cang',
    title: 'Kinh Kim Cang (Lược Giải)',
    paliOrSanskrit: 'Vajracchedikā Prajñāpāramitā Sūtra',
    tradition: 'Đại Thừa · Bát Nhã · Lược giải',
    chantMinutes: 60,
    openingInvocation: 'Nam Mô Bổn Sư Thích Ca Mâu Ni Phật (3 lần)',
    verses: [
      {
        id: 'kc-1',
        stanza: 'Ưng vô sở trụ nhi sinh kỳ tâm.',
        commentary:
          'Câu then chốt của kinh: hãy để tâm sinh khởi mà không trụ vào đâu. Tâm không dính vào hình tướng, vào danh lợi, vào thành tích hay vào "tôi đã làm". Làm việc tốt mà không tự hào, giúp người mà không đòi hỏi, đó là tâm tự do.',
      },
      {
        id: 'kc-2',
        stanza: 'Bố thí không trụ tướng',
        commentary:
          'Tu Bồ Đề thỉnh hỏi cách an trụ tâm. Đức Phật dạy bố thí không nên chấp vào người cho, người nhận hay vật cho. Khi ba yếu tố ấy không còn bám víu, công đức rộng lớn như hư không. Đây là bài học cho mọi hành động thiện: làm xong thì buông.',
      },
      {
        id: 'kc-3',
        stanza: 'Nhất thiết hữu vi pháp, như mộng huyễn bào ảnh, như lộ diệc như điện, ưng tác như thị quán.',
        commentary:
          'Bài kệ nổi tiếng cuối kinh. Mọi hiện tượng do duyên hợp đều như giấc mộng, như ảo ảnh, như bọt nước, như bóng, như sương mai, như tia chớp. Hãy quán chiếu như vậy để bớt bám víu, đồng thời vẫn sống trọn vẹn với bổn phận. Nhìn thấy vô thường không làm ta lạnh nhạt, ngược lại giúp ta nâng niu hiện tại.',
      },
      {
        id: 'kc-4',
        stanza: 'Pháp như chiếc bè',
        commentary:
          'Kinh dùng hình ảnh chiếc bè qua sông: đã sang bờ rồi thì không cần vác bè trên vai. Ngay cả pháp cũng chỉ là phương tiện, đừng chấp. Nhờ vậy, người học Phật giữ được sự khiêm tốn và linh hoạt, không biến giáo lý thành thành kiến.',
      },
    ],
    closingDedication:
      'Nguyện đem công đức tụng đọc này, hướng về khắp tất cả, đệ tử và chúng sinh, đều trọn thành Phật đạo.',
  },

  // ───────────────────────── TAM QUY & DANH HIỆU ─────────────────────────
  {
    id: 'sutra-tam-quy-danh-hieu',
    title: 'Tam Quy Y & Danh Hiệu Niệm Phật',
    paliOrSanskrit: 'Triśaraṇa · Buddhānusmṛti',
    tradition: 'Nghi thức ngắn · Dành cho thực hành hằng ngày',
    chantMinutes: 10,
    openingInvocation: 'Nam Mô Bổn Sư Thích Ca Mâu Ni Phật (3 lần)',
    verses: [
      {
        id: 'tq-1',
        stanza:
          'Tự quy y Phật, đương nguyện chúng sinh, thể giải đại đạo, phát vô thượng tâm.',
        commentary:
          'Con nương tựa Phật, nguyện cho tất cả chúng sinh hiểu thấu con đường lớn và phát tâm giác ngộ tối thượng.',
      },
      {
        id: 'tq-2',
        stanza:
          'Tự quy y Pháp, đương nguyện chúng sinh, thâm nhập kinh tạng, trí tuệ như hải.',
        commentary:
          'Con nương tựa Pháp, nguyện cho tất cả chúng sinh thâm nhập kinh điển, trí tuệ rộng như biển cả.',
      },
      {
        id: 'tq-3',
        stanza:
          'Tự quy y Tăng, đương nguyện chúng sinh, thống lý đại chúng, nhất thiết vô ngại.',
        commentary:
          'Con nương tựa Tăng, nguyện cho tất cả chúng sinh biết hòa hợp đại chúng, mọi việc không bị chướng ngại.',
      },
      {
        id: 'tq-4',
        stanza: 'Nam Mô A Di Đà Phật.',
        commentary:
          'Danh hiệu của Đức Phật A Di Đà, được niệm trong pháp môn Tịnh Độ. Có thể niệm thầm theo hơi thở: thở vào "Nam Mô", thở ra "A Di Đà Phật".',
      },
      {
        id: 'tq-5',
        stanza: 'Nam Mô Đại Từ Đại Bi Quán Thế Âm Bồ Tát.',
        commentary:
          'Danh hiệu Bồ Tát Quán Thế Âm, biểu tượng của lòng từ bi biết lắng nghe. Người ta thường niệm khi lo âu, bệnh tật hoặc khi cần chỗ nương tựa tinh thần.',
      },
      {
        id: 'tq-6',
        stanza: 'Nam Mô Đại Nguyện Địa Tạng Vương Bồ Tát.',
        commentary:
          'Danh hiệu Bồ Tát Địa Tạng, biểu tượng của đại nguyện và lòng hiếu thảo. Thường niệm khi cầu siêu cho người thân đã khuất hoặc nhắc mình sống lành.',
      },
      {
        id: 'tq-7',
        stanza: 'Nam Mô Dược Sư Lưu Ly Quang Vương Phật.',
        commentary:
          'Danh hiệu Đức Phật Dược Sư, gắn với nguyện cầu sức khỏe thân tâm, tiêu tai và kéo dài tuổi thọ.',
      },
      {
        id: 'tq-8',
        stanza: 'Án ma ni bát mê hồng.',
        commentary:
          'Lục tự đại minh chân ngôn, gắn với Bồ Tát Quán Thế Âm. Có thể niệm chậm với chuỗi hạt, mỗi hạt một câu, để tâm lắng xuống.',
      },
    ],
    closingDedication:
      'Nguyện đem công đức này, hướng về khắp tất cả, đệ tử và chúng sinh, đều trọn thành Phật đạo.',
  },
];
