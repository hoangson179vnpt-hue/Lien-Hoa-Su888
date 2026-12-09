# Hồ sơ cửa hàng Google Play: Góc An Nhiên

Soạn sẵn để dán vào Google Play Console. Phần trong dấu [ ] là việc bạn cần điền hoặc kiểm tra.

## Thông tin cơ bản

- **Tên ứng dụng** (tối đa 30 ký tự): Góc An Nhiên: Phật Pháp
- **Ngôn ngữ mặc định:** Tiếng Việt (vi-VN)
- **Loại:** Ứng dụng
- **Miễn phí hay trả phí:** Miễn phí
- **Danh mục gợi ý:** Sách & Tài liệu tham khảo (hoặc Phong cách sống)
- **Email liên hệ:** hoangson179.vnpt@gmail.com
- **Chính sách quyền riêng tư (đường link):** https://goc-an-nhien.vercel.app/chinh-sach-quyen-rieng-tu.html

## Mô tả ngắn (tối đa 80 ký tự)

Thư viện bài pháp, kinh Phật, thơ thiền và tôn ảnh cho tâm an tĩnh.

## Mô tả đầy đủ (tối đa 4000 ký tự)

Góc An Nhiên là thư viện Phật pháp gọn nhẹ, giúp bạn có một góc tĩnh lặng ngay trên điện thoại.

Trong ứng dụng có:

• Bài pháp: các bài viết về thiền quán, Tứ Diệu Đế, Bát Chánh Đạo và đời sống tỉnh thức, có ô tìm kiếm để bạn tìm nhanh bài mình cần.
• Video Phật pháp: tuyển chọn video để nghe pháp và thực tập.
• Kinh Phật: đọc và tụng niệm, kèm bộ đếm hạt và đếm vòng để bạn theo dõi buổi tụng.
• Thơ thiền và tôn ảnh: thơ ngắn và bộ ảnh Phật tĩnh lặng để chiêm ngưỡng.
• Lưu mục yêu thích: lưu lại bài pháp, thơ, hình ảnh để xem lại bất cứ lúc nào.
• Tiếng chuông ngân khi vào đọc, giúp tâm lắng lại.
• Mở được khi mất mạng sau lần dùng đầu tiên.

Ứng dụng không cần đăng ký tài khoản, không quảng cáo và không thu thập thông tin cá nhân. Mục bạn lưu và số hạt tụng niệm chỉ nằm trên thiết bị của bạn.

Nam mô A Di Đà Phật.

## Ảnh cần chuẩn bị

- **Biểu tượng ứng dụng:** 512×512 PNG, dùng file `public/icon-512x512.png`.
- **Ảnh chụp màn hình điện thoại:** ít nhất 2, tối đa 8 (tỉ lệ 9:16 hoặc 16:9, mỗi cạnh từ 320 đến 3840 px). Gợi ý chụp: trang chủ, danh sách bài pháp, trang kinh với bộ đếm hạt, thơ và tôn ảnh.
- **Ảnh bìa (feature graphic):** 1024×500 PNG hoặc JPG. đã làm sẵn: `docs/anh-bia-1024x500.png`

## Điền các mục của Play Console

- **Quyền riêng tư dữ liệu (Data safety):** không thu thập, không chia sẻ dữ liệu người dùng. Dữ liệu lưu trên thiết bị. Lưu ý Google Fonts tải từ máy chủ Google, bạn nên đọc lại câu hỏi của Play Console khi khai.
- **Quảng cáo:** Không có quảng cáo.
- **Nội dung do AI tạo:** ảnh minh họa trong app được tạo bằng công cụ AI, nhạc nền video do Góc An Nhiên tự sáng tác. Khai đúng nếu Play Console hỏi, và app có ghi chú dưới ảnh.
- **Đối tượng:** Mọi lứa tuổi, không nhắm vào trẻ em.
- **Phân loại nội dung:** điền bảng câu hỏi, dự kiến mức phù hợp mọi lứa tuổi.

## Việc cần bạn làm trước khi đăng

1. [x] Email liên hệ đã điền: hoangson179.vnpt@gmail.com
2. [ ] Kiểm tra quyền sử dụng mọi bài pháp, video, ảnh và kinh trong ứng dụng. Nếu là nội dung của người khác thì cần được phép và nên ghi nguồn.
3. [ ] Đóng gói trang web thành file .aab (dùng PWABuilder hoặc Bubblewrap), kèm file `assetlinks.json` để app mở không còn thanh địa chỉ.
4. [ ] Chạy thử kín với ít nhất 12 người trong 14 ngày liên tục (bắt buộc với tài khoản cá nhân tạo sau 13/11/2023).
5. [ ] Chụp ảnh màn hình (ảnh bìa đã có sẵn).
6. Địa chỉ web chính thức: https://goc-an-nhien.vercel.app. Khi tạo gói trên PWABuilder, giữ Package ID `vn.lienhoasu.app` và khóa ký cũ để khớp `assetlinks.json`.
