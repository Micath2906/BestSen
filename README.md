# Best Sen – Mèo Tự Lập (bản Web)

Ứng dụng học kỹ năng sống tự lập cho tân sinh viên ở TP.HCM, làm cho đề tài NCKH. Người chơi đặt tên, dọn ra ở riêng, chọn nhà nhỏ hoặc nhà lớn, chia 5.000.000đ chu cấp vào 3 quỹ (Thiết yếu, Nhu cầu cá nhân, Phòng hộ), học 26 bài minigame trong 3 chương (Đời sống 9, Sức khỏe 8, Di chuyển 9) và nuôi mèo Mochi trong căn phòng isometric.

- `index.html`: bản Web (màn hình rộng).
- `css/`, `js/main.js`, `js/loader.js`: giao diện, logic chính và bộ nạp bài học theo nhu cầu. Phông chữ nằm trong `fonts/` (giấy phép `fonts/OFL.txt`).
- `daily.js`: "Chuyện hôm nay" và "Sổ đời thật".
- Không cần cài đặt hay build: mở `index.html` bằng trình duyệt, hoặc xem trên GitHub Pages.

## Trợ lý @be-adulting
- Khi mở trong claude.ai (artifact), trợ lý dùng Claude qua tính năng `sample` của artifact.
- Trên GitHub Pages không có AI: trợ lý chạy chế độ ngoại tuyến (kiểm tra cờ đỏ cục bộ, poster soạn sẵn, tìm trong Cẩm nang).
- Muốn dùng Gemini cần một máy chủ trung gian giữ API key (ví dụ hàm serverless trên Vercel); không được đặt API key trong code chạy trên trình duyệt.

## Nội dung an toàn
Không bịa số liệu y tế, pháp lý, giao thông; không ghi liều thuốc cụ thể; Mochi không bao giờ chết; mọi lỗi dẫn tới màn "Nhìn lại"; dữ liệu người chơi ở lại trong máy. Giá nhà, tiền điện nước trong game là số liệu minh họa.

## Tài liệu thiết kế
`DESIGN.md`, `PRODUCT.md`, `design-system/best-sen/pages/web.md`.

## Bản Godot

Bản Godot 4.3 cũ được giữ nguyên ở nhánh [`godot`](https://github.com/Micath2906/BestSen/tree/godot) và không còn phát triển tiếp. Nhánh `main` từ nay là bản Web.
