"use client";

import React, { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, RotateCcw } from "lucide-react";
import { CATEGORIES, PRODUCTS, type CategoryId } from "@/data/catalog";
import { PARTNER_BRANDS } from "@/data/site";
import { ProductCard } from "./ProductCard";

type SortMode = "default" | "price-asc" | "price-desc";

export function CatalogBrowser() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const category = (searchParams.get("category") as CategoryId | null) ?? "all";
  const brand = searchParams.get("brand") ?? "Tất cả";
  const urlQuery = searchParams.get("q") ?? "";

  const [sortMode, setSortMode] = useState<SortMode>("default");
  const [draftQuery, setDraftQuery] = useState<{ base: string; value: string }>({
    base: urlQuery,
    value: urlQuery,
  });

  const query = draftQuery.base === urlQuery ? draftQuery.value : urlQuery;

  const updateParams = (updates: {
    category?: CategoryId | "all";
    brand?: string;
    q?: string;
  }) => {
    const next = new URLSearchParams(searchParams.toString());

    if (updates.category !== undefined) {
      if (updates.category === "all") next.delete("category");
      else next.set("category", updates.category);
    }

    if (updates.brand !== undefined) {
      if (updates.brand === "Tất cả") next.delete("brand");
      else next.set("brand", updates.brand);
    }

    if (updates.q !== undefined) {
      if (!updates.q.trim()) next.delete("q");
      else next.set("q", updates.q.trim());
    }

    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const availableBrands = useMemo(() => {
    if (category === "all") {
      return ["Tất cả", ...Array.from(new Set(PRODUCTS.map((p) => p.brand)))];
    }
    const catMeta = CATEGORIES.find((c) => c.id === category);
    return ["Tất cả", ...(catMeta?.brands ?? [])];
  }, [category]);

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = PRODUCTS.filter((product) => {
      if (category !== "all" && product.category !== category) return false;
      if (
        brand !== "Tất cả" &&
        product.brand.toLowerCase() !== brand.toLowerCase()
      ) {
        return false;
      }
      if (q) {
        const hit =
          product.name.toLowerCase().includes(q) ||
          product.brand.toLowerCase().includes(q) ||
          product.shortDesc.toLowerCase().includes(q);
        if (!hit) return false;
      }
      return true;
    });

    if (sortMode === "price-asc") {
      return [...list].sort(
        (a, b) => (a.price ?? 999999999) - (b.price ?? 999999999)
      );
    }
    if (sortMode === "price-desc") {
      return [...list].sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
    }
    return list;
  }, [category, brand, query, sortMode]);

  const resetFilters = () => {
    setDraftQuery({ base: "", value: "" });
    setSortMode("default");
    router.replace(pathname, { scroll: false });
  };

  return (
    <div className="space-y-8">
      {/* Control Panel */}
      <div className="space-y-4 rounded-2xl border border-white/10 bg-[#111318] p-5 sm:p-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          {/* Search box */}
          <div className="relative flex-1 max-w-lg">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                const nextVal = e.target.value;
                setDraftQuery({ base: urlQuery, value: nextVal });
              }}
              placeholder="Tìm tên sản phẩm, thương hiệu (3M, X-Light, Bravigo, VF3...)"
              className="w-full rounded-xl border border-white/10 bg-[#090a0d] py-2.5 pr-4 pl-10 text-sm text-white placeholder:text-slate-500 focus:border-[#e11d2e] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <SlidersHorizontal className="h-4 w-4 text-[#e11d2e]" />
              <span>Sắp xếp:</span>
              <select
                value={sortMode}
                onChange={(e) => setSortMode(e.target.value as SortMode)}
                className="rounded-xl border border-white/10 bg-[#090a0d] px-3 py-2 text-xs font-semibold text-white focus:border-[#e11d2e] focus:outline-none"
              >
                <option value="default">Nổi bật mặc định</option>
                <option value="price-asc">Giá thấp đến cao</option>
                <option value="price-desc">Giá cao đến thấp</option>
              </select>
            </div>

            {(category !== "all" || brand !== "Tất cả" || query) && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 px-3 py-2 text-xs font-semibold text-slate-300 transition hover:border-[#e11d2e] hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Đặt lại bộ lọc
              </button>
            )}
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 border-t border-white/10 pt-4">
          <button
            type="button"
            onClick={() => updateParams({ category: "all", brand: "Tất cả" })}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
              category === "all"
                ? "bg-[#e11d2e] text-white"
                : "border border-white/10 bg-[#171b24] text-slate-300 hover:text-white"
            }`}
          >
            Tất cả ({PRODUCTS.length})
          </button>

          {CATEGORIES.map((cat) => {
            const count = PRODUCTS.filter((p) => p.category === cat.id).length;
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => updateParams({ category: cat.id, brand: "Tất cả" })}
                className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                  active
                    ? "bg-[#e11d2e] text-white"
                    : "border border-white/10 bg-[#171b24] text-slate-300 hover:text-white"
                }`}
              >
                {cat.name} ({count})
              </button>
            );
          })}
        </div>

        {/* Brand Filter Chips */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-xs font-semibold text-slate-400">Thương hiệu:</span>
          {availableBrands.map((b) => (
            <button
              key={b}
              type="button"
              onClick={() => updateParams({ brand: b })}
              className={`rounded-lg px-3 py-1 text-xs font-semibold transition ${
                brand.toLowerCase() === b.toLowerCase()
                  ? "bg-white text-[#090a0d]"
                  : "bg-white/5 text-slate-300 hover:bg-white/10"
              }`}
            >
              {b}
            </button>
          ))}
        </div>
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between text-xs text-slate-400">
        <span>
          Hiển thị <strong className="text-white">{filteredProducts.length}</strong> sản phẩm phù hợp
        </span>
        <span className="hidden sm:inline">
          Đối tác chính thức: {PARTNER_BRANDS.slice(0, 6).map((b) => b.name).join(" • ")}
        </span>
      </div>

      {/* Product Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-white/10 bg-[#111318] p-12 text-center">
          <p className="text-base font-bold text-white">
            Không tìm thấy sản phẩm khớp với bộ lọc hiện tại
          </p>
          <p className="mt-2 text-sm text-slate-400">
            Hãy thử xóa bớt bộ lọc hoặc gọi trực tiếp kỹ thuật viên để kiểm tra hàng sẵn tại xưởng.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 rounded-xl bg-[#e11d2e] px-5 py-2.5 text-xs font-bold text-white"
          >
            Xem toàn bộ sản phẩm
          </button>
        </div>
      )}
    </div>
  );
}
