"use client";

import React, { createContext, useContext, useState } from "react";
import { X, PhoneCall, MessageCircle, CheckCircle2, Calendar, Car } from "lucide-react";
import { SITE_INFO } from "@/data/site";

interface BookingContextValue {
  openBooking: (preselectedItem?: string) => void;
}

const BookingContext = createContext<BookingContextValue>({
  openBooking: () => {},
});

export function useBooking() {
  return useContext(BookingContext);
}

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [carModel, setCarModel] = useState("");
  const [note, setNote] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const openBooking = (preselectedItem?: string) => {
    setSelectedSubject(preselectedItem || "Tư vấn nâng cấp & chăm sóc xe");
    setSubmitted(false);
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  const zaloMessage = encodeURIComponent(
    `Chào 1997 Detailing! Mình tên ${name || "Khách hàng"} (${phone || "..."}), xe ${
      carModel || "chưa rõ"
    }. Mình muốn tư vấn: ${selectedSubject}. ${note}`
  );

  return (
    <BookingContext.Provider value={{ openBooking }}>
      {children}

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
        >
          <div className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-white/15 bg-[#111318] shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 bg-[#161922] px-6 py-4">
              <div>
                <p className="text-[11px] font-bold tracking-widest text-[#e11d2e] uppercase">
                  1997 Detailing • Ninh Thuận
                </p>
                <h2
                  id="booking-modal-title"
                  className="text-lg font-bold text-white"
                >
                  Đặt lịch &amp; Nhận báo giá nhanh
                </h2>
              </div>
              <button
                type="button"
                onClick={closeModal}
                className="rounded-lg p-2 text-slate-400 transition hover:bg-white/10 hover:text-white"
                aria-label="Đóng cửa sổ"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {submitted ? (
              <div className="p-6 text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold text-white">
                  Đã tạo yêu cầu tư vấn!
                </h3>
                <p className="mt-2 text-sm text-slate-300">
                  Thông tin xe <strong className="text-white">{carModel || "của bạn"}</strong>{" "}
                  cho hạng mục <strong className="text-[#eab308]">{selectedSubject}</strong> đã sẵn sàng.
                  Bấm nút bên dưới để gửi trực tiếp cho kỹ thuật viên qua Zalo hoặc gọi ngay hotline.
                </p>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={`${SITE_INFO.zaloUrl}?text=${zaloMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-blue-500"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Gửi qua Zalo ngay
                  </a>
                  <a
                    href={`tel:${SITE_INFO.hotlinePrimaryRaw}`}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#e11d2e] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#f43f5e]"
                  >
                    <PhoneCall className="h-4 w-4" />
                    Gọi {SITE_INFO.hotlinePrimary}
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 p-6">
                <div className="rounded-xl border border-[#e11d2e]/30 bg-[#e11d2e]/10 px-4 py-2.5 text-xs text-slate-200">
                  <span className="font-semibold text-[#f87171]">Hạng mục quan tâm: </span>
                  {selectedSubject}
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                      Họ và tên *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="VD: Anh Minh"
                      className="w-full rounded-xl border border-white/10 bg-[#090a0d] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#e11d2e] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                      Số điện thoại / Zalo *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="09xx xxx xxx"
                      className="w-full rounded-xl border border-white/10 bg-[#090a0d] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#e11d2e] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-300">
                    <Car className="h-3.5 w-3.5 text-[#eab308]" />
                    Dòng xe &amp; Đời xe
                  </label>
                  <input
                    type="text"
                    value={carModel}
                    onChange={(e) => setCarModel(e.target.value)}
                    placeholder="VD: VinFast VF3 2025, Toyota Yaris Cross..."
                    className="w-full rounded-xl border border-white/10 bg-[#090a0d] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#e11d2e] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                    Nhu cầu chi tiết (tùy chọn)
                  </label>
                  <textarea
                    rows={2}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Muốn tư vấn gói chống nóng, độ đèn hoặc hẹn giờ ghé xưởng..."
                    className="w-full rounded-xl border border-white/10 bg-[#090a0d] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#e11d2e] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#e11d2e] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-[#e11d2e]/25 transition hover:bg-[#f43f5e]"
                >
                  <Calendar className="h-4 w-4" />
                  Xác nhận gửi yêu cầu báo giá
                </button>

                <p className="text-center text-xs text-slate-400">
                  Hoặc gọi trực tiếp:{" "}
                  <a href={`tel:${SITE_INFO.hotlinePrimaryRaw}`} className="font-semibold text-white hover:text-[#e11d2e]">
                    {SITE_INFO.hotlinePrimary}
                  </a>{" "}
                  •{" "}
                  <a href={`tel:${SITE_INFO.hotlineSecondaryRaw}`} className="font-semibold text-white hover:text-[#e11d2e]">
                    {SITE_INFO.hotlineSecondary}
                  </a>
                </p>
              </form>
            )}
          </div>
        </div>
      )}
    </BookingContext.Provider>
  );
}
