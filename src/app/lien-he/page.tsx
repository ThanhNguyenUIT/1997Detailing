import type { Metadata } from "next";
import { MapPin, PhoneCall, Mail, Clock, MessageCircle } from "lucide-react";
import { SITE_INFO } from "@/data/site";
import { FacebookIcon } from "@/components/BrandLogo";
import { ConsultationForm } from "@/components/ConsultationForm";

export const metadata: Metadata = {
  title: "Liên hệ & Đặt lịch",
  description:
    "Liên hệ 1997 Detailing & Accessories tại 121 Trần Quang Diệu, P. Văn Hải, TP. Phan Rang - Tháp Chàm, Ninh Thuận. Hotline 0899 199 997 / 0355 426 141.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-10 sm:px-6">
      <div className="space-y-2">
        <span className="text-xs font-bold tracking-widest text-[#e11d2e] uppercase">
          Kết nối trực tiếp với xưởng
        </span>
        <h1 className="font-display text-3xl font-black text-white sm:text-4xl">
          Liên hệ 1997 Detailing &amp; Accessories
        </h1>
        <p className="max-w-2xl text-sm text-slate-400">
          Ghé trực tiếp xưởng để kiểm tra xe miễn phí, nghe thử hệ thống âm thanh hoặc đặt lịch thi công trước để không phải chờ đợi.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left Info Cards */}
        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-2xl border border-white/10 bg-[#111318] p-6 space-y-5">
            <h2 className="font-display text-lg font-extrabold text-white">
              Thông tin cửa hàng
            </h2>

            <div className="space-y-4 text-sm text-slate-300">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#e11d2e]" />
                <div>
                  <p className="font-bold text-white">Địa chỉ xưởng</p>
                  <p>{SITE_INFO.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <PhoneCall className="mt-1 h-5 w-5 shrink-0 text-[#e11d2e]" />
                <div>
                  <p className="font-bold text-white">Hotline / Tư vấn kỹ thuật</p>
                  <p className="mt-0.5 space-x-2">
                    <a
                      href={`tel:${SITE_INFO.hotlinePrimaryRaw}`}
                      className="font-extrabold text-[#eab308] hover:underline"
                    >
                      {SITE_INFO.hotlinePrimary}
                    </a>
                    <span className="text-slate-500">•</span>
                    <a
                      href={`tel:${SITE_INFO.hotlineSecondaryRaw}`}
                      className="font-extrabold text-white hover:underline"
                    >
                      {SITE_INFO.hotlineSecondary}
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="mt-1 h-5 w-5 shrink-0 text-[#e11d2e]" />
                <div>
                  <p className="font-bold text-white">Email</p>
                  <a
                    href={`mailto:${SITE_INFO.email}`}
                    className="hover:text-white hover:underline"
                  >
                    {SITE_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-[#eab308]" />
                <div>
                  <p className="font-bold text-white">Giờ mở cửa tham khảo</p>
                  <p>{SITE_INFO.hours}</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 border-t border-white/10 pt-4">
              <a
                href={SITE_INFO.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 py-2.5 text-xs font-bold text-white transition hover:bg-blue-500"
              >
                <MessageCircle className="h-4 w-4" />
                Chat Zalo
              </a>
              <a
                href={SITE_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#171b24] py-2.5 text-xs font-bold text-white transition hover:border-blue-500"
              >
                <FacebookIcon className="h-4 w-4 text-blue-500" />
                Facebook
              </a>
            </div>
          </div>
        </div>

        {/* Right Form */}
        <div className="lg:col-span-7">
          <ConsultationForm />
        </div>
      </div>
    </div>
  );
}
