import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2, Clock, Sparkles } from "lucide-react";
import { SERVICES } from "@/data/catalog";
import { ServiceBookingButton } from "@/components/ServiceBookingButton";

export const metadata: Metadata = {
  title: "Dịch vụ chăm sóc & nâng cấp xe",
  description:
    "Dịch vụ chăm sóc xe chuyên nghiệp tại 1997 Detailing Phan Rang: Nâng cấp VinFast VF3, Dán PPF, Phủ Ceramic 9H, Phim cách nhiệt 3M/LLumar, Độ đèn Bi-LED, Phủ gầm & Car Audio.",
};

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-10 sm:px-6">
      <div className="space-y-3">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e11d2e]/15 px-3 py-1 text-xs font-extrabold tracking-widest text-[#fca5a5] uppercase">
          <Sparkles className="h-3.5 w-3.5 text-[#e11d2e]" />
          Quy trình chuẩn Studio
        </span>
        <h1 className="font-display text-3xl font-black text-white sm:text-4xl">
          Dịch vụ chăm sóc &amp; nâng cấp xe chuyên nghiệp
        </h1>
        <p className="max-w-2xl text-sm text-slate-300">
          Mỗi hạng mục tại 1997 Detailing đều có quy trình kiểm tra – thi công – nghiệm thu rõ ràng, sử dụng vật tư chính hãng và giữ nguyên độ an toàn điện theo tiêu chuẩn nhà sản xuất.
        </p>
      </div>

      <div className="grid gap-6">
        {SERVICES.map((service, index) => (
          <article
            key={service.slug}
            id={service.slug}
            className="scroll-mt-28 overflow-hidden rounded-3xl border border-white/10 bg-[#111318] transition hover:border-[#e11d2e]/40"
          >
            <div className="grid lg:grid-cols-12">
              <div className="relative min-h-[220px] lg:col-span-4">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090a0d] via-transparent to-transparent" />
                <span className="absolute top-4 left-4 rounded-lg bg-[#e11d2e] px-3 py-1 text-xs font-bold text-white">
                  0{index + 1} • {service.badge}
                </span>
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-8">
                <div className="space-y-4">
                  <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:gap-6">
                    <div className="min-w-0 flex-1">
                      <h2 className="font-display text-xl font-black text-white sm:text-2xl">
                        {service.title}
                      </h2>
                      <p className="mt-1 text-sm font-medium text-[#eab308]">
                        {service.subtitle}
                      </p>
                    </div>

                    <div className="flex shrink-0 flex-col sm:items-end sm:text-right">
                      <span className="text-xs text-slate-400">Chi phí dự kiến</span>
                      <span className="text-lg font-black text-white">
                        {service.priceFrom}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-slate-300">
                    {service.description}
                  </p>

                  <div className="grid gap-2.5 pt-1 sm:grid-cols-2">
                    {service.steps.map((step, i) => (
                      <div
                        key={step}
                        className="flex items-start gap-2.5 rounded-xl border border-white/5 bg-[#171b24] p-3 text-xs text-slate-200"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                        <span>
                          <strong className="text-white">Bước {i + 1}: </strong>
                          {step}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400">
                    <Clock className="h-4 w-4 text-[#eab308]" />
                    Thời gian thi công dự kiến: <strong className="text-white">{service.duration}</strong>
                  </span>

                  <ServiceBookingButton serviceTitle={service.title} />
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
