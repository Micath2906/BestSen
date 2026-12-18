# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Tân sinh viên năm nhất từ các tỉnh lên học ở TP.HCM, chơi trên laptop cá nhân (ở nhà, ký túc xá) và trên điện thoại. Họ vừa sống tự lập lần đầu và cần luyện các kỹ năng đời thật trước khi gặp sự cố thật.

## Product Purpose
"Best Sen – Mèo Tự Lập" là ứng dụng học kỹ năng sống qua minigame cho đề tài NCKH. Người chơi đi qua 4 Level theo chương (chuẩn bị lên phố, thuê trọ & giấy tờ, đi lại trong Sài Gòn, đi khám bệnh), quản lý 5.000.000đ chu cấp mỗi tháng bằng 3 hũ tiền, nuôi một "boss" mèo, và tra cứu khẩn cấp qua trợ lý AI @be-adulting.

Thành công (tiêu chí đánh giá của đề tài): kiến thức trước/sau khi chơi; mức độ hứng thú; thời gian và số lần chơi (ghi trong máy); khả năng ứng dụng vào cuộc sống thực tế; chất lượng phản hồi của AI khi gặp tình huống khẩn cấp.

## Positioning
Học bằng cách làm thật trong game: kéo tờ tiền vào đúng hũ rồi tiêu đúng hũ, xếp vali đúng đồ, đọc hợp đồng thuê trọ bằng kính lúp, chứ không đọc lý thuyết. Mỗi lỗi sai dẫn tới màn "Nhìn lại" nhẹ nhàng và cẩm nang.

## Operating Context
Chơi cá nhân, từng phiên ngắn. Bản Web (index.html) và bản Điện thoại (mobile.html) dùng chung code và file lưu. Artifact claude.ai: lưu localStorage + db của artifact; AI qua capability `sample`.

## Capabilities and Constraints
- 4 Level, 21 trạm minigame, mọi chương mở tự do; huy hiệu, sao, rương, danh hiệu.
- Ví 3 hũ 50/30/20 (Sinh Tồn, Nâng Cấp, Phòng Thủ); trọ + điện nước trả từ Sinh Tồn; số tiền là số liệu game.
- Nhà Mochi: nuôi boss (no/vui/sạch/sức khỏe), phòng thay đồ, phòng trang trí đặt đồ tự do.
- Cẩm nang theo trạm, trợ lý @be-adulting có kiểm tra cờ đỏ cục bộ trước khi gọi AI.
- Quy tắc nội dung (AGENTS.md): không bịa số liệu y tế/pháp lý/giao thông, nội dung chưa kiểm chứng gắn `can_tham_dinh`; không ghi liều thuốc cụ thể; Mochi không bao giờ chết, không Game Over, thất bại dẫn tới màn "Nhìn lại"; lừa đảo luôn kèm bước xử lý sau sự cố; dữ liệu người chơi không gửi ra ngoài; không ghi lại câu hỏi gửi trợ lý.
- Giao diện tiếng Việt.

## Brand Commitments
- Tên: Best Sen – Mèo Tự Lập. Nhân vật chính là một chú mèo (người chơi là "Sen", mèo là "boss").
- Bắt buộc giữ: phong cách cozy, đáng yêu, 2D nét vẽ hoạt hình (người dùng xác nhận). Không dùng pixel art, không dùng emoji thay icon.
- Không bắt buộc giữ: hình dáng Mochi hiện tại, màu từng chương, logo hiện tại.

## Evidence on Hand
Nội dung 14 minigame gốc từ bản thảo của nhóm (PDF), nội dung cẩm nang trong data.js. Chưa có ảnh thật, lời chứng thực hay số liệu đánh giá; không được bịa.

## Product Principles
- Làm thật, không đọc lý thuyết: mỗi kỹ năng là một thao tác tay.
- Sai là để học: luôn có lối quay lại nhẹ nhàng.
- An toàn trước hết: thông tin khẩn cấp chính xác, có cờ đỏ, có bước sau sự cố.
- Riêng tư: dữ liệu ở lại trong máy người chơi.

## Accessibility & Inclusion
WCAG 2.1 AA (đang kiểm bằng axe: 0 lỗi), vùng chạm ≥44px, mọi thao tác kéo thả có cách chạm-chạm thay thế, tôn trọng giảm chuyển động.
