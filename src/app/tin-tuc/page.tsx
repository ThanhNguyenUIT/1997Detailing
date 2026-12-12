import type { Metadata } from "next";
import { BookOpen } from "lucide-react";
import { NewsReader } from "@/components/NewsReader";

export const metadata: Metadata = {
  title: "Tin tức & Kinh nghiệm chăm sóc xe",
  description:
    "Cẩm nang nâng cấp phụ kiện ô tô, chọn phim cách nhiệt 3M/LLumar, độ đèn Bi-LED và chăm sóc xe hơi từ kỹ thuật viên 1997 Detailing Ninh Thuận.",
};

export default function NewsPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-10 sm:px-6">
      <div className="space-y-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest text-[#e11d2e] uppercase">
          <BookOpen className="h-3.5 w-3.5" />
          Kiến thức &amp; Kinh nghiệm chăm sóc xe
        </span>
        <h1 className="font-display text-3xl font-black text-white sm:text-4xl">
          Tin tức &amp; Cẩm nang nâng cấp ô tô
        </h1>
        <p className="max-w-2xl text-sm text-slate-400">
          Chia sẻ kinh nghiệm thực tế từ kỹ thuật viên 1997 Detailing giúp bạn chọn đúng phụ kiện, bảo vệ xe bền đẹp trước nắng gió Ninh Thuận.
        </p>
      </div>

      <NewsReader />
    </div>
  );
}
