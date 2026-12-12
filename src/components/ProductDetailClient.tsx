"use client";

import { MessageCircle, PhoneCall, CalendarCheck2 } from "lucide-react";
import { SITE_INFO } from "@/data/site";
import { useBooking } from "./BookingProvider";

export function ProductDetailActions({ productName }: { productName: string }) {
  const { openBooking } = useBooking();
  const zaloHref = `${SITE_INFO.zaloUrl}?text=${encodeURIComponent(
    `Chào 1997 Detailing, mình muốn tư vấn lắp đặt: ${productName}`
  )}`;

  return (
    <div className="flex flex-wrap gap-3 pt-2">
      <button
        type="button"
        onClick={() => openBooking(productName)}
        className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#e11d2e] px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#e11d2e]/25 transition hover:bg-[#f43f5e] sm:flex-none"
      >
        <CalendarCheck2 className="h-4 w-4" />
        Đặt lịch lắp đặt ngay
      </button>

      <a
        href={zaloHref}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-blue-500"
      >
        <MessageCircle className="h-4 w-4" />
        Tư vấn Zalo
      </a>

      <a
        href={`tel:${SITE_INFO.hotlinePrimaryRaw}`}
        className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#161922] px-5 py-3.5 text-sm font-bold text-white transition hover:border-white/35"
      >
        <PhoneCall className="h-4 w-4 text-[#eab308]" />
        {SITE_INFO.hotlinePrimary}
      </a>
    </div>
  );
}
