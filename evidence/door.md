
## Read from the game
- Nguồn: nhánh gh-pages của Micath2906/BestSen (commit 0ac0db4), chép vào prototypes/best-sen/ ngày 2026-12-15.
- game-read.sh: 11 script, 2695 dòng; mạng chỉ fonts.googleapis.com; vòng lặp setTimeout/setInterval/rAF; input pointer/click/keydown; lưu localStorage; âm thanh AudioContext.
- Ảnh nền: evidence/baseline/ (first, start, play-10s, play-30s) — không lỗi console.
- Bản nháp brief: /tmp/brief_draft.md, chờ người dùng duyệt ("Write this brief?").
- INTENT UNKNOWN: lý do chọn các con số kinh tế (giá nhà, thưởng/sao, tốc độ giảm chỉ số Mochi).
- Rà soát kinh tế (economy-designer, /balance-check): xong — 3 nghiêm trọng (cày tháng bằng chơi lại, tiền mất giá trị từ tháng 2, quỹ Phòng hộ không dùng), 3 nên sửa, 2 gợi ý.
- Review code (lead-programmer, /code-review): xong — 3 nghiêm trọng (?demo/?game ghi đè save thật; finish() nhân đôi thưởng khi bấm 2 lần; load() không bù trường thiếu ở save cũ → crash), 4 nên sửa, 3 gợi ý; XSS đạt.
- Rà soát UX (ux-designer + accessibility-specialist): NEEDS REVISION. Rà soát chơi thử (game-designer + qa-tester): 3 nghiêm trọng (bác sĩ cho mèo uống Paracetamol, va chạm tự mâu thuẫn, sao chưa đo được việc học).

## Quyết định 2026-12-15 (người dùng yêu cầu)
- Chia quỹ bằng thanh trượt thay kéo tờ tiền. Chấm theo luật: Thiết yếu đủ chi phí cố định + 5%, Phòng hộ ≥10% (và đủ trả sự cố), Cá nhân 5–30%, chia hết.
- Trạm học không thưởng tiền, chỉ tặng nội thất/trang phục theo độ hiếm (Thường/Hiếm/Quý/Huyền thoại). Tỉ lệ theo sao: 1★ 75/20/5/0, 2★ 55/30/13/2, 3★ 30/38/24/8. Chơi lại không lên sao: 35% có quà. Rương Level luôn có quà.
- Kinh tế: chi phí cố định thêm "ăn uống, đi lại của Sen" 1.000.000đ; sự cố từ tháng 2 (40%) trả từ Phòng hộ; rút Phòng hộ mất phí 10%; sang tháng cần 3 trạm khác nhau đạt ≥1★; Học bài cho XP tối đa 3 lần/tháng; mốc danh hiệu 0/150/400/700/1000.
- Sửa code: link ?demo/?game không ghi save; finish() không chạy 2 lần; load() bù trường thiếu; kéo trang trí có pointercancel; modal focus nút chính; hoạt ảnh Mochi không chạy chéo phòng; đồng bộ claude.ai hỏi trước khi ghi đè; kéo thả dùng được bằng bàn phím; theo cài đặt giảm chuyển động của máy.
- Nội dung: trạm Bác sĩ đổi bệnh nhân sang Bạn Gấu (người) + cảnh báo thuốc người không cho thú cưng; va chạm: chụp ảnh trước rồi mới dời xe; xe máy: hai lựa chọn cùng màu và có bước xử lý sau khi bị ép giá.
- Kiểm thử: 13/13 trạm đạt 3★, axe 0 lỗi mọi màn, story_test và flow không lỗi. Đăng artifact bản 1797311848-5e4d.
- 2026-12-15 (người dùng): chỉ làm bản web, bỏ mobile.html. Làm lại phần mở đầu: 8 bước còn 6 (Tên · Lên phố · Chỗ ở · Chia quỹ · Bắt đầu · Quà); gộp cốt truyện + phong bì, gộp "chuẩn bị tâm lý" + "hướng dẫn"; thẻ nhà hiện "còn lại để chia"; nút "Chia theo gợi ý"; bỏ qua được từ bước 2; thẻ "Hướng dẫn đang dở" ở Nhà; học nuôi mèo còn 3 bước (ăn, uống, vệ sinh).
- 2026-12-15 13:37 (người dùng): icon Nhiệm vụ trên thanh trên cùng thay thẻ hướng dẫn; 6 nút trạng thái tròn viền % (Ăn uống, Vệ sinh, Tắm, Ngủ, Vui chơi, Sức khỏe) mở popup tác vụ, gộp màn Nuôi Mochi vào Nhà; bấm icon ví mới hiện 3 quỹ; mua đồ/khám thú y thì người chơi chọn quỹ trả (log `chon_quy` ghi đúng/sai quỹ, dùng cho NCKH); AI @be-adulting có kiểu "tra_loi" cho câu hỏi thường + soạn lại bằng văn bản khi JSON hỏng; bỏ lưới "trạm đã qua"; 3 chương Đời sống (5 bài) · Sức khỏe (3) · Di chuyển (5), mỗi chương một scene có đường lộ trình nối các bài.
- 2026-12-16 (người dùng): thêm Bài 6 "Đầu Bếp Tập Sự" (đi chợ 50.000đ đủ 3 nhóm chất → xếp 5 bước nấu an toàn, trừ điểm an toàn nếu bật bếp trước khi sơ chế hoặc không tắt bếp cuối cùng → bảo quản 7 thực phẩm vào ngăn đông / ngăn mát / kệ bếp; thưởng lần đầu 100 XP + Bộ dụng cụ nhà bếp) và Bài 7 "Cứu Lấy Căn Phòng" (tìm 4 mối nguy trong 30 giây, đồng hồ dừng khi đọc giải thích → phân loại 10 món vào 4 nơi → xếp 5 món về góc học tập, phòng sáng dần; thưởng lần đầu 120 XP + Chậu cây xanh nhỏ + Đèn bàn học mới). Nội dung ở life-data.js, cờ can_tham_dinh. Đồ thưởng bài học không rơi ngẫu nhiên, không bán.

## 2026-12-18 · Trợ lý @be-adulting dùng Gemini qua máy chủ trung gian
- Vấn đề: trên GitHub Pages không có AI nên trợ lý chỉ trả lời được câu có trong Cẩm nang; chưa có minh họa.
- Quyết định: thêm Cloudflare Worker (server/gemini-proxy) giữ GEMINI_API_KEY; game gọi Worker qua ba-config.js. Trong claude.ai vẫn ưu tiên Claude.
- Vẽ minh họa bằng model ảnh Gemini, phong cách cố định phía máy chủ (Mochi, 2D pastel, không chữ, không người thật, không thuốc/máu). Model ảnh cần bật thanh toán; lỗi thì chỉ hiện ghi chú, không chặn câu trả lời. Poster đỏ không vẽ.
- Riêng tư: không lưu câu hỏi ở Worker và trong nhật ký; có dòng nhắc không ghi thông tin cá nhân; chỉ ghi sự kiện ve_minh_hoa (ok/lỗi).
- An toàn: key không nằm trong code trình duyệt; giới hạn origin và số lượt mỗi phút.
