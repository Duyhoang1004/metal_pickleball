# Metal Pickleball

Website của **Metal Pickleball**, câu lạc bộ pickleball với 3 sân có mái che tại Nam Ban, Lâm Hà, Lâm Đồng (khai trương 2026).

Dự án gồm hai phần:

| Phần | Trạng thái | Mô tả |
|---|---|---|
| **Landing page** | Đang làm (phiên bản đầu đã có) | Trang giới thiệu thương hiệu, sân, tiện ích, hình ảnh và thông tin liên hệ. Song ngữ Việt / Anh, chạy trên desktop và điện thoại. |
| **Trang quản lý dịch vụ của sân** | Dự kiến làm trong thời gian tới | Trang nội bộ cho chủ sân quản lý các dịch vụ của sân. Phạm vi chức năng sẽ được chốt sau. |

> Landing page **không** có đặt sân online, lịch sân trống hay thanh toán. Khách đặt sân trực tiếp qua điện thoại, Zalo hoặc Fanpage.

---

## 1. Landing page

### Nội dung

1. **Header**: logo, menu neo tới các phần, nút chuyển ngôn ngữ `VI / EN`, nút "Liên hệ đặt sân". Trên điện thoại là menu toàn màn hình.
2. **Hero**: "Pickleball dưới mái thép", ảnh sân có người chơi, dải thông số (3 sân · mái che · khai trương 2026 · đậu xe miễn phí).
3. **Giới thiệu**: câu chuyện mái thép (cũng là hình trong logo), khối "Lần đầu cầm vợt?".
4. **Sân**: sơ đồ vạch kẻ sân pickleball trên nền tím thương hiệu, ảnh sân.
5. **Tiện ích**: 8 tiện ích thật, video khu vệ sinh và phòng tắm (chỉ tải khi bấm phát).
6. **Hình ảnh**: lưới ảnh trên máy tính, dải ảnh vuốt ngang trên điện thoại, xem ảnh lớn bằng lightbox (phím ← → và Esc).
7. **Hướng dẫn đặt sân** và **Câu hỏi thường gặp**.
8. **Liên hệ**: số điện thoại, địa chỉ, Zalo, email, bản đồ Google Maps nhúng, các nút Gọi ngay, Nhắn Zalo, Fanpage, Chỉ đường.
9. **Footer** và **thanh liên hệ nhanh** cố định ở đáy màn hình điện thoại (Gọi · Zalo · Chỉ đường).

### Đường dẫn

| URL | Nội dung |
|---|---|
| `/` | Tiếng Việt (mặc định) |
| `/en` | Tiếng Anh |
| `/vi` | Chuyển hướng 308 về `/` |

### Thiết kế

- Hướng thiết kế "Sân tím dưới mái thép": nền trắng, đường kẻ đen mảnh như khung thép, góc vuông, một màu nhấn tím `#4C498C` lấy từ logo.
- Tương tác:
  - **Nút "lún xuống"**: nút có bóng đổ cứng màu đen; rê chuột thì nút trượt theo bóng như bị ấn, bấm thì lún hẳn. Các ô nút nằm sát nhau (menu, nút liên hệ, thanh liên hệ mobile) lún vào trong. Trên điện thoại chỉ lún khi chạm. Code: lớp `.btn`, `.press`, `.press-cell` trong `globals.css`.
  - **Menu tự đánh dấu** mục ứng với phần đang xem và **thanh tiến độ cuộn** màu tím dưới header (CSS scroll-driven, không cần JavaScript).
  - **Chuyển cảnh khi cuộn qua từng section** (component `RevealOnScroll`, CSS trong `globals.css`), mỗi loại nội dung một kiểu:
    - `data-reveal="mask"`: tiêu đề trồi lên từ dưới một đường cắt.
    - `data-reveal="shutter"`: ảnh mở như cửa cuốn từ trên xuống; thêm `data-zoom` để ảnh thu từ 1.08 về 1.
    - `data-reveal="court"`: vạch kẻ sân tự vẽ lần lượt rồi chữ METAL hiện ra.
    - `data-reveal` (mặc định): trôi lên và rõ dần.
    - `data-reveal-group`: các con hiện lệch nhịp 90ms; `="shutter"` cho lưới ảnh, `="inner"` cho lưới có đường kẻ đen (chỉ chữ trong ô hiện ra, nền đứng yên).
    - Chỉ áp cho phần nằm dưới màn hình lúc tải trang và chạy một lần. Kiểu dùng `clip-path` được theo dõi qua phần tử cha, vì Chrome coi phần tử bị che kín là không giao với màn hình.
  - **Màn mở đầu của hero** (chỉ CSS): tiêu đề trồi lên, ảnh mở cửa cuốn, chữ, nút và dải thông số hiện lệch nhịp.
  - Mọi chuyển động tắt khi người dùng bật "giảm chuyển động" (`prefers-reduced-motion`).
- Font: **Saira** (tiêu đề), **Be Vietnam Pro** (nội dung), **JetBrains Mono** (nhãn nhỏ). Cả ba đều có bộ ký tự tiếng Việt và được tự host qua `next/font`.
- Tài liệu nghiên cứu, wireframe và quyết định thiết kế nằm ngoài repo, trong thư mục `design-research/` của dự án.

---

## 2. Trang quản lý dịch vụ (dự kiến)

Phần này **chưa được làm**. Định hướng ban đầu:

- Là khu vực nội bộ, tách khỏi landing page, có đăng nhập cho chủ sân / nhân viên.
- Dự kiến đặt tại đường dẫn riêng (ví dụ `/admin`) với layout riêng, không ảnh hưởng tới landing page.
- Danh sách chức năng cụ thể (dịch vụ nào cần quản lý, ai được dùng, có cần cơ sở dữ liệu nào) sẽ được thống nhất với chủ sân trước khi bắt đầu.

---

## 3. Công nghệ

| Thành phần | Lựa chọn |
|---|---|
| Framework | [Next.js 16](https://nextjs.org) (App Router), React 19, TypeScript |
| Giao diện | Tailwind CSS v4 (loader `@tailwindcss/turbopack`) |
| Ảnh | `next/image` (tự tối ưu kích thước, ảnh mờ trong lúc tải) |
| Đa ngôn ngữ | Route `app/[lang]` + từ điển JSON, trang tĩnh cho `vi` và `en` |
| Triển khai | Dự kiến [Vercel](https://vercel.com) |

## 4. Cấu trúc thư mục

```text
src/
├─ app/
│  ├─ [lang]/
│  │  ├─ layout.tsx        # Layout gốc: font, metadata, hreflang
│  │  ├─ page.tsx          # Ghép các section của landing page, JSON-LD
│  │  └─ dictionaries.ts   # Tải từ điển theo ngôn ngữ
│  ├─ globals.css          # Màu, font, các lớp dùng chung (.display, .label, .btn)
│  └─ icon.png             # Favicon (hình mái nhà trong logo)
├─ components/landing/     # Từng section của landing page
├─ dictionaries/
│  ├─ vi.json              # Toàn bộ chữ tiếng Việt
│  └─ en.json              # Toàn bộ chữ tiếng Anh
├─ lib/site.ts             # Thông tin liên hệ thật: SĐT, Zalo, email, địa chỉ, toạ độ, giờ mở cửa
└─ assets/images/          # Ảnh đã tối ưu cho web, logo nền trong suốt
public/videos/             # Video tiện ích
```

## 5. Chạy dự án

Yêu cầu: Node.js 20 trở lên (đã thử với Node 24).

```bash
npm install
npm run dev      # chạy thử tại http://localhost:3000
npm run build    # build bản production
npm run start    # chạy bản production đã build
npm run lint     # kiểm tra code
```

### Biến môi trường

| Biến | Bắt buộc | Ý nghĩa |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Nên có khi deploy | Địa chỉ website, ví dụ `https://metalpickleball.vn`. Dùng cho thẻ canonical, hreflang, ảnh chia sẻ mạng xã hội. Mặc định `http://localhost:3000`. |

## 6. Sửa nội dung

- **Chữ trên trang**: sửa trong `src/dictionaries/vi.json` và `src/dictionaries/en.json`. Hai file phải có cùng cấu trúc.
- **Thông tin liên hệ** (SĐT, Zalo, email, địa chỉ, link Google Maps, giờ mở cửa): sửa trong `src/lib/site.ts`.
- **Giờ mở cửa**: hiện là `null` nên trang hiển thị "Đang cập nhật". Điền chuỗi giờ vào `openingHours` trong `src/lib/site.ts`, đồng thời sửa câu trả lời FAQ về giờ mở cửa trong hai file từ điển.
- **Ảnh**: thay file trong `src/assets/images/` (giữ nguyên tên file) rồi build lại.

## 7. Triển khai lên Vercel

1. Đưa code lên GitHub.
2. Trên Vercel, chọn **Add New → Project**, chọn repo này. Vercel tự nhận Next.js, không cần cấu hình build.
3. Thêm biến môi trường `NEXT_PUBLIC_SITE_URL` khi đã có tên miền.
4. Gắn tên miền riêng trong phần **Domains** của project (làm sau).

## 8. Việc còn lại

- [ ] Điền giờ mở cửa (cả trên Google Maps của sân).
- [ ] Thay logo bằng file vector (SVG) chính thức; favicon hiện tại có nét mảnh khi thu nhỏ.
- [ ] Cắt ngắn và nén video tiện ích (hiện 8.2 MB, 480p).
- [ ] Nhờ người đọc lại bản tiếng Anh.
- [ ] Gắn tên miền và đặt `NEXT_PUBLIC_SITE_URL`.
- [ ] Bắt đầu trang quản lý dịch vụ của sân.
