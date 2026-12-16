# Best Sen – Mèo Tự Lập: Nhật ký cập nhật

Tổng hợp các phần đã thêm vào bản Web và các lỗi đã sửa. Thông tin chung về dự án xem ở `README.md`.

## Chơi thử

- Bản trên mạng: https://micath2906.github.io/BestSen/
- Trên máy: mở `index.html` bằng Chrome hoặc Edge, không cần cài đặt.
- Vào thẳng một bài: thêm `?game=<mã bài>` vào cuối link. Link này chỉ để xem thử, không ghi đè file lưu thật.

| Bài | Mã |
|---|---|
| Bài 5 · Biểu Đồ 24 Giờ | `?game=gio_24` |
| Bài 6 · Đầu Bếp Tập Sự | `?game=nau_an` |
| Bài 7 · Cứu Lấy Căn Phòng | `?game=don_phong` |
| Màn Nhà (bỏ qua phần mở đầu) | `?demo=1` |

## Các phần đã thêm

### Đã có trên nhánh `main` (theo lịch sử commit)
- **Bản Web** thay cho bản Godot. Bản Godot vẫn giữ ở nhánh `godot`.
- **3 chương học:** Đời sống (7 bài), Sức khỏe (3 bài), Di chuyển (5 bài). Mỗi chương có một cảnh nền và đường lộ trình nối các bài.
- **Trạm "Tối Ưu Hành Trình"** (chương Di chuyển): xếp lịch đi nhiều điểm đến trong một ngày. Code ở `smart-data.js` và `smart-games.js`.
- **Bài 6 "Đầu Bếp Tập Sự"** (chương Đời sống), gồm 3 giai đoạn:
  - Đi chợ với 50.000đ sao cho đủ đạm, tinh bột và rau xanh.
  - Xếp 5 bước nấu ăn an toàn. Bật bếp trước khi sơ chế, hoặc không tắt bếp ở bước cuối, sẽ bị trừ điểm an toàn.
  - Cất 7 thực phẩm vào ngăn đông, ngăn mát hoặc kệ bếp.
  - Thưởng lần đầu: 100 XP và Bộ dụng cụ nhà bếp.
- **Bài 7 "Cứu Lấy Căn Phòng"** (chương Đời sống), gồm 3 giai đoạn:
  - Tìm 4 mối nguy trong 30 giây.
  - Phân loại 10 món vào 4 nơi.
  - Xếp 5 món về góc học tập.
  - Thưởng lần đầu: 120 XP, Chậu cây xanh nhỏ và Đèn bàn học mới.
- Nội dung Bài 6 và Bài 7 nằm ở `life-data.js` và mang cờ `can_tham_dinh`. Giá tiền là số liệu mô phỏng, cần chuyên gia duyệt trước khi khảo sát.
- **`.nojekyll`:** để GitHub Pages phục vụ thẳng các file tĩnh.

### Thêm trong đợt này
- **Bài 5, nút − / + cho từng hoạt động.** Ngoài cách tô trên vòng tròn, người chơi có thể bớt hoặc thêm từng giờ cho Ngủ, Làm thêm, Tự học, Ăn uống, Vận động và Di chuyển.
  - Nút + lấp giờ trống sát khối cùng loại để khối liền mạch.
  - Riêng Ngủ thì ưu tiên ban đêm (22h–6h).
  - Nút − bỏ giờ ở cuối khối.
  - Hết giờ trống thì game nhắc bớt giờ ở hoạt động khác.
- **Bài 6, bỏ đồ ra khỏi giỏ ngay trên kệ.** Món đã vào giỏ đổi nút thành "− Bỏ ra khỏi giỏ". Nút ✕ trong giỏ vẫn dùng được như cũ.

## Các lỗi đã sửa

| # | Bài | Lỗi | Cách sửa | File |
|---|---|---|---|---|
| 1 | Bài 5 | Bấm "Chạy thử một ngày" khi chưa tô kín vẫn tính là một lần thử, nên bị trừ 5% mà không báo | Chưa tô kín chỉ nhắc nhở, không tính lượt, không trừ điểm | `games.js` |
| 2 | Bài 5 | Chỉ chỉnh được bằng cách tô lại, không tăng hoặc giảm từng giờ được | Thêm nút − / + cho từng hoạt động (xem ở trên) | `games.js` |
| 3 | Bài 5 | Tô hoặc tẩy đè được lên giờ học cố định (7h–11h, 13h–15h). Có cả nút "Học trên lớp" để tô thêm giờ học ở chỗ khác | Khóa giờ học: chạm vào thì được nhắc, rê qua thì bỏ qua. Bỏ nút "Học trên lớp" khỏi bảng chọn khối. Bảng số giờ ghi "(cố định)" | `games.js` |
| 4 | Bài 6 | Phần "Nhìn lại" ở bước nấu ghi "Xếp lại" cho cả 5 bước khi lần đầu xếp sai, kể cả bước đã đúng | Ghi nhận từng bước đúng hay sai ở lần xếp đầu tiên; chỉ bước sai mới ghi "Xếp sai lần đầu" | `life-games.js` |
| 5 | Bài 6, 7 | Thông báo của giai đoạn trước (ví dụ "Giỏ đủ chất, còn dư 20.000đ!") còn nằm trên màn giai đoạn sau | Xóa thông báo cũ khi sang giai đoạn mới. Ở chợ, chờ 1,5 giây để người chơi kịp đọc rồi mới chuyển | `life-games.js` |
| 6 | Bài 6 | Đồ đã bỏ vào giỏ thì nút trên kệ bị khóa ("Đã trong giỏ"), khó bỏ ra lại | Nút trên kệ bấm được hai chiều: bỏ vào và bỏ ra | `life-games.js` |

Lỗi 1 có từ lần đầu thêm bản Web. Các lỗi 4, 5 và 6 nằm trong code thêm Bài 6 và Bài 7. Lỗi 2 và 3 được phát hiện khi chơi thử.

## Đã kiểm tra
Đã chơi thử tự động trên Chrome, ở màn hình laptop (1366px) và điện thoại (390px). Không có lỗi console.
- **Bài 5:** chơi bằng cách tô và chơi chỉ bằng nút − / + đều đạt 100%. Bấm "Chạy thử" khi chưa tô kín không bị trừ điểm. Chạm, rê và tẩy đều không đè được giờ học.
- **Bài 6:** cố ý sai ở mỗi giai đoạn để xem màn báo lỗi. Thêm và bỏ đồ trong giỏ bằng cả nút trên kệ lẫn nút ✕. Phần "Nhìn lại" chỉ đánh dấu đúng những bước xếp sai.
- **Bài 7:** mới kiểm tra mở bài và vào được giai đoạn 1, chưa chơi hết.
