"use client";

import React, { useState } from "react";
import { Send, PhoneCall, MessageCircle, CheckCircle2 } from "lucide-react";
import { SITE_INFO } from "@/data/site";

export function ConsultationForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [carModel, setCarModel] = useState("");
  const [serviceInterest, setServiceInterest] = useState("Phim cách nhiệt 3M / LLumar");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSent(true);
  };

  const zaloUrlWithText = `${SITE_INFO.zaloUrl}?text=${encodeURIComponent(
    `Chào 1997 Detailing! Mình tên ${name} (${phone}), xe ${
      carModel || "chưa ghi rõ"
    }, quan tâm: ${serviceInterest}. ${message}`
  )}`;

  if (sent) {
    return (
      <div className="rounded-2xl border border-emerald-500/30 bg-[#12161f] p-8 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h3 className="text-xl font-bold text-white">
          Đã ghi nhận thông tin đặt lịch!
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm text-slate-300">
          Cảm ơn <strong className="text-white">{name}</strong>. Chọn gửi nhanh qua Zalo để đội ngũ kỹ thuật viên 1997 Detailing kiểm tra lịch xưởng và báo giá chính xác theo xe{" "}
          <strong className="text-[#eab308]">{carModel || "của bạn"}</strong>.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a
            href={zaloUrlWithText}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-500"
          >
            <MessageCircle className="h-4 w-4" />
            Gửi tin nhắn qua Zalo
          </a>
          <a
            href={`tel:${SITE_INFO.hotlinePrimaryRaw}`}
            className="inline-flex items-center gap-2 rounded-xl bg-[#e11d2e] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#f43f5e]"
          >
            <PhoneCall className="h-4 w-4" />
            Gọi {SITE_INFO.hotlinePrimary}
          </a>
          <button
            type="button"
            onClick={() => setSent(false)}
            className="rounded-xl border border-white/15 px-4 py-3 text-xs font-semibold text-slate-300 hover:bg-white/5"
          >
            Gửi yêu cầu khác
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-4 rounded-2xl border border-white/10 bg-[#12151e] p-6 shadow-xl sm:p-8"
    >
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
            placeholder="Nhập họ tên của bạn"
            className="w-full rounded-xl border border-white/10 bg-[#090a0d] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#e11d2e] focus:outline-none"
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
            placeholder="0899 xxx xxx"
            className="w-full rounded-xl border border-white/10 bg-[#090a0d] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#e11d2e] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-300">
            Dòng xe &amp; Năm sản xuất
          </label>
          <input
            type="text"
            value={carModel}
            onChange={(e) => setCarModel(e.target.value)}
            placeholder="VD: VinFast VF3, Yaris Cross, Mazda 2..."
            className="w-full rounded-xl border border-white/10 bg-[#090a0d] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#e11d2e] focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-300">
            Hạng mục quan tâm
          </label>
          <select
            value={serviceInterest}
            onChange={(e) => setServiceInterest(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#090a0d] px-4 py-3 text-sm text-white focus:border-[#e11d2e] focus:outline-none"
          >
            <option>Phim cách nhiệt 3M / LLumar</option>
            <option>Độ đèn Bi-LED / Bi Gầm tăng sáng</option>
            <option>Màn hình Android &amp; Camera 360 (Bravigo / ICAR / GBA)</option>
            <option>Dán PPF bảo vệ sơn / Phủ Ceramic 9H</option>
            <option>Âm thanh Focal / Helix / Maestro &amp; Cách âm</option>
            <option>Phụ kiện VinFast VF3 / Phủ gầm / Chăm sóc xe</option>
          </select>
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold text-slate-300">
          Nội dung cần tư vấn
        </label>
        <textarea
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Chia sẻ nhu cầu hoặc khung giờ dự kiến bạn muốn ghé xưởng..."
          className="w-full rounded-xl border border-white/10 bg-[#090a0d] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#e11d2e] focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#e11d2e] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#e11d2e]/25 transition hover:bg-[#f43f5e]"
      >
        <Send className="h-4 w-4" />
        Đăng ký nhận tư vấn &amp; báo giá ưu đãi
      </button>
    </form>
  );
}
