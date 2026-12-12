import Link from "next/link";
import { ArrowLeft, Wrench } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 text-center">
      <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#e11d2e]/40 bg-[#e11d2e]/15 text-[#e11d2e]">
        <Wrench className="h-8 w-8" />
      </div>
      <h1 className="font-display text-3xl font-black text-white">
        Không tìm thấy trang này
      </h1>
      <p className="mt-2 text-sm text-slate-400">
        Đường dẫn có thể đã thay đổi hoặc sản phẩm đã được cập nhật. Quay lại trang chủ 1997 Detailing để xem toàn bộ danh mục.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#e11d2e] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#f43f5e]"
      >
        <ArrowLeft className="h-4 w-4" />
        Về trang chủ
      </Link>
    </div>
  );
}
