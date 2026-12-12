import type { Metadata } from "next";
import { ProjectsGallery } from "@/components/ProjectsGallery";

export const metadata: Metadata = {
  title: "Xe đã thi công",
  description:
    "Hình ảnh các dòng xe đã nâng cấp thực tế tại 1997 Detailing Ninh Thuận: VinFast VF3, Mazda 2, Toyota Yaris Cross, Ford EcoSport, độ đèn Bi-LED và phủ Ceramic.",
};

export default function CompletedProjectsPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6">
      <div className="space-y-2">
        <span className="text-xs font-bold tracking-widest text-[#e11d2e] uppercase">
          Hồ sơ nâng cấp thực tế
        </span>
        <h1 className="font-display text-3xl font-black text-white sm:text-4xl">
          Xe đã thi công tại 1997 Detailing
        </h1>
        <p className="max-w-2xl text-sm text-slate-400">
          Tổng hợp các cấu hình nâng cấp được khách hàng tại Phan Rang – Ninh Thuận tin chọn và hoàn thiện trực tiếp tại xưởng.
        </p>
      </div>

      <ProjectsGallery />
    </div>
  );
}
