# Context: Landing page Metal Pickleball

> **Dành cho agent mới hoặc context mới: đọc file này trước khi sửa landing page.**
> Phản ánh code tại commit `7a60e5a` (nhánh `main`), viết ngày 2026-12-14.
> Nếu file này khác với code thì code đúng. Sửa giao diện hoặc nội dung xong thì cập nhật lại file này.

## 1. Nắm nhanh

- **Là gì**: landing page một trang cho câu lạc bộ pickleball **Metal Pickleball** (3 sân có mái che, Nam Ban, Lâm Hà, Lâm Đồng, khai trương 2026).
- **Mục tiêu**: giới thiệu sân và đưa khách tới **gọi điện / Zalo / Fanpage**. Không có đặt sân online, lịch trống, thanh toán hay tài khoản.
- **Ngôn ngữ**: tiếng Việt ở `/` (mặc định), tiếng Anh ở `/en`; `/vi` chuyển hướng 308 về `/`.
- **Công nghệ**: Next.js 16.5.1 (App Router, Turbopack), React 19, TypeScript, Tailwind CSS v4. Không dùng thư viện UI hay thư viện animation nào.
- **Trạng thái**: bản đầu đã xong cho desktop và điện thoại, đã ở trên `main`. **Chưa deploy**. Trang quản lý dịch vụ của sân **chưa làm**, phạm vi chưa chốt.
- **Phong cách**: "Sân tím dưới mái thép". Nền trắng, đường kẻ đen 1px như khung thép, góc vuông, chữ lớn đậm và hẹp, một màu nhấn tím lấy từ logo.

### Muốn sửa gì thì mở file nào

| Cần sửa | File |
|---|---|
| Chữ trên trang | `src/dictionaries/vi.json` và `en.json` (hai file phải cùng cấu trúc) |
| SĐT, Zalo, email, địa chỉ, bản đồ, giờ mở cửa | `src/lib/site.ts` |
| Thứ tự section, danh sách ảnh gallery, JSON-LD | `src/app/[lang]/page.tsx` |
| Giao diện từng section | `src/components/landing/*.tsx` |
| Màu, lớp dùng chung, hover, chuyển cảnh | `src/app/globals.css` |
| Logic hiện nội dung khi cuộn | `src/components/landing/RevealOnScroll.tsx` |
| Font, metadata, hreflang, ảnh chia sẻ | `src/app/[lang]/layout.tsx` |
| Loader Tailwind, redirect/rewrite ngôn ngữ, chất lượng ảnh | `next.config.ts` |

## 2. Các section và nội dung

Thứ tự từ trên xuống. Bảng ghi nội dung tiếng Việt; bản Anh tương ứng nằm trong `en.json`.

| # | Section | Component | Neo (`id`) | Nền |
|---|---|---|---|---|
| 0 | Thanh trên + Header | `SiteHeader` | – | đen / trắng |
| 1 | Hero + dải thông số | `Hero` | `top` | trắng |
| 2 | Giới thiệu | `About` | `gioi-thieu` | trắng |
| 3 | Sân | `Courts` | `san` | **tím** |
| 4 | Tiện ích | `Amenities`, `VideoCard` | `tien-ich` | trắng |
| 5 | Hình ảnh | `Gallery` | `hinh-anh` | trắng |
| 6 | Hướng dẫn đặt sân + FAQ | `Booking` | *(không có)* | xám bê tông |
| 7 | Liên hệ | `Contact` | `lien-he` | trắng |
| 8 | Footer | `SiteFooter` | – | đen |
| – | Thanh liên hệ nhanh (dưới 1024px) | `MobileContactBar` | – | tím / trắng |

Neo dùng chung tiếng Việt cho cả hai ngôn ngữ.

### 0. Thanh trên + Header
- Thanh đen: "Nam Ban, Lâm Hà, Lâm Đồng", số điện thoại, Zalo, Fanpage, nút `VI / EN`. Màn hình nhỏ chỉ còn địa điểm và nút ngôn ngữ.
- Header dính ở đầu trang: logo, menu **Giới thiệu · Sân · Tiện ích · Hình ảnh · Liên hệ**, nút tím **"Liên hệ đặt sân"** (tới `#lien-he`).
- Dưới 1024px: nút ba gạch mở menu toàn màn hình, trong đó nút "Liên hệ đặt sân" gọi thẳng số điện thoại.

### 1. Hero
- H1 rất lớn: **"Pickleball dưới mái thép"**, nằm riêng phía trên, không đè lên ảnh.
- Đoạn dẫn: "Ba sân pickleball mới giữa vườn cây xanh Nam Ban. Rủ bạn ghé chơi, đặt sân chỉ cần một cuộc gọi."
- Nút: **Liên hệ đặt sân** → `#lien-he`, **Xem sân** → `#san`.
- Ảnh: người chơi trên sân tím in chữ METAL (`hero-courts-players.jpg`). Desktop chia cột chữ 4 / ảnh 8.
- Dải 4 thông số: Số sân **3 sân** · Mái che **Toàn bộ** · Khai trương **2026** · Đậu xe **Miễn phí**.

### 2. Giới thiệu
- **"Một mái nhà cho pickleball"**: mở cửa năm 2026 ở Nam Ban, ba sân dưới một mái thép lớn, quanh là vườn cây và đồi; cái mái cũng là hình trên logo.
- **"Lần đầu cầm vợt?"**: pickleball dễ làm quen, chưa chơi bao giờ thì cứ gọi trước để hỏi.
- Ảnh nhà thi đấu bên trái, chữ bên phải.

### 3. Sân
- **"3 sân, một mái che"**: mặt sân tím in chữ METAL, vạch trắng, mái thép có tấm lấy sáng.
- **Sơ đồ sân** vẽ bằng HTML/CSS đúng tỉ lệ 44×20 (không phải ảnh): nằm ngang từ 768px, nằm dọc trên điện thoại. Đây là điểm nhấn riêng của trang.
- 2 ảnh: lưới và chữ METAL, sân số 2.

### 4. Tiện ích
- **"Tiện ích tại sân"**, lưới 8 ô: Đậu xe miễn phí · Nhà vệ sinh · Phòng thay đồ · Phòng tắm · Nước uống, căng tin · Bán bóng · Wifi · Ghế chờ. Mỗi ô có một dòng mô tả ngắn, ẩn dưới 640px. Không dùng icon.
- Bên cạnh: ô **"Xem video"** khu vệ sinh và phòng tắm, cùng ảnh ghế chờ.

### 5. Hình ảnh
- 9 ảnh: chữ METAL, toàn cảnh sân, hai vùng sân tím, bãi đậu xe, lối đi vườn cây, nhà thi đấu, lưới, sân số 2, ghế chờ.
- Từ 768px: lưới 4 cột, ảnh đầu chiếm 2×2. Điện thoại: dải ảnh vuốt ngang.
- Bấm ảnh mở xem lớn (lightbox).

### 6. Hướng dẫn đặt sân + FAQ
- 3 bước: **Gọi hoặc nhắn Zalo** (kèm số bấm gọi được) → **Chọn giờ và sân** (Metal kiểm tra sân trống và báo giá) → **Đến chơi** (đậu xe miễn phí trước nhà thi đấu).
- 6 câu hỏi: giờ mở cửa, giá thuê, người mới chơi, đậu xe, phòng tắm và thay đồ, bán bóng. Giờ và giá đều hướng khách gọi hoặc nhắn Zalo.

### 7. Liên hệ
- **"Ghé Metal Pickleball"** và số điện thoại cỡ rất lớn màu tím, bấm để gọi.
- Bảng: Địa chỉ · Giờ mở cửa (**"Đang cập nhật"**) · Zalo · Email · Đậu xe.
- 4 nút: **Gọi ngay · Nhắn Zalo · Fanpage · Chỉ đường**. Bên phải là Google Maps nhúng.

### 8. Footer và thanh liên hệ nhanh
- Footer: địa chỉ, SĐT, email, Fanpage, `VI / EN`, chữ **METAL** khổng lồ màu tím tràn ngang (trang trí), "© 2026 Metal Pickleball".
- Thanh cố định đáy màn hình dưới 1024px: **Gọi · Zalo · Chỉ đường**. Footer chừa sẵn 76px để không bị che.

## 3. Dữ kiện thật đã được chủ sân xác nhận

Chỉ dùng các thông tin này. Thiếu gì thì hỏi, **không tự bịa**.

- Tên hiển thị chỉ là **Metal Pickleball**. Chỉ có pickleball (không có tennis), 3 sân, đều có mái che.
- SĐT và Zalo: 0987 267 699. Email: metalpickleballdalat@gmail.com. Fanpage: facebook.com/metalpickleball.
- Địa chỉ: V8RW+VHC, ĐT725, Nam Ban, Lâm Hà, Lâm Đồng (11.892079, 108.347397).
- Tiện ích: đúng 8 mục ở section Tiện ích. Ảnh trong repo đều đã được duyệt dùng.
- **Chưa có, đừng viết như thể đã có**: giờ mở cửa, bảng giá, khuyến mãi, lớp học, giải đấu, cộng đồng, đánh giá của khách.
- Chữ "Chân Trời Tím" xuất hiện tại sân chỉ là trang trí, không đưa vào nội dung.

## 4. Tông màu

Khai báo trong `@theme` của `globals.css`, dùng qua lớp Tailwind (`bg-brand`, `text-ink`…). Không viết mã hex trực tiếp trong component.

| Token | Mã | Dùng cho |
|---|---|---|
| `brand` | `#4C498C` | Màu nhấn **duy nhất**: nút chính, nền section Sân, SĐT lớn, vạch menu đang chọn, thanh tiến độ, METAL ở footer |
| `brand-dark` | `#3D3A73` | Hover của nút và chữ tím |
| `brand-line` | `#8587BE` | Tím nhạt của nét logo; hiện chỉ dùng cho hover nút đóng lightbox |
| `on-brand` | `#E4E4F0` | Chữ đoạn văn trên nền tím |
| `ink` | `#141414` | Chữ chính, đường kẻ, bóng nút, nền thanh trên và footer |
| `body` | `#3A3A42` | Đoạn văn |
| `muted` | `#55555F` | Nhãn, mô tả phụ |
| `concrete` | `#ECECE8` | Xám bê tông: nền section Hướng dẫn đặt sân, nền hover |
| `footer-text` / `footer-muted` | `#B4B4BE` / `#8A8A94` | Chữ trên nền đen |
| trắng | `#FFFFFF` | Nền chính, vạch sân |

- Các cặp màu chữ/nền chính đều đạt tương phản từ 4.5:1 trở lên. **Đừng đặt chữ tím có nội dung trên nền đen** (chỉ 2.3:1); METAL ở footer là trang trí nên đã ẩn với trình đọc màn hình.
- Chỉ có giao diện sáng, chưa có dark mode.

## 5. Chữ và bố cục

- **Saira** (lớp `.display`): tiêu đề, đậm 800, bề ngang hẹp 78%, line-height 1.05 để không cắt dấu tiếng Việt.
- **Be Vietnam Pro**: nội dung. **JetBrains Mono** (lớp `.label`): nhãn nhỏ 12px, chữ hoa.
- Cả ba có bộ ký tự tiếng Việt. Đổi font thì phải kiểm tra điều này (đã loại Bebas Neue và Archivo Black vì thiếu).
- Khung rộng tối đa 1440px. Lớp `.container-page` lo lề hai bên: 16px, từ 768px là 32px.
- Mốc màn hình chính: `md` 768px (cỡ chữ, gallery, sơ đồ sân), `lg` 1024px (chia cột, menu desktop, ẩn thanh liên hệ nhanh).
- Lưới đường kẻ 1px làm bằng `gap-px` trên nền `bg-ink`, mỗi ô có nền riêng.

## 6. Hiệu ứng và trải nghiệm

### Hover và bấm: nút "lún xuống"
| Lớp | Dùng cho | Rê chuột | Bấm |
|---|---|---|---|
| `.btn` (+ `.btn-primary` / `.btn-outline`) | Nút đứng riêng | Trượt 3px theo bóng đen cứng | Lún hẳn 4px, mất bóng |
| `.press` | Như trên nhưng không có kiểu nút (có sẵn, chưa dùng) | như trên | như trên |
| `.press-cell` + `.press-label` bên trong | Ô nằm sát nhau: menu, nút liên hệ, thanh mobile, nút video | Bóng đổ vào trong, chữ dịch 2px | Bóng sâu 6px, chữ dịch 3px |

Hiệu ứng lún khi rê chỉ chạy trên thiết bị có chuột (`hover: hover`); trên điện thoại nút lún khi chạm. Ảnh gallery phóng 1.03 khi rê chuột. Dấu `+` của FAQ xoay 45° khi mở.

### Chuyển cảnh khi cuộn (`RevealOnScroll` + `globals.css`)
Mỗi phần tử chạy **một lần**, 0.8–1 giây, chậm dần về cuối.

| Thuộc tính | Hiệu ứng | Dùng ở |
|---|---|---|
| `data-reveal` | Trôi lên 28px và rõ dần | mặc định |
| `data-reveal="mask"` | Chữ trồi lên từ dưới đường cắt | Tiêu đề Tiện ích, Hình ảnh, Hướng dẫn đặt sân, FAQ; METAL ở footer |
| `data-reveal="shutter"` | Mở như cửa cuốn từ trên xuống; thêm `data-zoom` thì ảnh thu từ 1.08 về 1 | Ảnh Giới thiệu, bản đồ |
| `data-reveal="court"` | Vạch sân tự vẽ lần lượt, rồi chữ METAL hiện ra | Sơ đồ sân |
| `data-reveal-group` | Các con trôi lên, lệch nhịp 90ms | Khối chữ Giới thiệu, Sân, Liên hệ; danh sách FAQ |
| `data-reveal-group="shutter"` | Các con mở cửa cuốn lệch nhịp | Ảnh sân, video và ảnh ghế chờ, gallery |
| `data-reveal-group="inner"` | Chỉ phần tử con đầu tiên trong mỗi ô hiện ra, nền ô đứng yên | Lưới tiện ích, 3 bước đặt sân |

### Các điểm UX khác
- **Hero** mở màn bằng CSS lúc tải trang: tiêu đề, ảnh, chữ và nút, thông số hiện lần lượt (`.intro-mask`, `.intro-shutter`, `.intro-up`, độ trễ qua `delay()` trong `src/lib/motion.ts`).
- **Cuộn mượt** khi bấm menu, chừa 88px cho header dính.
- **Menu tự đánh dấu** section đang xem (nền xám + vạch tím) và **thanh tiến độ cuộn** tím 3px dưới header (CSS scroll-driven; trình duyệt không hỗ trợ thì không hiện thanh).
- **Lightbox** dùng `<dialog>`: nút trước/sau, phím ← →, đóng bằng Esc hoặc ✕.
- **Menu mobile**: khoá cuộn trang, đóng bằng Esc.
- **Video** chỉ tải khi bấm phát, tắt tiếng sẵn.
- **Trợ năng**: link "Bỏ qua, đến nội dung chính", viền focus tím, nhãn cho nút chỉ có biểu tượng. Khi người dùng bật "giảm chuyển động", CSS và JS được viết để tắt các hiệu ứng.
- JavaScript lỗi thì nội dung vẫn hiện, vì phần tử chỉ bị ẩn tạm sau khi script chạy.

## 7. Quy ước đã chốt với chủ dự án

- Trao đổi bằng **tiếng Việt**.
- Giao diện **không được trông "AI"**: không gradient, không nút viên thuốc, không bo góc, không thẻ icon nền màu nhạt, không thêm màu nhấn thứ hai.
- Câu chữ tự nhiên như người nói, không máy móc, không nói điều hiển nhiên (đã bỏ ý "trời mưa vẫn chơi được" vì sân có mái).
- Mục Zalo là **link bấm được**, không lặp lại số điện thoại.
- Tên mục là "**Hướng dẫn đặt sân**", không phải "Đặt sân trong 3 bước".
- Chuyển động vừa đủ: đã chủ động bỏ màn kéo rèm mở đầu, chữ chạy ngang, nút hút chuột, thẻ nghiêng 3D, số đếm.

## 8. Dễ vấp

1. **Đọc `AGENTS.md`**: Next.js 16 có thay đổi phá vỡ, cần xem tài liệu trong `node_modules/next/dist/docs/` trước khi viết code. Ví dụ `next/image` dùng `preload` thay cho `priority`.
2. **Đừng xoá rule `*.css`** trong `next.config.ts`. Thiếu nó thì Tailwind không sinh lớp nào.
3. **Số điện thoại nằm ở nhiều chỗ**: ngoài `site.ts` còn viết thẳng trong `meta.description` và 3 câu trả lời FAQ của cả `vi.json` lẫn `en.json`.
4. **Điền giờ mở cửa**: sửa `openingHours` trong `site.ts` **và** câu FAQ đầu tiên trong hai từ điển.
5. Chrome coi phần tử bị `clip-path` che kín là không giao màn hình, nên `mask` và `shutter` được theo dõi qua **phần tử cha**. Đừng đổi sang theo dõi trực tiếp.
6. Lưới nền đen phải dùng `"inner"` (chữ) hoặc `"shutter"` (ảnh). Làm mờ cả ô sẽ lộ mảng đen.
7. Với `"inner"`, mỗi ô cần **một** phần tử bọc toàn bộ nội dung, vì chỉ con đầu tiên được hiện dần.
8. Section Hướng dẫn đặt sân **không có `id`** và không nằm trong menu, nên lúc xem phần này menu vẫn đánh dấu "Hình ảnh".
9. Thêm mục vào menu thì sửa cả mảng `links` lẫn mảng `ids` trong `SiteHeader.tsx`.
10. Chưa dùng tới: `logo-white.png`, các khoá `gallery.images.hero` và `contact.sendEmail` trong từ điển.

## 9. Việc còn lại

- [ ] Giờ mở cửa chính thức.
- [ ] Logo vector (SVG); favicon hiện nét mảnh ở cỡ nhỏ.
- [ ] Cắt ngắn và nén video (đang 8.2 MB).
- [ ] Người đọc lại bản tiếng Anh.
- [ ] Deploy Vercel, gắn tên miền, đặt `NEXT_PUBLIC_SITE_URL` (thiếu thì canonical và ảnh chia sẻ trỏ về `localhost:3000`).
- [ ] Kiểm tra trên máy thật: link Zalo, phát video, chế độ "giảm chuyển động".
- [ ] Trang quản lý dịch vụ của sân (dự kiến tách riêng, ví dụ `/admin`; chốt phạm vi trước khi làm).

## 10. Chạy và kiểm tra

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npx tsc --noEmit
npm run build
```

Sửa giao diện xong nên xem lại ở 1440px và 375px, cả `/` và `/en`: không tràn ngang, và cuộn hết trang không còn phần tử nào kẹt ở trạng thái ẩn (`.reveal-pending`).

Tài liệu liên quan: `README.md` (tổng quan, triển khai). Nghiên cứu và wireframe nằm **ngoài repo**, ở thư mục `design-research/` cạnh thư mục repo trên máy của chủ dự án, nên clone về sẽ không có.
