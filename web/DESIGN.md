---
name: Best Sen – Mèo Tự Lập
description: Thế giới 2.5D cozy — phòng trọ isometric, khối mềm có độ dày, ánh hoàng hôn ấm, Mochi là nhân vật chính.
colors:
  sky-peach: "#ffe3cf"
  sky-cream: "#ffeee4"
  sky-lilac: "#efe3ff"
  panel: "#fffaf5"
  panel-deep: "#fff2e8"
  ink: "#4a2f24"
  muted: "#6e5244"
  line: "#5a3a2e"
  edge: "#ecd0b6"
  edge-deep: "#d9b393"
  sunflower: "#ffc94d"
  sunflower-deep: "#e0951f"
  peach: "#ffb48f"
  mint: "#9fe0c0"
  sky: "#8fcaf5"
  lilac: "#c7b4f5"
  rose: "#ff9fb2"
  danger: "#c23f2c"
  success: "#2f7a4a"
  info: "#1f6fa3"
typography:
  display:
    fontFamily: "Baloo 2, Be Vietnam Pro, sans-serif"
    fontSize: "clamp(30px, 3.2vw, 42px)"
    fontWeight: 800
    lineHeight: 1.05
  logo:
    fontFamily: "Baloo 2, Be Vietnam Pro, sans-serif"
    fontSize: "clamp(52px, 7vw, 92px)"
    fontWeight: 800
    lineHeight: 0.92
  label:
    fontFamily: "Baloo 2, Be Vietnam Pro, sans-serif"
    fontSize: "17px"
    fontWeight: 800
    lineHeight: 1.2
  body:
    fontFamily: "Be Vietnam Pro, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 500
    lineHeight: 1.5
rounded:
  control: "18px"
  card: "24px"
  sheet: "28px"
  story: "32px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.sunflower}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "10px 20px"
    height: "48px"
  button-secondary:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "10px 20px"
    height: "48px"
  card-slab:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "16px"
  story-card:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.story}"
    padding: "26px 34px"
---

# Design System: Best Sen – Mèo Tự Lập

## Overview
Phong cách game trang trí nhà isometric trên điện thoại (theo ảnh mẫu người dùng gửi 2026-12-12): phòng trọ isometric nhiều chi tiết với giấy dán sọc, ván ốp chân tường, cửa sổ và cửa vòm, kệ đĩa, sàn gỗ ghép, cây xanh trong và ngoài phòng, sao lấp lánh. Nét nâu `#5b3a32`, mảng màu phẳng ấm (kem, san hô, vàng mù tạt, xanh xô thơm, xanh ngọc, hồng). Giao diện là panel kem viền nâu có cạnh dày; tiêu đề trang nằm trên dải san hô với chữ trắng viền nâu. Hình nhân vật và đồ vật phẳng kiểu hoạt hình (không còn hiệu ứng phồng). Chi tiết token: `design-system/best-sen/pages/web.md`.

## Colors
### Primary
- **sunflower / sunflower-deep** là màu hành động chính (Chơi mới, Chơi tiếp, bước hướng dẫn đang sáng) và tab đang mở; màu đậm là cạnh dày của nút.
### Neutral
- **sky-peach → sky-cream → sky-lilac** là nền trời; **panel / panel-deep** là khối mềm; **edge / edge-deep** là độ dày của khối và nút.
### Named Rules
- **Quy tắc độ dày:** mọi khối và nút có cạnh dưới (edge), nhấn xuống thì cạnh mỏng lại; không dùng quầng sáng màu không có độ lệch.
- **Quy tắc ánh sáng:** nắng chiếu từ trên-trái; phòng iso dùng mặt sáng/tối cố định, hình phẳng dùng `#puff` cùng hướng sáng.
- **Màu chỉ số Mochi:** no cam, nước xanh trời, vệ sinh nâu cát, năng lượng vàng, vui hồng, sạch xanh nhạt, sức khỏe xanh lá; dưới 30 chuyển đỏ.

## Typography
### Hierarchy
- **logo:** Baloo 2 800 có chữ nổi 3D (nhiều lớp text-shadow cùng tông) chỉ dùng ở màn mở đầu.
- **display / label:** Baloo 2 cho tiêu đề, nút, chip, tab.
- **body:** Be Vietnam Pro cho đoạn văn, cốt truyện (chữ chạy từng ký tự khi bật chuyển động).

## Layout
- **Màn mở đầu:** logo và menu (Chơi mới, Tiếp tục, Hỏi AI) bên trái, phòng iso bên phải; góc trái trên có 2 nút cài đặt (Âm thanh, Chuyển động).
- **Cốt truyện:** một thẻ lớn giữa màn, có chấm tiến độ 8 bước: đặt tên → ngày tháng và quyết định dọn ra ở riêng → chu cấp → chọn nhà nhỏ/lớn → chia 3 quỹ → chuẩn bị tâm lý → hướng dẫn kỹ năng (chơi trạm đầu) → quà gia đình → Cửa hàng → học nuôi mèo.
- **Nhà của Mochi:** phòng iso bên trái, cột phải là trạm tiếp theo, ví 3 quỹ, Mochi hôm nay. Màn hẹp xếp thành một cột.
- **Thanh tab:** dock nổi; ≥1100px là cột dọc bên trái.

## Elevation & Depth
- `--slab`: viền sáng phía trong, cạnh dày 7px màu edge, bóng mềm phía dưới.
- Khung cảnh Level phẳng được nghiêng nhẹ (`perspective rotateX`) và có đế dày để thành bàn diorama.

## Shapes
- Bo góc tăng theo cỡ: nút 18px, thẻ 24px, hộp thoại 28px, thẻ cốt truyện 32px.

## Components
- **Nút:** gradient sáng xuống, cạnh dày, nhấn lún 4px; nút hướng dẫn đang chờ có nhịp `pulse`.
- **Phòng iso (iso.js):** `ISO.room(kind, placed, pos, state)`, đồ trang trí đặt theo ô sàn (kéo để đổi chỗ, kiểm tra va chạm), tranh và đèn dây treo tường.
- **Mochi trong phòng:** nút HTML đứng trên điểm neo (bát ăn, bát nước, khay cát, giường, bàn học, cửa), đi giữa các điểm bằng transition.
- **Phòng thay đồ:** bục xoay 3D, giá treo đồ và gương đứng.
- **Hộp quà, phong bì chu cấp:** khối CSS có độ dày, mở bằng animation.

## Do's and Don'ts
- Do: vẽ đồ nội thất mới bằng `box()` của iso.js, đặt trong lưới ô sàn.
- Do: tôn trọng cài đặt Chuyển động (class `still`) và Âm thanh.
- Do: giữ vùng chạm ≥44px và cách chạm-chạm thay cho kéo thả.
- Don't: dùng emoji làm icon.
- Don't: đặt z-index của phần tử trong phòng ra ngoài phòng; mỗi `.scene.iso` có `isolation:isolate`.
