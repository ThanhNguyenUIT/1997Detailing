import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, MapPin, PhoneCall, ShieldCheck, Wrench, Award } from "lucide-react";
import { PARTNER_BRANDS, SITE_INFO } from "@/data/site";

export const metadata: Metadata = {
  title: "Giới thiệu",
  description:
    "Giới thiệu 1997 Detailing & Accessories – Trung tâm nâng cấp đồ chơi xe hơi, âm thanh ô tô và chăm sóc xe chuyên nghiệp tại TP. Phan Rang – Tháp Chàm, Ninh Thuận.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-14 px-4 py-10 sm:px-6">
      {/* Hero Banner */}
      <section className="overflow-hidden rounded-3xl border border-white/10 bg-[#111318]">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="space-y-5 p-6 sm:p-10 lg:col-span-6">
            <span className="inline-block rounded-full border border-[#e11d2e]/40 bg-[#e11d2e]/15 px-3.5 py-1 text-xs font-extrabold tracking-widest text-[#fca5a5] uppercase">
              Về chúng tôi • Since 2020
            </span>
            <h1 className="font-display text-3xl font-black leading-tight text-white sm:text-4xl">
              1997 Detailing &amp; Accessories Ninh Thuận
            </h1>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              Tọa lạc tại <strong className="text-white">{SITE_INFO.address}</strong>,{" "}
              <strong className="text-[#e11d2e]">1997 Detailing</strong> là trung tâm chuyên sâu về{" "}
              <strong className="text-white">
                Chăm sóc xe hơi chuẩn Detailing – Phủ Ceramic – Dán PPF – Phim cách nhiệt – Độ đèn tăng sáng – Màn hình Android – Car Audio Workshop
              </strong>{" "}
              tại TP. Phan Rang – Tháp Chàm.
            </p>
            <div className="grid gap-3 pt-2 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-[#171b24] p-4">
                <p className="font-display text-2xl font-black text-[#eab308]">100%</p>
                <p className="mt-1 text-xs text-slate-300">
                  Khách hàng đánh giá đề xuất trên Fanpage
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#171b24] p-4">
                <p className="font-display text-2xl font-black text-[#e11d2e]">15+ Hãng</p>
                <p className="mt-1 text-xs text-slate-300">
                  Đối tác chính hãng 3M, LLumar, Focal, Helix, Bravigo, ICAR...
                </p>
              </div>
            </div>
          </div>

          <div className="relative h-72 sm:h-96 lg:col-span-6 lg:h-full">
            <Image
              src="/images/hero-studio.jpg"
              alt="Xưởng chăm sóc và nâng cấp xe 1997 Detailing tại Phan Rang"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111318] via-transparent to-transparent lg:bg-gradient-to-r" />
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="grid gap-6 md:grid-cols-3">
        {[
          {
            icon: <ShieldCheck className="h-6 w-6 text-[#e11d2e]" />,
            title: "Sản phẩm chính hãng minh bạch",
            desc: "Cam kết chỉ phân phối và thi công hàng chính hãng có nguồn gốc rõ ràng, đầy đủ tem kích hoạt bảo hành điện tử từ 3M, LLumar, Bravigo, ICAR, Zestech, Vietmap, X-Light, Focal, Helix.",
          },
          {
            icon: <Wrench className="h-6 w-6 text-[#eab308]" />,
            title: "An toàn điện – Cắm giắc zin 100%",
            desc: "Đội ngũ kỹ thuật viên nắm vững sơ đồ điện các dòng xe xăng lẫn xe điện thế hệ mới (như VinFast VF3, xe hybrid), không cắt trích dây zin gây mất bảo hành hãng.",
          },
          {
            icon: <Award className="h-6 w-6 text-emerald-400" />,
            title: "Quy trình Detailing chuẩn phòng kín",
            desc: "Khu vực dán phim cách nhiệt, dán PPF và phủ Ceramic được kiểm soát ánh sáng, độ sạch bụi và kiểm tra bề mặt bằng thiết bị đo chuyên dụng.",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-white/10 bg-[#111318] p-6"
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white/5">
              {item.icon}
            </div>
            <h2 className="text-lg font-extrabold text-white">{item.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              {item.desc}
            </p>
          </div>
        ))}
      </section>

      {/* Partner Ecosystem */}
      <section className="rounded-3xl border border-white/10 bg-[#111318] p-6 sm:p-8">
        <h2 className="font-display text-2xl font-black text-white">
          Hệ sinh thái thương hiệu đối tác
        </h2>
        <p className="mt-2 text-sm text-slate-400">
          Các thương hiệu nổi bật được trưng bày và lắp đặt trực tiếp tại Workshop 1997 Detailing:
        </p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {PARTNER_BRANDS.map((brand) => (
            <Link
              key={brand.slug}
              href={`/san-pham?brand=${encodeURIComponent(brand.slug)}`}
              className="flex items-center justify-between rounded-xl border border-white/10 bg-[#171b24] px-4 py-3 transition hover:border-[#e11d2e]"
            >
              <div>
                <p className="font-display text-sm font-black text-white">
                  {brand.name}
                </p>
                <p className="text-xs text-slate-400">{brand.specialty}</p>
              </div>
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
            </Link>
          ))}
        </div>
      </section>

      {/* Visit CTA */}
      <section className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#e11d2e]/30 bg-gradient-to-r from-[#1a1115] via-[#12141c] to-[#111318] p-6 sm:flex-row sm:items-center sm:p-10">
        <div className="space-y-2">
          <h2 className="font-display text-2xl font-black text-white">
            Ghé trực tiếp Workshop 1997 Detailing
          </h2>
          <p className="flex items-center gap-2 text-sm text-slate-300">
            <MapPin className="h-4 w-4 text-[#e11d2e]" />
            {SITE_INFO.address}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href={`tel:${SITE_INFO.hotlinePrimaryRaw}`}
            className="inline-flex items-center gap-2 rounded-xl bg-[#e11d2e] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#f43f5e]"
          >
            <PhoneCall className="h-4 w-4" />
            Gọi {SITE_INFO.hotlinePrimary}
          </a>
          <Link
            href="/lien-he"
            className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10"
          >
            Đặt lịch tư vấn
          </Link>
        </div>
      </section>
    </div>
  );
}
