"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { CheckCircle2, CalendarCheck2 } from "lucide-react";
import { COMPLETED_PROJECTS } from "@/data/catalog";
import { useBooking } from "./BookingProvider";

const FILTER_TAGS = ["Tất cả", "VinFast VF3", "Phim cách nhiệt", "Công nghệ", "Độ đèn", "Detailing"];

export function ProjectsGallery() {
  const { openBooking } = useBooking();
  const [selectedTag, setSelectedTag] = useState("Tất cả");

  const filtered = useMemo(() => {
    if (selectedTag === "Tất cả") return COMPLETED_PROJECTS;
    return COMPLETED_PROJECTS.filter(
      (p) =>
        p.carModel.toLowerCase().includes(selectedTag.toLowerCase()) ||
        p.categoryTag.toLowerCase().includes(selectedTag.toLowerCase()) ||
        p.title.toLowerCase().includes(selectedTag.toLowerCase())
    );
  }, [selectedTag]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {FILTER_TAGS.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => setSelectedTag(tag)}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
              selectedTag === tag
                ? "bg-[#e11d2e] text-white"
                : "border border-white/10 bg-[#141720] text-slate-300 hover:text-white"
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <article
            key={project.slug}
            className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#141720] transition hover:border-[#e11d2e]/50"
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090a0d] via-transparent to-transparent" />
              <span className="absolute top-3 left-3 rounded-md bg-black/75 px-2.5 py-1 text-[10px] font-bold text-[#eab308] uppercase">
                {project.carModel}
              </span>
            </div>

            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-center justify-between text-[11px] text-slate-400">
                <span className="font-bold text-[#e11d2e]">{project.categoryTag}</span>
                <span>{project.dateLabel}</span>
              </div>

              <h2 className="mt-2 text-base font-extrabold text-white">
                {project.title}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                {project.summary}
              </p>

              <ul className="mt-4 space-y-1.5 border-t border-white/5 pt-3">
                {project.upgrades.map((u) => (
                  <li key={u} className="flex items-start gap-2 text-xs text-slate-200">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                    <span>{u}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => openBooking(`Tư vấn gói tương tự: ${project.title}`)}
                className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl border border-[#e11d2e]/40 bg-[#e11d2e]/15 py-2.5 text-xs font-bold text-white transition hover:bg-[#e11d2e]"
              >
                <CalendarCheck2 className="h-3.5 w-3.5" />
                Tư vấn cấu hình tương tự cho xe mình
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
