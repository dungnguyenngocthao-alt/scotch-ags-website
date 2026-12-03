# Nam Úc Scotch AGS: website (bản rút gọn)

Bản HTML tĩnh của website mới trường Nam Úc Scotch AGS, CSS build bằng Tailwind CSS v4. Bản này gồm **Trang chủ** và các trang con của ba mục **Giới thiệu**, **Tuyển sinh** và **Chương trình học**.

Các thay đổi qua từng lần cập nhật ghi trong [CHANGELOG.md](CHANGELOG.md).

| Mục | Trang | Đường dẫn |
|---|---|---|
| Trang chủ | Trang chủ | `/` |
| Giới thiệu | Thư chào mừng | `/thu-chao-mung/` |
| | Ban lãnh đạo | `/ban-lanh-dao/` |
| | Triết lý giáo dục | `/triet-ly-giao-duc/` |
| | Scotch College Adelaide | `/scotch-college-adelaide/` |
| | Hội đồng SACE | `/hoi-dong-sace/` |
| Tuyển sinh | Tuyển sinh & nhập học | `/tuyen-sinh-va-nhap-hoc/` |
| | Học phí & Học bổng | `/hoc-phi-hoc-bong/` |
| | Tham quan trường | `/tham-quan-truong/` |
| | Câu hỏi thường gặp | `/cau-hoi-thuong-gap/` |
| | Lắng nghe chia sẻ | `/lang-nghe-chia-se/` |
| | Brochure | `/brochure/` |
| | Đăng ký & Liên hệ | `/dang-ky-lien-he/` |
| Chương trình học | Lộ trình học tập | `/lo-trinh-hoc-tap/` |
| | Bậc Tiểu học | `/bac-tieu-hoc/` |
| | Bậc THCS | `/bac-thcs/` |
| | Bậc THPT · AGS Talent | `/bac-thpt/` |
| | Chương trình Uni Prep | `/chuong-trinh-uni-prep/` |
| | Hoạt động ngoại khóa CCA | `/chuong-trinh-ngoai-khoa/` |

Các mục menu khác (Thành tích học sinh, Đời sống học đường, Tin tức & Sự kiện) vẫn có trên menu, nhưng link trỏ về `#` vì các trang đó không nằm trong bản này.

## Styleguide (chỉ để tham khảo)

> **Lưu ý:** `styleguide.html` và thư mục `design-system/` **chỉ để xem và hiểu design system**. Chúng **không phải một trang của website** và **không cần làm/code lên web**.

`styleguide.html` (mở tại http://localhost:8000/styleguide.html) trình bày bộ design system của site, gồm:
- logo, màu, typography, layout, icon;
- thư viện component kèm demo, thông số và trạng thái;
- quy tắc accessibility và hướng dẫn dùng.

Thư mục `design-system/` chứa tài liệu mà styleguide link tới:

| Đường dẫn | Nội dung |
|---|---|
| `design-system/tokens/*.json` | Token: màu, typography, spacing, radius, shadow, breakpoint |
| `design-system/components/*.md` | Spec từng component |
| `design-system/css/` | CSS tách theo component, để tham khảo |
| `design-system/scotch-ags-design-system.zip` | Toàn bộ bộ tài liệu, gói để tải về |

Khi code, dùng CSS thật của site trong `src/` (xem phần **Sửa CSS** bên dưới). Không lấy CSS của styleguide.

Nếu một demo trong styleguide nhúng từ trang không có trong bản rút gọn này, styleguide hiện một ô ghi chú thay cho demo. Từ khi có mục Chương trình học, mọi demo đều hiện đủ.

## Chạy thử

Repo đã có sẵn CSS build trong `assets/css/`, nên chỉ cần mở bằng một web server tĩnh bất kỳ, chạy từ thư mục gốc repo:

```bash
python3 -m http.server 8000
```

Sau đó mở http://localhost:8000. Phải dùng server, không mở thẳng file `index.html`, vì mọi đường dẫn đều tính từ gốc site (`/assets/...`).

Deploy: đẩy nguyên thư mục lên Vercel, Netlify, GitHub Pages hoặc bất kỳ hosting tĩnh nào. `vercel.json` đã bật `cleanUrls` và cache cho font/ảnh.

## Sửa CSS (Tailwind CSS v4)

CSS được build bằng **Tailwind CSS v4**. Cần Node.js 18 trở lên.

```bash
npm install
npm run dev     # tự build lại khi sửa HTML hoặc CSS
npm run build   # build một lần (minify) ra assets/css/
```

Sau khi sửa, commit cả file nguồn trong `src/` lẫn file đã build trong `assets/css/`.

| File | Vai trò |
|---|---|
| `src/theme.css` | Design token của site dưới dạng `@theme` Tailwind: màu, font, cỡ chữ, bo góc, shadow, breakpoint |
| `src/tailwind.css` | Cấu hình Tailwind dùng chung: tiền tố `tw:`, thứ tự layer, nguồn quét class |
| `src/pages/<trang>.css` | CSS của từng trang, nằm trong `@layer components` |
| `assets/css/<trang>.css` | File đã build và minify, trang HTML link tới file này |
| `scripts/build-css.mjs` | Build tất cả `src/pages/*.css` |

### Viết class Tailwind trong HTML

Mọi utility đều có **tiền tố `tw:`**:

```html
<div class="tw:flex tw:flex-col tw:gap-6 tw:lg:flex-row">
  <h2 class="tw:font-serif tw:text-h2 tw:text-blue-500">Tiêu đề</h2>
  <a class="tw:rounded-button tw:bg-red-500 tw:px-6 tw:py-3 tw:text-white tw:hover:bg-red-600">Đăng ký</a>
</div>
```

- **Tiền tố là bắt buộc.** Site đã có sẵn class trùng tên utility của Tailwind (`container`, `hidden`, `border`, `grid`, `transition`…). Không có tiền tố, Tailwind sẽ đè lên các class này và làm vỡ layout.
- **Utility `tw:` luôn thắng CSS của site**, vì CSS site nằm ở layer `components`, còn utility nằm ở layer `utilities` phía sau.
- **Không dùng Preflight** (reset mặc định của Tailwind). Mỗi trang đã có reset riêng ở đầu file CSS, bật Preflight sẽ đổi giao diện.
- **Token sẵn có:**
  - Màu: `blue-10…900`, `red-50…900`, `yellow-50…900`, `neutral-0…100`, `talent-gold`, `talent-navy`…
  - Font: `font-serif` (Scotch Young Serif), `font-sans` (SVN-Apercu Pro).
  - Cỡ chữ: `text-h1…h6`, `text-14-reg`, `text-16-reg`, `text-18-bold`, `text-bodytext`…
  - Bo góc: `rounded-input`, `rounded-button`, `rounded-form`, `rounded-feature`, `rounded-pill`.
  - Shadow: `shadow-card`, `shadow-default`, `shadow-float`.
- Bảng màu blue/red/yellow/neutral của site **thay hẳn** bảng màu cùng tên của Tailwind, nên `tw:bg-blue-500` luôn là xanh Scotch `#00539F`.
- **Breakpoint** (mobile-first), khớp media query của site:

  | Tiền tố | Áp dụng từ | Thiết bị |
  |---|---|---|
  | (không tiền tố) | 0px | điện thoại |
  | `tw:sm:` | 601px | tablet |
  | `tw:md:` | 768px | tablet |
  | `tw:lg:` | 1025px | desktop |
  | `tw:xl:` | 1280px | desktop |
  | `tw:2xl:` | 1440px | desktop |

- Trong file CSS có thể dùng `@apply tw:…`, `--theme(--color-blue-500)` hoặc biến `var(--tw-color-blue-500)`.

## Cấu trúc

```
index.html                     Trang chủ
<trang>/index.html             Mỗi trang con một thư mục
src/                           Nguồn CSS (Tailwind) — xem phần trên
assets/css/                    CSS đã build, mỗi trang một file
assets/fonts/woff2/            Font thương hiệu (Scotch Young Serif, SVN-Apercu Pro)
assets/images/                 Ảnh WebP / SVG / PNG, chia theo khu vực và theo trang
assets/video/                  Video Rising Lion (bản loop cho nền, bản đầy đủ cho popup)
scripts/build-css.mjs          Script build CSS
styleguide.html                Styleguide: chỉ để tham khảo design system, không phải trang web
design-system/                 Tài liệu design system (token, spec, CSS component): chỉ để tham khảo
package.json, vercel.json
```

- **CSS hiện có của site** nằm nguyên trong `src/pages/<trang>.css`, đúng thứ tự gốc, để giao diện giữ y hệt. Riêng Trang chủ, Triết lý giáo dục, Scotch College Adelaide và Hội đồng SACE có thêm một khối `<style>` nhỏ ở cuối `<body>`, giữ nguyên vị trí (bọc trong `@layer components`), vì script phía trước nó đo cỡ chữ trước khi khối này áp dụng. Các trang dùng chung bộ class cho header, mega menu, footer, form, card, carousel. Biến màu/font gốc khai báo ở `:root` đầu mỗi file (`--blue-500`, `--red-500`, `--sans`…).
- **JS** viết thuần, nằm inline cuối mỗi trang: slider, mega menu, menu mobile, carousel, accordion, popup video/ảnh, form. Không dùng thư viện.
- **Icon:** bộ SVG Mingcute, inline đầu mỗi trang.
- **Lưới khoảng cách:** bội số của 4px.
- **Ảnh:** WebP, có `srcset` cho hero và các ảnh lớn. Ảnh ngoài màn hình đầu dùng `loading="lazy"`.

## Bản quyền

Nội dung, hình ảnh, video, logo và font thương hiệu thuộc Trường Nam Úc Scotch AGS và các bên cấp phép. Repo công khai để tham khảo và phục vụ phát triển website. Không được dùng lại các tài sản này cho mục đích khác khi chưa có sự đồng ý.
