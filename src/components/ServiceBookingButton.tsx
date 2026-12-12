"use client";

import { CalendarCheck2 } from "lucide-react";
import { useBooking } from "./BookingProvider";

export function ServiceBookingButton({ serviceTitle }: { serviceTitle: string }) {
  const { openBooking } = useBooking();

  return (
    <button
      type="button"
      onClick={() => openBooking(serviceTitle)}
      className="inline-flex items-center gap-2 rounded-xl bg-[#e11d2e] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#f43f5e]"
    >
      <CalendarCheck2 className="h-4 w-4" />
      Đặt lịch dịch vụ này
    </button>
  );
}
