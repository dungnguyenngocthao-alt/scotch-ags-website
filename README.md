# Nam Úc Scotch AGS: website (bản rút gọn)

Bản HTML tĩnh của website mới trường Nam Úc Scotch AGS. Bản này chỉ gồm **Trang chủ** và các trang con của hai mục **Giới thiệu** và **Tuyển sinh**.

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

Các mục menu khác (Chương trình học, Thành tích học sinh, Đời sống học đường, Tin tức & Sự kiện) vẫn có trên menu, nhưng link trỏ về `#` vì các trang đó không nằm trong bản này.

## Chạy thử

Không cần build và không có dependency. Chỉ cần mở bằng một web server tĩnh bất kỳ, chạy từ thư mục gốc repo:

```bash
python3 -m http.server 8000
```

Sau đó mở http://localhost:8000. Phải dùng server, không mở thẳng file `index.html`, vì mọi đường dẫn đều tính từ gốc site (`/assets/...`).

Deploy: đẩy nguyên thư mục lên Vercel, Netlify, GitHub Pages hoặc bất kỳ hosting tĩnh nào. `vercel.json` đã bật `cleanUrls` và cache cho font/ảnh.

## Cấu trúc

```
index.html                     Trang chủ
<trang>/index.html             Mỗi trang con một thư mục
assets/fonts/woff2/            Font thương hiệu (Scotch Young Serif, SVN-Apercu Pro)
assets/images/                 Ảnh WebP / SVG / PNG, chia theo khu vực và theo trang
assets/video/                  Video Rising Lion (bản loop cho nền, bản đầy đủ cho popup)
tailwind/                      Design token cho Tailwind CSS (xem bên dưới)
vercel.json
```

Mỗi trang là **một file HTML độc lập**: CSS, JS và bộ icon SVG (Mingcute) đều nằm inline trong file. Mở một file là thấy toàn bộ code của trang đó. Các trang được sinh từ cùng một bộ builder, nên phần chung (header, mega menu, footer, form, card, carousel) có class và cấu trúc giống nhau giữa các trang.

- **Màu, font, bo góc, shadow** khai báo bằng biến CSS ở đầu khối `<style>` (`:root { --blue-500: …; --red-500: …; --sans: …; }`).
- **Breakpoint:** điện thoại ≤600px, tablet 601–1024px, desktop ≥1025px (thêm vài bước phụ ở 768px và 1280px).
- **Lưới khoảng cách:** bội số của 4px.
- **JS** viết thuần, không dùng thư viện: slider, mega menu, menu mobile, carousel, accordion, popup video/ảnh, form.
- **Ảnh:** WebP, có `srcset` cho hero và các ảnh lớn. Ảnh ngoài màn hình đầu dùng `loading="lazy"`.

## Tailwind CSS

Website hiện viết bằng CSS thuần, không dùng Tailwind. Thư mục `tailwind/` chứa **bộ design token của site chuyển sang Tailwind**, để làm trang mới hoặc chuyển dần sang Tailwind mà vẫn đúng màu, chữ và breakpoint:

| File | Dùng cho |
|---|---|
| `tailwind/theme.css` | Tailwind **v4** (`@theme`), kèm `@font-face` của font thương hiệu |
| `tailwind/input.css` | File đầu vào mẫu cho v4 |
| `tailwind/tailwind.config.js` | Tailwind **v3** |

```bash
npx @tailwindcss/cli -i tailwind/input.css -o tailwind/output.css   # v4
```

Một số class có sẵn: `bg-blue-500`, `text-red-500`, `bg-yellow-400`, `text-neutral-30`, `text-talent-gold`, `font-serif` (Scotch Young Serif), `font-sans` (SVN-Apercu Pro), `text-h1`…`text-h6`, `text-16-reg`, `text-18-bold`, `rounded-button`, `rounded-form`, `shadow-card`. Breakpoint: `sm` 601, `md` 768, `lg` 1025 (desktop), `xl` 1280, `2xl` 1440.

Bảng màu blue/red/yellow/neutral của site **thay hẳn** bảng màu mặc định cùng tên của Tailwind, nên `blue-500` luôn là xanh Scotch `#00539F`.

## Bản quyền

Nội dung, hình ảnh, video, logo và font thương hiệu thuộc Trường Nam Úc Scotch AGS và các bên cấp phép. Repo công khai để tham khảo và phục vụ phát triển website. Không được dùng lại các tài sản này cho mục đích khác khi chưa có sự đồng ý.
