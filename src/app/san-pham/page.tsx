import { Suspense } from "react";
import type { Metadata } from "next";
import { CatalogBrowser } from "@/components/CatalogBrowser";

export const metadata: Metadata = {
  title: "Sản phẩm & Phụ kiện chính hãng",
  description:
    "Kho sản phẩm phụ kiện ô tô chính hãng tại 1997 Detailing Ninh Thuận: Phim cách nhiệt 3M/LLumar, Bi-LED X-Light/GTR, màn hình Bravigo/ICAR/Zestech/GBA, loa Focal/Helix.",
};

export default function ProductsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="mb-8 space-y-2">
        <span className="text-xs font-bold tracking-widest text-[#e11d2e] uppercase">
          Danh mục phân phối chính hãng
        </span>
        <h1 className="font-display text-3xl font-black text-white sm:text-4xl">
          Sản phẩm &amp; Đồ chơi công nghệ ô tô
        </h1>
        <p className="max-w-2xl text-sm text-slate-400">
          Lọc nhanh theo nhóm sản phẩm, thương hiệu hoặc từ khóa. Toàn bộ thiết bị đều được lắp đặt chuẩn giắc zin và bảo hành điện tử chính hãng tại 1997 Detailing.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="rounded-2xl border border-white/10 bg-[#111318] p-8 text-sm text-slate-400">
            Đang tải danh mục sản phẩm...
          </div>
        }
      >
        <CatalogBrowser />
      </Suspense>
    </div>
  );
}
