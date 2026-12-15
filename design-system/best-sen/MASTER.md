# Design System: Best Sen – Mèo Tự Lập (MASTER)

Nguồn: skill UI/UX Pro Max (`search.py "educational game cozy cute playful students" --design-system`), điều chỉnh theo yêu cầu "cozy 2D đáng yêu" của người dùng. Trang nào có file trong `pages/` thì file đó ghi đè file này.

## Style
- **Claymorphism** (skill gợi ý cho ứng dụng giáo dục, game nhẹ nhàng): khối mềm như đất nặn, bo tròn 12–30px, viền dày 3px, bóng kép (sáng phía trong trên trái, tối phía trong dưới phải, bóng ngoài mềm).
- Kết hợp sổ tay cozy: nền trà sữa chấm bi, tranh minh họa đầu chương, giấy note vàng có băng dính.
- Không dark mode (skill: anti-pattern cho sản phẩm này). Không emoji làm icon: mọi icon là SVG vẽ tay.

## Màu (token CSS trong `index.html`)
| Vai trò | Hex | Ghi chú tương phản |
|---|---|---|
| `--bg` nền | `#f6e9d7` | |
| `--panel` thẻ | `#fffdf8` | |
| `--ink` chữ | `#4b3328` | 11:1 trên thẻ |
| `--muted` chữ phụ | `#6b5243` | 7.1:1 trên thẻ, 6.0:1 trên nền |
| `--primary` nút chính | `#f6c86e` | chữ `--ink` 7.4:1 |
| `--danger` cảnh báo đỏ, nút gọi | `#b5473f` | chữ trắng 5.3:1 |
| `--success` | `#3f7f58` | chữ trắng 4.8:1 |
| `--info` focus ring, thông tin | `#2f6f99` | chữ trắng 5.5:1 |
| `--warn` cần kiểm tra kỹ | `#a35f1f` | chữ trắng 5.0:1 |
| Màu chương | đào `#f2a97e`, xanh lá `#9cc9a8`, xanh trời `#8fb8de`, tím `#c9a8dd`, hồng `#f0a3a8` | chỉ đi với chữ `--ink` (≥5.6:1) |

Bảng màu indigo + cam mà skill đề xuất mặc định không dùng, vì người dùng đã chọn tông cozy ấm.

## Chữ
- Tiêu đề: **Nunito 900** (bo tròn, có tiếng Việt), cỡ 32/38, 26/32, 20/26.
- Nội dung: **Be Vietnam Pro 500**, 16/24.
- Skill gợi ý Fredoka, nhưng Fredoka không có bộ chữ tiếng Việt nên không dùng.

## Khoảng cách, bo góc, chuyển động
- Khoảng cách theo nhịp 4/8: `--space-1..7` = 4, 8, 12, 16, 24, 32, 48.
- Bo góc: `--radius-sm/md/lg/xl` = 12, 18, 24, 30.
- Chuyển động: `--dur-fast` 150ms (nhấn), `--dur-base` 200ms, `--dur-slow` 300ms (mở hộp thoại); ease-out; tôn trọng `prefers-reduced-motion`.

## Quy tắc tương tác và trợ năng (đã kiểm bằng axe-core, 0 lỗi WCAG A/AA)
- Vùng chạm tối thiểu 44×44px, kể cả chip, điểm trên bản đồ và điểm soi trên xe máy (thêm vòng chạm vô hình).
- Hộp thoại có tên (aria-labelledby), focus chuyển vào khi mở, Tab không thoát ra ngoài, Esc để đóng, trả focus về nút đã mở.
- Thông báo (toast) dùng `aria-live="polite"`, tự tắt sau 4 giây; phản ứng sai của Mochi dùng `role="alert"`.
- Ô nhập có nhãn hiển thị, không chỉ dùng placeholder.
- Mỗi màn có một h1, thứ tự tiêu đề không nhảy cấp.
- Điều hướng: thanh tab dưới đúng 5 mục; mỗi tab có đường dẫn riêng (`#lo-trinh`, `#phong`, `#cam-nang`, `#cua-hang`, `#thanh-tuu`), nút Back của trình duyệt quay về tab trước.
- Nút khóa dùng `aria-disabled`, con trỏ `not-allowed`.

## Quyết định 2026-12-11 (ghi cho NCKH)
- Mọi chương mở tự do; Level chỉ là nhãn theo chương. Trạm trong chương không khóa.
- Tiền chia 3 hũ (50/30/20): chu cấp & thưởng vào Ví "chưa chia"; chi tiêu rút đúng hũ (đồ ăn/sữa tắm: Sinh Tồn; quần áo, trang trí, đồ chơi: Nâng Cấp; thú y: Phòng Thủ). Trọ 1.800.000đ + điện nước 200.000đ trả từ Sinh Tồn khi chia tiền tháng (số liệu game, không phải giá thật).
- Bài 2 Level 1 "Chia 3 Hũ Tiền" dùng tiền thật trong Ví; khi Ví đã chia thì thành bài luyện tập.
- Nuôi boss: chỉ số no/vui/sạch/sức khỏe giảm theo số trạm học và thời gian thật; Mochi không bao giờ chết, chỉ buồn/ốm và cần chăm.
- Nhà Mochi tách 3 cảnh: Nuôi boss (bếp), Thay đồ (phòng gương), Trang trí (phòng trọ, đặt đồ tự do).
- 2 phiên bản dùng chung code và file lưu: index.html (Web, thanh điều hướng trái ≥1100px) và mobile.html (khung điện thoại, sinh từ index.html bằng tools/build_mobile.py).
