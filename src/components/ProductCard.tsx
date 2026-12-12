"use client";

import Link from "next/link";
import { ShieldCheck, ArrowUpRight, MessageSquarePlus } from "lucide-react";
import type { Product } from "@/data/catalog";
import { ProductVisual } from "./ProductVisual";
import { useBooking } from "./BookingProvider";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { openBooking } = useBooking();

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#141720] transition-all duration-300 hover:-translate-y-1 hover:border-[#e11d2e]/50 hover:shadow-[0_16px_40px_rgba(0,0,0,0.45)]">
      <Link href={`/san-pham/${product.slug}`} className="block">
        <ProductVisual
          visual={product.visual}
          brand={product.brand}
          title={product.name}
          photo={product.photo}
        />
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-400">
            <ShieldCheck className="h-3 w-3" />
            {product.warranty}
          </span>
        </div>

        <Link
          href={`/san-pham/${product.slug}`}
          className="line-clamp-2 text-sm font-bold leading-snug text-white transition-colors group-hover:text-[#f87171] min-h-[2.5rem]"
        >
          {product.name}
        </Link>

        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-400">
          {product.shortDesc}
        </p>

        <div className="mt-auto pt-4">
          <div className="mb-3 flex items-baseline justify-between border-t border-white/5 pt-3">
            <span className="text-[11px] font-medium text-slate-400">Giá tham khảo</span>
            <span
              className={`text-base font-extrabold tracking-tight ${
                product.price === null ? "text-[#eab308]" : "text-white"
              }`}
            >
              {product.priceLabel}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => openBooking(product.name)}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#e11d2e] px-3 py-2 text-xs font-bold text-white transition hover:bg-[#f43f5e]"
            >
              <MessageSquarePlus className="h-3.5 w-3.5" />
              Báo giá lắp đặt
            </button>
            <Link
              href={`/san-pham/${product.slug}`}
              className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 p-2 text-slate-300 transition hover:border-white/25 hover:bg-white/10 hover:text-white"
              aria-label={`Xem chi tiết ${product.name}`}
              title="Xem thông số chi tiết"
            >
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
