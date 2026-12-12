"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { MoveHorizontal, Sparkles } from "lucide-react";

export function BeforeAfterSlider() {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(4, Math.min(96, raw)));
  };

  return (
    <div className="space-y-4">
      <div
        ref={containerRef}
        onPointerDown={(e) => {
          draggingRef.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          updateFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (!draggingRef.current) return;
          updateFromClientX(e.clientX);
        }}
        onPointerUp={() => {
          draggingRef.current = false;
        }}
        onPointerCancel={() => {
          draggingRef.current = false;
        }}
        role="slider"
        tabIndex={0}
        aria-label="Thanh trượt so sánh trước và sau hiệu chỉnh sơn phủ Ceramic"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") setPosition((p) => Math.max(4, p - 5));
          if (e.key === "ArrowRight") setPosition((p) => Math.min(96, p + 5));
        }}
        className="relative aspect-[4/3] w-full cursor-ew-resize overflow-hidden rounded-2xl border border-white/15 bg-[#0d0f14] select-none shadow-2xl"
      >
        {/* AFTER Image (Full Layer Underneath) */}
        <Image
          src="/images/after-detailing.jpg"
          alt="Bề mặt sơn xe sau khi hiệu chỉnh và phủ Ceramic 9H tại 1997 Detailing"
          fill
          sizes="(max-width: 1024px) 100vw, 60vw"
          className="pointer-events-none object-cover"
          draggable={false}
        />

        {/* BEFORE Image (Clipped Left Layer) */}
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <Image
            src="/images/before-detailing.jpg"
            alt="Bề mặt sơn xe trước khi đánh bóng với nhiều quầng xước mạng nhện"
            fill
            sizes="(max-width: 1024px) 100vw, 60vw"
            className="object-cover"
            draggable={false}
          />
        </div>

        {/* Labels */}
        <span className="pointer-events-none absolute top-4 left-4 rounded-lg border border-white/20 bg-black/75 px-3 py-1 text-xs font-extrabold tracking-wider text-slate-200 uppercase backdrop-blur-md">
          Trước hiệu chỉnh
        </span>
        <span className="pointer-events-none absolute top-4 right-4 inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/40 bg-emerald-950/80 px-3 py-1 text-xs font-extrabold tracking-wider text-emerald-300 uppercase backdrop-blur-md">
          <Sparkles className="h-3.5 w-3.5" />
          Sau phủ Ceramic 9H
        </span>

        {/* Divider & Knob */}
        <div
          className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_12px_rgba(255,255,255,0.85)]"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#e11d2e] text-white shadow-xl">
            <MoveHorizontal className="h-5 w-5" />
          </div>
        </div>
      </div>

      {/* Quick Preset Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
        <span>Kéo thanh trượt qua lại để xem sự khác biệt bề mặt sơn</span>
        <div className="flex items-center gap-2">
          {[
            { label: "Xem Trước", val: 85 },
            { label: "50 / 50", val: 50 },
            { label: "Xem Sau", val: 15 },
          ].map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => setPosition(preset.val)}
              className="rounded-lg border border-white/10 bg-[#141720] px-3 py-1 font-semibold text-slate-200 transition hover:border-[#e11d2e] hover:text-white"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
