"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Search,
  PhoneCall,
  MapPin,
  Clock,
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  CalendarCheck2,
} from "lucide-react";
import { NAV_ITEMS, SITE_INFO } from "@/data/site";
import { CATEGORIES, PRODUCTS, SERVICES } from "@/data/catalog";
import { BrandLogo } from "./BrandLogo";
import { useBooking } from "./BookingProvider";

export function Navbar() {
  const pathname = usePathname();
  const { openBooking } = useBooking();

  const [openOnPath, setOpenOnPath] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  const mobileOpen = openOnPath === pathname;

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) {
        setOpenOnPath(null);
      }
    };
    const onClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setSearchFocused(false);
      }
    };
    window.addEventListener("resize", onResize);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("resize", onResize);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return { products: [], services: [] };
    const products = PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q)
    ).slice(0, 5);
    const services = SERVICES.filter(
      (s) =>
        s.title.toLowerCase().includes(q) || s.subtitle.toLowerCase().includes(q)
    ).slice(0, 3);
    return { products, services };
  }, [searchQuery]);

  const hasResults =
    searchResults.products.length > 0 || searchResults.services.length > 0;

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#090a0d]/92 backdrop-blur-xl">
      {/* Top Info Ribbon */}
      <div className="hidden border-b border-white/5 bg-[#050608] text-xs text-slate-300 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 sm:px-6">
          <div className="flex items-center gap-5">
            <a
              href={SITE_INFO.mapsQueryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-white"
            >
              <MapPin className="h-3.5 w-3.5 text-[#e11d2e]" />
              <span>{SITE_INFO.address}</span>
            </a>
            <span className="inline-flex items-center gap-1.5 text-slate-400">
              <Clock className="h-3.5 w-3.5 text-[#eab308]" />
              <span>{SITE_INFO.hours}</span>
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-400">
              ★ {SITE_INFO.ratingSummary}
            </span>
            <a
              href={SITE_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-slate-300 transition hover:text-[#e11d2e]"
            >
              Fanpage 1997 Detailing
            </a>
          </div>
        </div>
      </div>

      {/* Main Header Row */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <BrandLogo />

        {/* Live Global Search */}
        <div ref={searchRef} className="relative hidden flex-1 max-w-md lg:block">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onFocus={() => setSearchFocused(true)}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setSearchFocused(true);
              }}
              placeholder="Tìm phim 3M, Bi-LED, màn hình VF3, Helix..."
              className="w-full rounded-xl border border-white/10 bg-[#141720] py-2.5 pr-4 pl-10 text-sm text-white placeholder:text-slate-500 transition focus:border-[#e11d2e] focus:bg-[#191d28] focus:outline-none"
              aria-label="Tìm kiếm sản phẩm và dịch vụ"
            />
          </div>

          {searchFocused && searchQuery.trim().length > 0 && (
            <div className="absolute top-full right-0 left-0 mt-2 overflow-hidden rounded-2xl border border-white/15 bg-[#12151e] shadow-2xl">
              {hasResults ? (
                <div className="max-h-96 overflow-y-auto p-2">
                  {searchResults.products.length > 0 && (
                    <div className="mb-2">
                      <p className="px-3 py-1.5 text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                        Sản phẩm phù hợp
                      </p>
                      {searchResults.products.map((product) => (
                        <Link
                          key={product.slug}
                          href={`/san-pham/${product.slug}`}
                          onClick={() => setSearchFocused(false)}
                          className="flex items-center justify-between gap-3 rounded-xl px-3 py-2 text-sm transition hover:bg-white/5"
                        >
                          <div className="min-w-0">
                            <p className="truncate font-semibold text-white">
                              {product.name}
                            </p>
                            <p className="text-xs text-slate-400">{product.brand}</p>
                          </div>
                          <span className="shrink-0 text-xs font-bold text-[#eab308]">
                            {product.priceLabel}
                          </span>
                        </Link>
                      ))}
                    </div>
                  )}

                  {searchResults.services.length > 0 && (
                    <div>
                      <p className="px-3 py-1.5 text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                        Dịch vụ tại xưởng
                      </p>
                      {searchResults.services.map((service) => (
                        <Link
                          key={service.slug}
                          href={`/dich-vu#${service.slug}`}
                          onClick={() => setSearchFocused(false)}
                          className="flex items-center justify-between gap-3 rounded-xl px-3 py-2 text-sm transition hover:bg-white/5"
                        >
                          <p className="truncate font-medium text-slate-200">
                            {service.title}
                          </p>
                          <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#e11d2e]" />
                        </Link>
                      ))}
                    </div>
                  )}

                  <Link
                    href={`/san-pham?q=${encodeURIComponent(searchQuery)}`}
                    onClick={() => setSearchFocused(false)}
                    className="mt-1 flex items-center justify-center gap-1.5 rounded-xl border-t border-white/10 py-2.5 text-xs font-bold text-[#e11d2e] transition hover:bg-white/5"
                  >
                    Xem tất cả kết quả cho &ldquo;{searchQuery}&rdquo;
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ) : (
                <div className="p-4 text-center text-xs text-slate-400">
                  Không tìm thấy sản phẩm khớp với &ldquo;{searchQuery}&rdquo;. Thử từ khóa khác như{" "}
                  <span className="text-white">3M, Bi-LED, VF3, Focal</span>.
                </div>
              )}
            </div>
          )}
        </div>

        {/* Hotline + Quick Booking CTA */}
        <div className="flex items-center gap-2.5">
          <a
            href={`tel:${SITE_INFO.hotlinePrimaryRaw}`}
            className="hidden items-center gap-2.5 rounded-xl border border-white/10 bg-[#141720] px-3.5 py-2 transition hover:border-[#e11d2e]/50 sm:flex"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#e11d2e]/15 text-[#e11d2e]">
              <PhoneCall className="h-4 w-4" />
            </span>
            <div className="leading-tight">
              <span className="block text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                Hotline / Zalo
              </span>
              <span className="text-sm font-extrabold text-white">
                {SITE_INFO.hotlinePrimary}
              </span>
            </div>
          </a>

          <button
            type="button"
            onClick={() => openBooking("Đặt lịch thi công & tư vấn nâng cấp xe")}
            className="hidden items-center gap-1.5 rounded-xl bg-[#e11d2e] px-4 py-2.5 text-xs font-bold text-white shadow-lg shadow-[#e11d2e]/25 transition hover:bg-[#f43f5e] md:inline-flex"
          >
            <CalendarCheck2 className="h-4 w-4" />
            Đặt lịch ngay
          </button>

          <button
            type="button"
            onClick={() => setOpenOnPath((prev) => (prev === pathname ? null : pathname))}
            className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-[#141720] p-2.5 text-white transition hover:border-white/25 lg:hidden"
            aria-label={mobileOpen ? "Đóng menu" : "Mở menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Desktop Navigation Strip */}
      <nav
        aria-label="Menu chính"
        className="hidden border-t border-white/5 bg-[#0e1015] lg:block"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6">
          <ul className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              if (item.href === "/san-pham") {
                return (
                  <li key={item.href} className="group relative">
                    <Link
                      href={item.href}
                      className={`inline-flex items-center gap-1.5 px-4 py-3 text-sm font-semibold transition ${
                        isActive
                          ? "text-[#e11d2e]"
                          : "text-slate-200 hover:text-white"
                      }`}
                    >
                      {item.label}
                      <ChevronDown className="h-3.5 w-3.5 text-slate-400 transition group-hover:rotate-180" />
                    </Link>

                    {/* Clean Mega Dropdown */}
                    <div className="pointer-events-none invisible absolute top-full left-0 z-50 w-72 translate-y-1 rounded-2xl border border-white/15 bg-[#12151e] p-2 opacity-0 shadow-2xl transition-all duration-200 group-hover:pointer-events-auto group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                      {CATEGORIES.map((cat) => (
                        <Link
                          key={cat.id}
                          href={`/san-pham?category=${cat.id}`}
                          className="flex flex-col rounded-xl px-3.5 py-2.5 transition hover:bg-white/5"
                        >
                          <span className="text-sm font-bold text-white">
                            {cat.name}
                          </span>
                          <span className="text-[11px] text-slate-400">
                            {cat.brands.join(" • ")}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </li>
                );
              }

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`relative inline-flex items-center px-4 py-3 text-sm font-semibold transition ${
                      isActive
                        ? "text-[#e11d2e]"
                        : "text-slate-200 hover:text-white"
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span className="absolute right-4 bottom-0 left-4 h-0.5 rounded-full bg-[#e11d2e]" />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-3 text-xs text-slate-400">
            <span>Xưởng kỹ thuật:</span>
            <a
              href={`tel:${SITE_INFO.hotlineSecondaryRaw}`}
              className="font-bold text-[#eab308] hover:underline"
            >
              {SITE_INFO.hotlineSecondary}
            </a>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#0d0f14] px-4 py-4 lg:hidden">
          <div className="relative mb-4">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm sản phẩm, dịch vụ..."
              className="w-full rounded-xl border border-white/10 bg-[#141720] py-2.5 pr-4 pl-10 text-sm text-white placeholder:text-slate-500 focus:border-[#e11d2e] focus:outline-none"
            />
          </div>

          <ul className="space-y-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpenOnPath(null)}
                  className={`block rounded-xl px-3.5 py-2.5 text-sm font-semibold ${
                    pathname === item.href
                      ? "bg-[#e11d2e]/15 text-[#e11d2e]"
                      : "text-slate-200 hover:bg-white/5"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-4 border-t border-white/10 pt-4">
            <p className="mb-2 px-1 text-[11px] font-bold tracking-wider text-slate-400 uppercase">
              Danh mục nhanh
            </p>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/san-pham?category=${cat.id}`}
                  onClick={() => setOpenOnPath(null)}
                  className="rounded-lg border border-white/10 bg-[#161922] px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-[#e11d2e]"
                >
                  {cat.shortName}
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <a
              href={`tel:${SITE_INFO.hotlinePrimaryRaw}`}
              className="flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-[#161922] py-2.5 text-xs font-bold text-white"
            >
              <PhoneCall className="h-3.5 w-3.5 text-[#e11d2e]" />
              {SITE_INFO.hotlinePrimary}
            </a>
            <button
              type="button"
              onClick={() => {
                setOpenOnPath(null);
                openBooking();
              }}
              className="flex items-center justify-center gap-1.5 rounded-xl bg-[#e11d2e] py-2.5 text-xs font-bold text-white"
            >
              <CalendarCheck2 className="h-3.5 w-3.5" />
              Đặt lịch ngay
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
