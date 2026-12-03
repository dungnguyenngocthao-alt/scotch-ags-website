# Lịch sử thay đổi

Ghi lại những gì thay đổi qua mỗi lần cập nhật repo, để dev biết cần cập nhật gì khi đã lấy code bản trước. Mới nhất ở trên cùng.

## 2026-12-03 (4): gom shadow và màu về token

Giao diện gần như không đổi: các token mới giữ đúng giá trị cũ.

- **Token shadow mới** trong `src/theme.css`, có ghi trong `styleguide.html` (bảng Viền & bóng) và `design-system/tokens/shadows.json`:
  - `--shadow-raised`: thẻ chính sách / thẻ chọn ở các trang Bậc học
  - `--shadow-dialog`: popup hồ sơ (Ban lãnh đạo, Wall of Fame, Bậc học)
  - `--shadow-media`: khung video highlight trên nền tối
  - `--shadow-go`: nút ↗ đỏ của card khi hover
- **Shadow viết tay trùng token có sẵn** chuyển sang `--shadow-card` / `--shadow-float`. `0 8px 24px` và `0 6px 24px rgba(0,35,67,.08)` chuyển sang `--shadow-default` (khác sắc xanh rất nhẹ).
- **Màu:** bỏ các giá trị fallback ngoài bảng màu trong `var(--neutral-40,#6b7280)`, `var(--neutral-95,#eef0f3)`, `var(--blue-10,#f2f6fb)`, `var(--neutral-90,#e5e5e5)`. Các fallback này vốn không được dùng vì token luôn có.
- **Chấm carousel môn học** (Bậc học): `#c9d6e6` đổi sang `--blue-100`, giống chấm của mọi carousel khác (đậm hơn một chút).
- **CSS:** chạy lại `npm run build` (CSS build trong `assets/css/`).

## 2026-12-03 (3): hero trang chủ có scroll trigger

Chỉ đổi JS inline cuối trang (đoạn script dùng chung), không đổi CSS hay HTML.

- **Trang chủ, khi vào trang:** banner (`.hero-frame`) nổi lên từ trạng thái hơi thu nhỏ (`rv rv--zoom`). Sau đó `.grade-bar__intro` và 3 thẻ `.grade-card` lần lượt nổi lên (`rv`), mỗi khối trễ hơn khối trước 70ms. Khi animation của banner chạy xong, JS gỡ các class `rv` khỏi banner để phần scroll scrub điều khiển `scale`.
- **Trang chủ, khi cuộn:**
  - Desktop (>1024): banner thu về bề rộng cột như trước.
  - Tablet và mobile (≤1024): banner thu về 94% (trước đây không có hiệu ứng).
  - Ở mọi khổ, ảnh trong banner zoom 1 → 1.06 theo nửa màn hình cuộn đầu tiên.
  - Bỏ qua khi người dùng bật `prefers-reduced-motion`.
- **18 trang còn lại:** chỉ đổi chữ trong đoạn script dùng chung, cách hoạt động không đổi.

## 2026-12-03 (2): sửa theo audit consistent-ui (19 trang)

- Padding, margin và gap lệch lưới 4px được làm tròn về bội số 4 gần nhất; `999px` đổi sang `var(--r-pill)`.
- Nhãn menu "Tuyển sinh & Nhập học"; footer "Học phí & Học bổng".
- Thêm thẻ Open Graph / Twitter trên mọi trang. `og:url` dùng `https://scotch-ags.vercel.app`, đổi khi có domain thật.
- Mobile: khoảng dưới phần giới thiệu trang Tuyển sinh giảm từ 40 xuống 24px.

## 2026-12-03: thêm mục Chương trình học

### Trang mới (6 trang)

| Trang | Đường dẫn | HTML | CSS nguồn | CSS build |
|---|---|---|---|---|
| Lộ trình học tập | `/lo-trinh-hoc-tap/` | `lo-trinh-hoc-tap/index.html` | `src/pages/lo-trinh-hoc-tap.css` | `assets/css/lo-trinh-hoc-tap.css` |
| Bậc Tiểu học | `/bac-tieu-hoc/` | `bac-tieu-hoc/index.html` | `src/pages/bac-tieu-hoc.css` | `assets/css/bac-tieu-hoc.css` |
| Bậc THCS | `/bac-thcs/` | `bac-thcs/index.html` | `src/pages/bac-thcs.css` | `assets/css/bac-thcs.css` |
| Bậc THPT · AGS Talent | `/bac-thpt/` | `bac-thpt/index.html` | `src/pages/bac-thpt.css` | `assets/css/bac-thpt.css` |
| Chương trình Uni Prep | `/chuong-trinh-uni-prep/` | `chuong-trinh-uni-prep/index.html` | `src/pages/chuong-trinh-uni-prep.css` | `assets/css/chuong-trinh-uni-prep.css` |
| Hoạt động ngoại khóa CCA | `/chuong-trinh-ngoai-khoa/` | `chuong-trinh-ngoai-khoa/index.html` | `src/pages/chuong-trinh-ngoai-khoa.css` | `assets/css/chuong-trinh-ngoai-khoa.css` |

Các trang mới làm theo đúng cấu trúc của 13 trang cũ:
- CSS của trang nằm trong `@layer components` của file nguồn, build bằng `npm run build`;
- JS thuần, inline cuối trang;
- icon Mingcute inline;
- không có khối `<style>` riêng cuối `<body>`.

Header, mega menu, footer, form và carousel dùng chung bộ class với các trang cũ.

Nội dung các trang mới giống bản đang chạy trên website (scotch-ags.vercel.app). Đã so computed style của từng phần tử ở 1440px giữa bản repo và bản website: giống nhau. Chỉ khác ở những chỗ không ảnh hưởng giao diện:
- minifier viết lại cách ghi gradient;
- làm tròn dưới 1px;
- trạng thái animation đang chạy giữa chừng (dot carousel, chồng thẻ Uni Prep, pin bản đồ).

### Ảnh và tài nguyên mới

- `assets/images/pages/lo-trinh-hoc-tap/`, `bac-tieu-hoc/`, `bac-thcs/`, `bac-thpt/`, `uni-prep/` (gồm logo các trường đại học trong `uni-prep/logos/`), `cca/`.
- `assets/images/levels/level-02-thcs.webp`, `assets/images/pages/tuyen-sinh/hero-hoc-sinh-thcs.webp`.
- Tối ưu ảnh giống các trang cũ: chỉ thêm ảnh trang dùng tới. WebP/PNG từ 60 KB trở lên được nén lại, và chỉ thay khi file mới nhỏ hơn ít nhất 12%. Kích thước ảnh giữ nguyên để không mờ trên màn hình 2K và trong popup ảnh.
- Lưu ý: `assets/images/pages/uni-prep/logos/unsw-1.svg` nặng khoảng 490 KB, dù chỉ hiện ở 146 × 54 px. Nên tối ưu lại file này, ví dụ bằng SVGO hoặc xin bản logo nhẹ hơn.

### Thay đổi ở các trang cũ

- **Menu (mọi trang):** 6 link của mục Chương trình học trong mega menu desktop và menu mobile trước đây là `#`, nay trỏ tới trang thật. Các mục Thành tích học sinh, Đời sống học đường, Tin tức & Sự kiện vẫn là `#`.
- **Trang chủ:**
  - nút "Xem chi tiết" ở khối Lộ trình đào tạo trỏ tới `/lo-trinh-hoc-tap/`;
  - các card cấp học (Bậc Tiểu học, Bậc THCS, AGS Talent) trỏ tới `/bac-tieu-hoc/`, `/bac-thcs/`, `/bac-thpt/`.
- **Triết lý giáo dục:** hai nút "Khám phá chương trình học" và "Khám phá lộ trình học tập" trỏ tới `/lo-trinh-hoc-tap/`.
- **Thư chào mừng, Ban lãnh đạo, Hội đồng SACE:** card "Lộ trình học" trong khối Bước tiếp theo trỏ tới `/lo-trinh-hoc-tap/`.
- **Câu hỏi thường gặp:** link "lộ trình học tập tại Nam Úc Scotch AGS" trong câu trả lời trỏ tới `/lo-trinh-hoc-tap/`.
- Ngoài link, HTML và CSS của 13 trang cũ **không đổi**.

### Styleguide (chỉ để tham khảo)

- Thêm token `--gradient-2` (Hero xanh, dùng cho banner trang con nền gradient xanh) và mục Gradient-2 trong phần màu.
- Thêm nút mở Design System trên Figma.
- Cập nhật mô tả spec của Hero trang con và Carousel.
- Các demo nhúng từ trang Bậc Tiểu học, THPT, CCA, Lộ trình học tập nay hiện đủ, không còn ô ghi chú "trang không nằm trong bản rút gọn".

## 2026-12-02: bản đầu tiên

- 13 trang: Trang chủ, 5 trang Giới thiệu, 7 trang Tuyển sinh.
- CSS chuyển sang dự án Tailwind CSS v4: tiền tố `tw:`, không dùng Preflight.
- Thêm `styleguide.html` và `design-system/` để tham khảo.
