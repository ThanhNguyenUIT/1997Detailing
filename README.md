# 1997 Detailing & Accessories – Website Chính Thức

Website tối ưu hiệu năng và giao diện hiện đại cho **1997 Detailing & Accessories – Trung Tâm Nâng Cấp & Chăm Sóc Xe Ninh Thuận** (121 Trần Quang Diệu, P. Văn Hải, TP. Phan Rang - Tháp Chàm, Ninh Thuận).

## Công nghệ sử dụng
- **Next.js 16 (App Router)** + **React 19** + **TypeScript**
- **Tailwind CSS v4** (Dark Luxury Studio UI, không dùng jQuery/OwlCarousel nặng nề)
- Pre-render HTML tốc độ cao, chuẩn SEO tiếng Việt, lọc sản phẩm tức thì, thanh trượt so sánh Trước/Sau tương tác, form đặt lịch kết nối trực tiếp Zalo/Hotline.

## Chỉnh sửa thông tin tiệm & sản phẩm
- Thông tin cửa hàng, hotline, địa chỉ, link Facebook/Zalo, giờ mở cửa: `src/data/site.ts`
- Danh mục 7 nhóm sản phẩm, giá bán, dịch vụ, xe thi công, tin tức: `src/data/catalog.ts`
- Hình ảnh studio: `public/images/`

## Chạy ở máy cá nhân
```bash
npm install
npm run dev
```

Mở trình duyệt tại `http://localhost:3000`.

## Build Production
```bash
npm run build
npm run start
```
(Nên deploy lên **Vercel** (miễn phí): ảnh sẽ tự động được nén sang AVIF/WebP và resize theo từng màn hình.)

> Lưu ý: giá bán, mô tả sản phẩm và các dự án xe thi công hiện là **dữ liệu mẫu** — hãy cập nhật lại theo giá thực tế trong `src/data/catalog.ts` trước khi đưa web lên mạng.
