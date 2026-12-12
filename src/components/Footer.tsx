"use client";

import Link from "next/link";
import {
  MapPin,
  PhoneCall,
  Mail,
  Clock,
  MessageCircle,
  ArrowUp,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";
import { POLICY_LINKS, SITE_INFO } from "@/data/site";
import { SERVICES } from "@/data/catalog";
import { BrandLogo, FacebookIcon } from "./BrandLogo";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <footer className="border-t border-white/10 bg-[#07080b]">
        {/* Top social & quick connect bar */}
        <div className="border-b border-white/5 bg-[#0c0e13]">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 py-6 sm:flex-row sm:items-center sm:px-6">
            <BrandLogo />

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={SITE_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#141720] px-4 py-2 text-xs font-semibold text-slate-200 transition hover:border-blue-500/50 hover:text-white"
              >
                <FacebookIcon className="h-4 w-4 text-blue-500" />
                Facebook Fanpage
              </a>
              <a
                href={SITE_INFO.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#141720] px-4 py-2 text-xs font-semibold text-slate-200 transition hover:border-sky-400/50 hover:text-white"
              >
                <MessageCircle className="h-4 w-4 text-sky-400" />
                Chat Zalo Tư Vấn
              </a>
              <a
                href={SITE_INFO.mapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#141720] px-4 py-2 text-xs font-semibold text-slate-200 transition hover:border-[#e11d2e]/50 hover:text-white"
              >
                <MapPin className="h-4 w-4 text-[#e11d2e]" />
                Chỉ đường Google Maps
              </a>
            </div>
          </div>
        </div>

        {/* 4-Column Main Body */}
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
          {/* Column 1: Contact */}
          <div>
            <h3 className="mb-4 text-sm font-extrabold tracking-wider text-white uppercase">
              Thông tin liên hệ
            </h3>
            <p className="mb-4 text-xs leading-relaxed text-slate-400">
              {SITE_INFO.brandFull}
            </p>
            <ul className="space-y-3 text-xs text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#e11d2e]" />
                <span>{SITE_INFO.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <PhoneCall className="mt-0.5 h-4 w-4 shrink-0 text-[#e11d2e]" />
                <div>
                  <a
                    href={`tel:${SITE_INFO.hotlinePrimaryRaw}`}
                    className="font-bold text-white hover:text-[#e11d2e]"
                  >
                    {SITE_INFO.hotlinePrimary}
                  </a>{" "}
                  <span className="text-slate-500">|</span>{" "}
                  <a
                    href={`tel:${SITE_INFO.hotlineSecondaryRaw}`}
                    className="font-bold text-white hover:text-[#e11d2e]"
                  >
                    {SITE_INFO.hotlineSecondary}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#e11d2e]" />
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="break-all hover:text-white"
                >
                  {SITE_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#eab308]" />
                <span>{SITE_INFO.hours}</span>
              </li>
            </ul>
          </div>

          {/* Column 2: Services */}
          <div>
            <h3 className="mb-4 text-sm font-extrabold tracking-wider text-white uppercase">
              Dịch vụ trọng tâm
            </h3>
            <ul className="space-y-2.5 text-xs text-slate-400">
              {SERVICES.slice(0, 7).map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/dich-vu#${service.slug}`}
                    className="transition hover:text-white hover:underline"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Policies (Populated cleanly, fixing Auto365's empty column!) */}
          <div>
            <h3 className="mb-4 text-sm font-extrabold tracking-wider text-white uppercase">
              Chính sách &amp; Hỗ trợ
            </h3>
            <ul className="space-y-2.5 text-xs text-slate-400">
              {POLICY_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 transition hover:text-white hover:underline"
                  >
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-5 rounded-xl border border-white/10 bg-[#12151e] p-3.5">
              <p className="text-[11px] font-bold text-[#eab308] uppercase">
                Cam kết tại xưởng
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-300">
                100% sản phẩm chính hãng, cắm giắc zin an toàn điện xe xăng &amp; xe điện VinFast.
              </p>
            </div>
          </div>

          {/* Column 4: Facebook & Map Preview */}
          <div>
            <h3 className="mb-4 text-sm font-extrabold tracking-wider text-white uppercase">
              Kết nối 1997 Detailing
            </h3>
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#12151e] p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-center font-black italic text-[#e11d2e]">
                  1997
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-white">
                    1997 Detailing &amp; Accessories
                  </p>
                  <p className="text-xs text-slate-400">
                    {SITE_INFO.followersSummary} • {SITE_INFO.ratingSummary}
                  </p>
                </div>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-slate-400">
                Theo dõi fanpage để xem ảnh thi công thực tế hàng ngày của các dòng xe tại Phan Rang – Ninh Thuận.
              </p>
              <a
                href={SITE_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-2 text-xs font-bold text-white transition hover:bg-blue-500"
              >
                <FacebookIcon className="h-4 w-4" />
                Mở Fanpage 1997 Detailing
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Embedded Google Map Strip */}
        <div className="mx-auto max-w-7xl px-4 pb-10 sm:px-6">
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#111318]">
            <iframe
              title="Bản đồ 1997 Detailing & Accessories Ninh Thuận"
              src={SITE_INFO.mapsEmbedUrl}
              className="h-64 w-full border-0 grayscale-[20%] contrast-[1.05]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="border-t border-white/10 bg-[#050608] py-4 text-center text-xs text-slate-400">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 sm:flex-row sm:px-6">
            <p>
              © {new Date().getFullYear()} <strong className="text-white">1997 Detailing &amp; Accessories</strong>. Trung tâm nâng cấp &amp; chăm sóc xe chuyên nghiệp Ninh Thuận.
            </p>
            <p className="text-slate-500">
              121 Trần Quang Diệu, P. Văn Hải, TP. Phan Rang – Tháp Chàm
            </p>
          </div>
        </div>
      </footer>

      {/* Floating Right Contact Dock */}
      <div className="fixed right-4 bottom-5 z-30 flex flex-col items-end gap-2.5">
        <a
          href={SITE_INFO.zaloUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex h-12 items-center gap-2 rounded-full bg-blue-600 px-3.5 text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-500"
          aria-label="Nhắn Zalo 1997 Detailing"
        >
          <span className="text-xs font-extrabold tracking-tight">Zalo</span>
          <MessageCircle className="h-5 w-5" />
        </a>

        <a
          href={`tel:${SITE_INFO.hotlinePrimaryRaw}`}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#e11d2e] text-white shadow-lg shadow-[#e11d2e]/35 transition hover:scale-105 hover:bg-[#f43f5e]"
          aria-label={`Gọi Hotline ${SITE_INFO.hotlinePrimary}`}
          title={`Gọi ngay ${SITE_INFO.hotlinePrimary}`}
        >
          <PhoneCall className="h-5 w-5" />
        </a>

        <button
          type="button"
          onClick={scrollToTop}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#161922]/90 text-slate-300 backdrop-blur transition hover:border-white/30 hover:text-white"
          aria-label="Lên đầu trang"
          title="Lên đầu trang"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      </div>
    </>
  );
}
