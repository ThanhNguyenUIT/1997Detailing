import Image from "next/image";
import type { VisualStyle } from "@/data/catalog";

interface ProductVisualProps {
  visual: VisualStyle;
  brand: string;
  title: string;
  photo?: string;
  className?: string;
}

export function ProductVisual({
  visual,
  brand,
  title,
  photo,
  className = "aspect-[4/3]",
}: ProductVisualProps) {
  if (photo) {
    return (
      <div
        className={`relative overflow-hidden bg-[#0e1015] ${className}`}
      >
        <Image
          src={photo}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090a0d]/80 via-transparent to-black/20" />
        <span className="absolute top-3 left-3 rounded-md border border-white/15 bg-black/70 px-2.5 py-1 text-[10px] font-bold tracking-wider text-white uppercase backdrop-blur-md">
          {brand}
        </span>
      </div>
    );
  }

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden carbon-mesh border-b border-white/5 ${className}`}
    >
      {/* Subtle studio glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(225,29,46,0.16),transparent_65%)]" />

      {/* Brand pill */}
      <span className="absolute top-3 left-3 z-10 rounded-md border border-white/15 bg-black/75 px-2.5 py-1 text-[10px] font-bold tracking-wider text-white uppercase backdrop-blur-md">
        {brand}
      </span>

      {/* Precision Hardware Vector Illustration */}
      <div className="relative z-10 flex h-full w-full items-center justify-center p-6 transition-transform duration-500 group-hover:scale-105">
        {visual === "film" && (
          <svg viewBox="0 0 240 160" className="h-full w-full max-w-[200px]" aria-hidden="true">
            <defs>
              <linearGradient id="filmGlass" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.32" />
                <stop offset="50%" stopColor="#0f172a" stopOpacity="0.88" />
                <stop offset="100%" stopColor="#e11d2e" stopOpacity="0.25" />
              </linearGradient>
            </defs>
            {/* Layered optical glass panes */}
            <polygon points="35,120 95,35 205,35 160,120" fill="url(#filmGlass)" stroke="#64748b" strokeWidth="1.5" />
            <polygon points="48,132 108,47 215,47 170,132" fill="rgba(15,23,42,0.75)" stroke="#e11d2e" strokeWidth="1.6" />
            {/* Heat rays bouncing off */}
            <path d="M30 46 L72 68 M22 66 L64 88" stroke="#f59e0b" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M72 68 L48 82 M64 88 L40 102" stroke="#f59e0b" strokeWidth="2" strokeDasharray="3 3" strokeLinecap="round" />
            <text x="134" y="92" textAnchor="middle" fill="#f8fafc" fontSize="14" fontWeight="800">
              IR 99% • UV 99.9%
            </text>
            <text x="134" y="110" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontWeight="600">
              OPTICAL NANO CERAMIC
            </text>
          </svg>
        )}

        {visual === "biled" && (
          <svg viewBox="0 0 240 160" className="h-full w-full max-w-[200px]" aria-hidden="true">
            <circle cx="120" cy="80" r="54" fill="#111318" stroke="#334155" strokeWidth="2" />
            <circle cx="120" cy="80" r="44" fill="#090a0d" stroke="#e11d2e" strokeWidth="3" />
            <circle cx="120" cy="80" r="32" fill="radial-gradient(#38bdf8, #0f172a)" stroke="#38bdf8" strokeWidth="1.8" />
            <ellipse cx="110" cy="68" rx="12" ry="7" fill="rgba(255,255,255,0.35)" transform="rotate(-25 110 68)" />
            <path d="M36 80 H64 M176 80 H204" stroke="#f8fafc" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
            <text x="120" y="148" textAnchor="middle" fill="#cbd5e1" fontSize="9.5" fontWeight="700">
              BI-LED PROJECTOR OPTICS
            </text>
          </svg>
        )}

        {visual === "screen" && (
          <svg viewBox="0 0 240 160" className="h-full w-full max-w-[210px]" aria-hidden="true">
            <rect x="24" y="28" width="192" height="104" rx="10" fill="#0b0d12" stroke="#475569" strokeWidth="2.5" />
            <rect x="31" y="35" width="178" height="90" rx="6" fill="#131926" />
            {/* Split 360 & nav UI */}
            <rect x="37" y="42" width="76" height="76" rx="5" fill="#090d16" stroke="#334155" strokeWidth="1" />
            <ellipse cx="75" cy="80" rx="14" ry="26" fill="#e11d2e" opacity="0.85" />
            <ellipse cx="75" cy="80" rx="26" ry="34" fill="none" stroke="#38bdf8" strokeWidth="1.2" strokeDasharray="4 3" />
            <rect x="120" y="42" width="82" height="36" rx="5" fill="#1e293b" />
            <path d="M132 64 Q152 48 175 62 T194 52" fill="none" stroke="#22c55e" strokeWidth="2.4" />
            <rect x="120" y="84" width="82" height="34" rx="5" fill="#1e293b" />
            <text x="161" y="104" textAnchor="middle" fill="#f8fafc" fontSize="10" fontWeight="700">
              2K QLED • 360°
            </text>
          </svg>
        )}

        {visual === "dashcam" && (
          <svg viewBox="0 0 240 160" className="h-full w-full max-w-[200px]" aria-hidden="true">
            <rect x="48" y="46" width="144" height="64" rx="14" fill="#171b24" stroke="#475569" strokeWidth="2" />
            <circle cx="95" cy="78" r="24" fill="#090a0d" stroke="#e11d2e" strokeWidth="2.5" />
            <circle cx="95" cy="78" r="14" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.5" />
            <circle cx="89" cy="72" r="4" fill="rgba(255,255,255,0.45)" />
            <rect x="132" y="60" width="46" height="36" rx="5" fill="#0b0d12" stroke="#334155" />
            <circle cx="144" cy="71" r="3" fill="#e11d2e" />
            <text x="158" y="75" fill="#f8fafc" fontSize="9" fontWeight="800">REC</text>
            <text x="155" y="88" textAnchor="middle" fill="#38bdf8" fontSize="9" fontWeight="700">4K HDR</text>
            <text x="120" y="136" textAnchor="middle" fill="#cbd5e1" fontSize="9.5" fontWeight="700">
              DUAL CAM • AI ADAS
            </text>
          </svg>
        )}

        {visual === "box" && (
          <svg viewBox="0 0 240 160" className="h-full w-full max-w-[200px]" aria-hidden="true">
            <rect x="46" y="38" width="148" height="86" rx="16" fill="#151923" stroke="#475569" strokeWidth="2" />
            <rect x="58" y="50" width="124" height="62" rx="10" fill="#0c0e14" stroke="#e11d2e" strokeWidth="1.5" />
            <path d="M84 81 H156" stroke="#334155" strokeWidth="1.2" />
            <circle cx="120" cy="81" r="14" fill="#e11d2e" opacity="0.2" />
            <text x="120" y="74" textAnchor="middle" fill="#f8fafc" fontSize="12" fontWeight="800">
              AI BOX CARPLAY
            </text>
            <text x="120" y="96" textAnchor="middle" fill="#eab308" fontSize="9.5" fontWeight="700">
              SNAPDRAGON • PLUG &amp; PLAY
            </text>
          </svg>
        )}

        {visual === "audio" && (
          <svg viewBox="0 0 240 160" className="h-full w-full max-w-[200px]" aria-hidden="true">
            {/* Woofer + Tweeter */}
            <circle cx="95" cy="82" r="46" fill="#141821" stroke="#475569" strokeWidth="2" />
            <circle cx="95" cy="82" r="36" fill="#090a0d" stroke="#eab308" strokeWidth="2.5" strokeDasharray="6 3" />
            <circle cx="95" cy="82" r="16" fill="#1f2430" stroke="#e11d2e" strokeWidth="2" />
            <circle cx="172" cy="60" r="24" fill="#141821" stroke="#475569" strokeWidth="1.8" />
            <circle cx="172" cy="60" r="12" fill="#e11d2e" opacity="0.85" />
            {/* Sound waves */}
            <path d="M160 105 Q176 112 192 105 M154 116 Q176 126 198 116" fill="none" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
            <text x="172" y="140" textAnchor="middle" fill="#cbd5e1" fontSize="9" fontWeight="700">
              HI-RES DSP AUDIO
            </text>
          </svg>
        )}

        {(visual === "accessory" || visual === "ppf") && (
          <svg viewBox="0 0 240 160" className="h-full w-full max-w-[200px]" aria-hidden="true">
            <rect x="44" y="34" width="152" height="92" rx="14" fill="#131722" stroke="#475569" strokeWidth="1.8" />
            {/* 4 TPMS wheel pressure nodes */}
            <rect x="64" y="48" width="44" height="24" rx="5" fill="#0b0d12" stroke="#22c55e" strokeWidth="1.4" />
            <rect x="132" y="48" width="44" height="24" rx="5" fill="#0b0d12" stroke="#22c55e" strokeWidth="1.4" />
            <rect x="64" y="88" width="44" height="24" rx="5" fill="#0b0d12" stroke="#22c55e" strokeWidth="1.4" />
            <rect x="132" y="88" width="44" height="24" rx="5" fill="#0b0d12" stroke="#e11d2e" strokeWidth="1.4" />
            <text x="86" y="64" textAnchor="middle" fill="#f8fafc" fontSize="9.5" fontWeight="700">2.3 BAR</text>
            <text x="154" y="64" textAnchor="middle" fill="#f8fafc" fontSize="9.5" fontWeight="700">2.3 BAR</text>
            <text x="86" y="104" textAnchor="middle" fill="#f8fafc" fontSize="9.5" fontWeight="700">2.3 BAR</text>
            <text x="154" y="104" textAnchor="middle" fill="#f87171" fontSize="9.5" fontWeight="700">2.4 BAR</text>
            <text x="120" y="144" textAnchor="middle" fill="#cbd5e1" fontSize="9" fontWeight="700">
              ACCESSORIES &amp; CARE
            </text>
          </svg>
        )}
      </div>
    </div>
  );
}
