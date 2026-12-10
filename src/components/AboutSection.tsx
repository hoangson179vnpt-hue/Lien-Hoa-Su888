const SOURCES: { title: string; body: string }[] = [
  {
    title: 'Bài pháp, bài thiền dẫn, truyện, thơ và lời nhắc hằng ngày',
    body: 'Do Góc An Nhiên biên soạn, kể lại hoặc sáng tác (không phải lời của một vị thầy cụ thể), lấy cảm hứng từ giáo lý và các tích truyện Phật giáo. Nội dung dùng để tham khảo và tu học, không phải bản dịch hay bản trích từ một cuốn sách cụ thể.',
  },
  {
    title: 'Kinh Phật và thơ thiền cổ',
    body: 'Thơ thiền cổ (Mãn Giác, Trần Nhân Tông, Không Lộ, Huyền Quang) là di sản văn học đã thuộc phạm vi công cộng; phần chiêm nghiệm đi kèm do Góc An Nhiên viết. Các bài kinh trong ứng dụng do Góc An Nhiên biên soạn lại bằng tiếng Việt từ những bài kinh phổ biến, để dễ đọc và tụng niệm hằng ngày. Văn bản có thể khác bản của từng thầy, từng chùa; khi tụng chính thức hoặc nghiên cứu, bạn nên đối chiếu với bản kinh của chùa hoặc bản in uy tín. Nếu bạn thấy cần sửa, xin liên hệ để chúng tôi cập nhật.',
  },
  {
    title: 'Hình minh họa Phật, Bồ Tát và cảnh chùa',
    body: 'Là hình minh họa được tạo bằng công cụ AI, không phải ảnh chụp tượng hay chùa có thật.',
  },
  {
    title: 'Ảnh và video mục Phật Tử Đi Chùa',
    body: 'Do chủ ứng dụng tự chụp và tự quay.',
  },
  {
    title: 'Nhạc nền video và tiếng chuông',
    body: 'Do Góc An Nhiên tự sáng tác và tạo ra.',
  },
];

/** Giới thiệu ứng dụng và nguồn gốc nội dung, giúp người dùng biết rõ mình đang xem gì. */
export function AboutSection() {
  return (
    <section id="gioi-thieu" aria-labelledby="gioi-thieu-heading" className="scroll-mt-20 py-16">
      <div className="mx-auto max-w-[900px] px-6">
        <div className="lotus-card rounded-2xl border border-[#E6DFD3] p-6 lg:p-10">
          <p className="text-xs font-medium tracking-wide text-[#A16207]">Về Ứng Dụng</p>
          <h2
            id="gioi-thieu-heading"
            className="editorial-balance mt-2 font-serif text-3xl font-semibold leading-tight text-[#8B5E0F] sm:text-4xl"
          >
            Giới Thiệu Và Nguồn Nội Dung
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#57534E]">
            Góc An Nhiên là thư viện Phật pháp nhỏ trên điện thoại, giúp bạn có một góc tĩnh lặng để đọc, nghe và
            chiêm nghiệm mỗi ngày. Ứng dụng không cần tài khoản, không quảng cáo và không thu thập thông tin cá nhân.
          </p>

          <dl className="mt-6 space-y-4">
            {SOURCES.map((item) => (
              <div key={item.title} className="rounded-xl border border-[#E6DFD3] bg-[#FBF9F5]/90 px-4 py-3">
                <dt className="font-medium text-[#7A1F1F]">{item.title}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-[#57534E]">{item.body}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-6 text-sm leading-relaxed text-[#57534E]">
            Nội dung mang tính tham khảo tinh thần, không thay thế lời khuyên của thầy, của chuyên gia y tế hay tâm
            lý. Nếu bạn đang gặp khó khăn về sức khỏe, hãy tìm đến bác sĩ hoặc người có chuyên môn.
          </p>

          <p className="mt-4 text-sm text-[#57534E]">
            Góp ý, báo lỗi hoặc liên hệ:{' '}
            <a
              href="mailto:hoangson179.vnpt@gmail.com"
              className="font-medium text-[#7A1F1F] underline underline-offset-2 hover:text-[#78350F]"
            >
              hoangson179.vnpt@gmail.com
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
