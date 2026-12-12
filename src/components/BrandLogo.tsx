import Link from "next/link";

interface BrandLogoProps {
  compact?: boolean;
}

export function BrandLogo({ compact = false }: BrandLogoProps) {
  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-3 focus:outline-none"
      aria-label="1997 Detailing & Accessories - Trang chủ"
    >
      {/* Shield + Emblem inspired by 1997 Detailing storefront */}
      <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-gradient-to-br from-[#1b1f2a] via-[#0e1015] to-[#08090c] shadow-[0_0_24px_rgba(225,29,46,0.28)] transition-transform duration-300 group-hover:scale-105">
        <svg
          viewBox="0 0 48 48"
          className="h-9 w-9"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M24 3L42 10V23C42 33.8 34.2 41.9 24 45C13.8 41.9 6 33.8 6 23V10L24 3Z"
            fill="#12141B"
            stroke="#E11D2E"
            strokeWidth="2.2"
          />
          <path
            d="M11 16.5H37"
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="1.2"
          />
          <text
            x="24"
            y="28"
            textAnchor="middle"
            fill="#E11D2E"
            fontSize="13.5"
            fontWeight="900"
            fontStyle="italic"
            fontFamily="system-ui, sans-serif"
          >
            1997
          </text>
          <circle cx="24" cy="36.5" r="3" fill="#E11D2E" />
          <path
            d="M24 34.4L24.6 36.1H26.4L24.9 37.1L25.5 38.8L24 37.8L22.5 38.8L23.1 37.1L21.6 36.1H23.4L24 34.4Z"
            fill="#FACC15"
          />
        </svg>
      </div>

      <div className="flex flex-col leading-none">
        <div className="flex items-baseline gap-1.5">
          <span className="font-display text-xl sm:text-2xl font-black italic tracking-tight text-[#e11d2e] drop-shadow-[0_2px_10px_rgba(225,29,46,0.35)]">
            1997
          </span>
          <span className="font-display text-base sm:text-lg font-extrabold tracking-wide text-white">
            DETAILING
          </span>
        </div>
        {!compact && (
          <span className="mt-1 text-[9px] font-semibold tracking-[0.12em] whitespace-nowrap text-slate-400 uppercase sm:text-[10px] sm:tracking-[0.2em]">
            Car Audio &amp; Accessories<span className="hidden sm:inline"> • Ninh Thuận</span>
          </span>
        )}
      </div>
    </Link>
  );
}

export function FacebookIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M22 12.06C22 6.504 17.523 2 12 2S2 6.504 2 12.06c0 5.022 3.657 9.184 8.438 9.94v-7.03H7.898v-2.91h2.54V9.845c0-2.522 1.492-3.915 3.777-3.915 1.094 0 2.238.196 2.238.196v2.476h-1.26c-1.243 0-1.63.775-1.63 1.57v1.888h2.773l-.443 2.91h-2.33V22c4.78-.756 8.437-4.918 8.437-9.94Z" />
    </svg>
  );
}
