"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  ShieldCheck,
  MapPin,
  Wrench,
  Headphones,
  Sparkles,
  Sun,
  Lightbulb,
  Monitor,
  Video,
  Cpu,
  Volume2,
  Package,
  LayoutGrid,
  Layers,
  CheckCircle2,
  PhoneCall,
} from "lucide-react";
import {
  HERO_SLIDES,
  PARTNER_BRANDS,
  SITE_INFO,
  TRUST_PILLARS,
} from "@/data/site";
import {
  CATEGORIES,
  COMPLETED_PROJECTS,
  PRODUCTS,
  SERVICES,
  type CategoryId,
} from "@/data/catalog";
import { ProductCard } from "./ProductCard";
import { BeforeAfterSlider } from "./BeforeAfterSlider";
import { ConsultationForm } from "./ConsultationForm";
import { useBooking } from "./BookingProvider";

function CategoryIcon({ id }: { id: CategoryId }) {
  const cls = "h-4 w-4 text-[#e11d2e] shrink-0";
  switch (id) {
    case "phim-cach-nhiet":
      return <Sun className={cls} />;
    case "den-tang-sang":
      return <Lightbulb className={cls} />;
    case "man-hinh-android":
      return <Monitor className={cls} />;
    case "camera-hanh-trinh":
      return <Video className={cls} />;
    case "android-box":
      return <Cpu className={cls} />;
    case "am-thanh-o-to":
      return <Volume2 className={cls} />;
    case "phu-kien":
      return <Package className={cls} />;
  }
}

function PillarIcon({ name }: { name: string }) {
  const cls = "h-6 w-6 text-[#e11d2e]";
  switch (name) {
    case "MapPin":
      return <MapPin className={cls} />;
    case "ShieldCheck":
      return <ShieldCheck className={cls} />;
    case "Wrench":
      return <Wrench className={cls} />;
    default:
      return <Headphones className={cls} />;
  }
}

export function HomeShowcase() {
  const { openBooking } = useBooking();
  const [slideIdx, setSlideIdx] = useState(0);
  const [activeCategory, setActiveCategory] = useState<CategoryId>("phim-cach-nhiet");
  const [activeBrand, setActiveBrand] = useState<string>("Tất cả");
  const [expandAllCategories, setExpandAllCategories] = useState(false);

  // Auto advance hero carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[slideIdx];
  const currentCategoryMeta = useMemo(
    () => CATEGORIES.find((c) => c.id === activeCategory) ?? CATEGORIES[0],
    [activeCategory]
  );

  const featuredProducts = useMemo(
    () => PRODUCTS.filter((p) => p.featured).slice(0, 6),
    []
  );

  const activeCategoryProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      if (p.category !== activeCategory) return false;
      if (activeBrand !== "Tất cả" && p.brand.toLowerCase() !== activeBrand.toLowerCase()) {
        return false;
      }
      return true;
    });
  }, [activeCategory, activeBrand]);

  const jumpToCategory = (catId: CategoryId) => {
    setActiveCategory(catId);
    setActiveBrand("Tất cả");
    setExpandAllCategories(false);
    const el = document.getElementById("kham-pha-san-pham");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const quickAccessoryTiles = [
    {
      title: "Phim Cách Nhiệt 3M & LLumar",
      sub: "Chống nóng nắng gió Phan Rang",
      href: "/san-pham?category=phim-cach-nhiet",
      tag: "3M / LLumar",
    },
    {
      title: "Độ Đèn Bi-LED & Bi Gầm",
      sub: "X-Light • GTR • Titan • Henvvei",
      href: "/san-pham?category=den-tang-sang",
      tag: "Ánh sáng",
    },
    {
      title: "Màn Hình Android & 360",
      sub: "Bravigo • ICAR • Zestech • GBA VF3",
      href: "/san-pham?category=man-hinh-android",
      tag: "Công nghệ",
    },
    {
      title: "Camera Hành Trình 4K",
      sub: "Vietmap • 70mai • Utour ADAS",
      href: "/san-pham?category=camera-hanh-trinh",
      tag: "An toàn",
    },
    {
      title: "Car Audio Focal – Helix",
      sub: "Loa phân tần • Sub gầm • DSP",
      href: "/san-pham?category=am-thanh-o-to",
      tag: "Hi-Res",
    },
    {
      title: "Phụ Kiện VF3 & Voltronic",
      sub: "TPMS ICAR • Mâm Lenso • Dầu nhớt Đức",
      href: "/san-pham?category=phu-kien",
      tag: "Đồ chơi xe",
    },
  ];

  return (
    <div className="space-y-16 pb-16">
      {/* 1. HERO COMMAND GRID (Sidebar Danh mục + Hero Carousel) */}
      <section className="mx-auto max-w-7xl px-4 pt-6 sm:px-6">
        <div className="grid gap-5 lg:grid-cols-12">
          {/* Left Category Sidebar */}
          <aside className="hidden overflow-hidden rounded-2xl border border-white/10 bg-[#111318] lg:col-span-3 lg:flex lg:flex-col">
            <div className="flex items-center justify-between border-b border-white/10 bg-gradient-to-r from-[#e11d2e] to-[#b91c1c] px-4 py-3.5">
              <span className="text-xs font-extrabold tracking-wider text-white uppercase">
                Danh mục sản phẩm
              </span>
              <span className="rounded bg-black/25 px-2 py-0.5 text-[10px] font-bold text-white">
                7 nhóm
              </span>
            </div>

            <div className="flex flex-1 flex-col divide-y divide-white/5 p-2">
              {CATEGORIES.map((cat) => {
                const count = PRODUCTS.filter((p) => p.category === cat.id).length;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => jumpToCategory(cat.id)}
                    className="group flex items-center justify-between rounded-xl px-3 py-3 text-left transition hover:bg-white/5"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <CategoryIcon id={cat.id} />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-slate-100 group-hover:text-white">
                          {cat.name}
                        </p>
                        <p className="truncate text-[11px] text-slate-400">
                          {cat.brands.slice(0, 3).join(" • ")}
                        </p>
                      </div>
                    </div>
                    <span className="ml-2 shrink-0 rounded-md bg-white/5 px-2 py-0.5 text-[11px] font-bold text-slate-300 group-hover:bg-[#e11d2e]/20 group-hover:text-[#f87171]">
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <Link
              href="/san-pham"
              className="m-2 flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#171b24] py-2.5 text-xs font-bold text-white transition hover:border-[#e11d2e] hover:text-[#f87171]"
            >
              Xem toàn bộ kho sản phẩm
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </aside>

          {/* Right Hero Carousel */}
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#101217] lg:col-span-9">
            <div className="relative min-h-[430px] sm:min-h-[480px]">
              <Image
                src={currentSlide.image}
                alt={currentSlide.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 75vw"
                className="object-cover transition-opacity duration-700"
              />
              {/* Dark cinematic gradient scrim for flawless contrast */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#090a0d]/95 via-[#090a0d]/78 to-[#090a0d]/30" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090a0d] via-transparent to-transparent" />

              <div className="relative z-10 flex h-full min-h-[430px] sm:min-h-[480px] flex-col justify-between p-6 sm:p-10">
                <div className="max-w-2xl space-y-4">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#e11d2e]/40 bg-[#e11d2e]/15 px-3.5 py-1 text-[11px] font-extrabold tracking-widest text-[#fca5a5] uppercase backdrop-blur-md">
                    <Sparkles className="h-3.5 w-3.5 text-[#e11d2e]" />
                    {currentSlide.badge}
                  </span>

                  <h1 className="font-display text-2xl font-black leading-tight tracking-tight text-white sm:text-4xl lg:text-[42px]">
                    {currentSlide.title}
                  </h1>

                  <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
                    {currentSlide.subtitle}
                  </p>

                  <ul className="space-y-1.5 pt-1">
                    {currentSlide.highlights.map((hl) => (
                      <li
                        key={hl}
                        className="flex items-center gap-2 text-xs font-medium text-slate-200 sm:text-sm"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#eab308]" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center gap-3 pt-3">
                    <button
                      type="button"
                      onClick={() => openBooking(currentSlide.title)}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#e11d2e] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-[#e11d2e]/30 transition hover:bg-[#f43f5e]"
                    >
                      {currentSlide.ctaPrimary.label}
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <Link
                      href={currentSlide.ctaSecondary.href}
                      className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-black/50 px-5 py-3 text-sm font-bold text-white backdrop-blur-md transition hover:border-white/40 hover:bg-white/10"
                    >
                      {currentSlide.ctaSecondary.label}
                    </Link>
                  </div>
                </div>

                {/* Slide Controls & Dots */}
                <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/10 pt-4">
                  <div className="flex items-center gap-2">
                    {HERO_SLIDES.map((s, idx) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setSlideIdx(idx)}
                        className={`h-2 rounded-full transition-all ${
                          idx === slideIdx
                            ? "w-8 bg-[#e11d2e]"
                            : "w-2 bg-white/30 hover:bg-white/60"
                        }`}
                        aria-label={`Chuyển slide ${idx + 1}: ${s.title}`}
                      />
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setSlideIdx(
                          (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
                        )
                      }
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-black/50 text-white transition hover:border-[#e11d2e]"
                      aria-label="Slide trước"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length)
                      }
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-black/50 text-white transition hover:border-[#e11d2e]"
                      aria-label="Slide tiếp theo"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PARTNER BRANDS STRIP */}
      <section className="border-y border-white/10 bg-[#0d0f15] py-5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-3 flex items-center justify-between gap-3">
            <p className="text-[11px] font-bold tracking-widest text-slate-400 uppercase">
              Thương hiệu phân phối &amp; thi công chính hãng tại 1997 Detailing
            </p>
            <Link
              href="/san-pham"
              className="shrink-0 whitespace-nowrap text-xs font-semibold text-[#e11d2e] hover:underline"
            >
              Lọc theo hãng →
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-6 lg:grid-cols-9">
            {PARTNER_BRANDS.slice(0, 9).map((brand) => (
              <Link
                key={brand.slug}
                href={`/san-pham?brand=${encodeURIComponent(brand.slug)}`}
                className="group flex flex-col items-center justify-center rounded-xl border border-white/10 bg-[#141720] px-1.5 py-2.5 text-center sm:px-3 transition hover:border-[#e11d2e]/50 hover:bg-[#191d28]"
              >
                <span className="font-display text-xs font-black tracking-wide text-white group-hover:text-[#f87171] sm:text-sm">
                  {brand.name}
                </span>
                <span className="mt-0.5 text-[10px] text-slate-400">
                  {brand.origin}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. TWIN BENTO GRIDS: DỊCH VỤ CHĂM SÓC XE & PHỤ KIỆN ĐỒ CHƠI XE */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Left: Dịch vụ chăm sóc xe */}
          <div className="rounded-2xl border border-white/10 bg-[#111318] p-5 sm:p-6">
            <div className="mb-5 flex items-center justify-between gap-3 border-b border-white/10 pb-3.5">
              <div>
                <span className="text-[11px] font-bold tracking-widest text-[#e11d2e] uppercase">
                  Workshop Studio
                </span>
                <h2 className="font-display text-xl font-extrabold text-white">
                  Dịch vụ chăm sóc &amp; nâng cấp xe
                </h2>
              </div>
              <Link
                href="/dich-vu"
                className="shrink-0 rounded-lg border border-white/15 px-3 py-1.5 text-xs font-bold text-slate-200 transition hover:border-[#e11d2e] hover:text-white"
              >
                Xem thêm →
              </Link>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {SERVICES.slice(0, 6).map((service) => (
                <Link
                  key={service.slug}
                  href={`/dich-vu#${service.slug}`}
                  className="group relative overflow-hidden rounded-xl border border-white/10 bg-[#161922] transition hover:border-[#e11d2e]/50"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 25vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#090a0d] via-[#090a0d]/45 to-transparent" />
                    <span className="absolute top-2.5 left-2.5 rounded-md bg-[#e11d2e]/90 px-2 py-0.5 text-[10px] font-bold text-white">
                      {service.badge}
                    </span>
                  </div>
                  <div className="p-3.5">
                    <h3 className="line-clamp-2 text-sm font-bold text-white group-hover:text-[#f87171]">
                      {service.title}
                    </h3>
                    <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400">
                      <span>{service.duration}</span>
                      <span className="font-bold text-[#eab308]">
                        {service.priceFrom}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Right: Phụ kiện đồ chơi xe — dính theo khi cuộn để cân bố cục */}
          <div className="rounded-2xl border border-white/10 bg-[#111318] p-5 sm:p-6 lg:sticky lg:top-32 lg:self-start">
            <div className="mb-5 flex items-center justify-between gap-3 border-b border-white/10 pb-3.5">
              <div>
                <span className="text-[11px] font-bold tracking-widest text-[#eab308] uppercase">
                  Chính hãng 100%
                </span>
                <h2 className="font-display text-xl font-extrabold text-white">
                  Phụ kiện &amp; Đồ chơi công nghệ
                </h2>
              </div>
              <Link
                href="/san-pham"
                className="shrink-0 rounded-lg border border-white/15 px-3 py-1.5 text-xs font-bold text-slate-200 transition hover:border-[#e11d2e] hover:text-white"
              >
                Kho sản phẩm →
              </Link>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {quickAccessoryTiles.map((tile) => (
                <Link
                  key={tile.title}
                  href={tile.href}
                  className="group flex flex-col justify-between rounded-xl border border-white/10 bg-gradient-to-br from-[#171b24] to-[#111318] p-4 transition hover:-translate-y-0.5 hover:border-[#e11d2e]/50"
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-md border border-white/10 bg-white/5 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-[#eab308] uppercase">
                      {tile.tag}
                    </span>
                    <ArrowRight className="h-4 w-4 text-slate-500 transition group-hover:translate-x-0.5 group-hover:text-[#e11d2e]" />
                  </div>
                  <div className="mt-5">
                    <h3 className="text-base font-extrabold text-white group-hover:text-[#f87171]">
                      {tile.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-400">{tile.sub}</p>
                  </div>
                </Link>
              ))}
            </div>

            <div className="mt-4 flex flex-col items-start justify-between gap-3 rounded-xl border border-[#e11d2e]/25 bg-[#e11d2e]/10 p-4 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-bold text-white">
                  Cần tư vấn combo theo đúng đời xe của bạn?
                </p>
                <p className="text-[11px] text-slate-300">
                  Kỹ thuật viên 1997 Detailing kiểm tra giắc zin &amp; báo giá trọn gói.
                </p>
              </div>
              <button
                type="button"
                onClick={() => openBooking("Tư vấn combo phụ kiện theo dòng xe")}
                className="shrink-0 rounded-lg bg-[#e11d2e] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#f43f5e]"
              >
                Tư vấn ngay
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SẢN PHẨM ĐỘC QUYỀN / NỔI BẬT */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold tracking-widest text-[#e11d2e] uppercase">
              Lựa chọn hàng đầu tại Phan Rang
            </span>
            <h2 className="font-display mt-1 text-2xl font-black text-white sm:text-3xl">
              Sản phẩm nổi bật – Bảo hành chính hãng
            </h2>
          </div>
          <Link
            href="/san-pham"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#eab308] hover:underline"
          >
            Xem tất cả {PRODUCTS.length} sản phẩm
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProducts.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>

      {/* 5. SMART 7-CATEGORY EXPLORER (All 7 Auto365 categories cleanly organized!) */}
      <section id="kham-pha-san-pham" className="mx-auto max-w-7xl scroll-mt-28 px-4 sm:px-6">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold tracking-widest text-[#eab308] uppercase">
              7 Danh mục chủ lực
            </span>
            <h2 className="font-display mt-1 text-2xl font-black text-white sm:text-3xl">
              Khám phá sản phẩm theo từng nhóm
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setExpandAllCategories((prev) => !prev)}
            className="inline-flex items-center gap-2 self-start rounded-xl border border-white/15 bg-[#141720] px-4 py-2 text-xs font-bold text-slate-200 transition hover:border-[#e11d2e] hover:text-white"
          >
            {expandAllCategories ? (
              <>
                <Layers className="h-4 w-4 text-[#e11d2e]" />
                Chuyển về dạng Tab gọn
              </>
            ) : (
              <>
                <LayoutGrid className="h-4 w-4 text-[#e11d2e]" />
                Hiển thị cả 7 danh mục cùng lúc
              </>
            )}
          </button>
        </div>

        {!expandAllCategories ? (
          <div className="rounded-2xl border border-white/10 bg-[#111318] p-4 sm:p-6">
            {/* 7 Category Tabs */}
            <div className="flex gap-2 overflow-x-auto pb-3">
              {CATEGORIES.map((cat) => {
                const isSelected = cat.id === activeCategory;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setActiveCategory(cat.id);
                      setActiveBrand("Tất cả");
                    }}
                    className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition ${
                      isSelected
                        ? "bg-[#e11d2e] text-white shadow-lg shadow-[#e11d2e]/25"
                        : "border border-white/10 bg-[#171b24] text-slate-300 hover:border-white/25 hover:text-white"
                    }`}
                  >
                    {cat.name}
                  </button>
                );
              })}
            </div>

            {/* Brand Sub-filters */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-y border-white/10 py-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-slate-400">Hãng:</span>
                {["Tất cả", ...currentCategoryMeta.brands].map((brand) => {
                  const selected = activeBrand === brand;
                  return (
                    <button
                      key={brand}
                      type="button"
                      onClick={() => setActiveBrand(brand)}
                      className={`rounded-lg px-3 py-1 text-xs font-semibold transition ${
                        selected
                          ? "bg-white text-[#090a0d]"
                          : "bg-white/5 text-slate-300 hover:bg-white/10"
                      }`}
                    >
                      {brand}
                    </button>
                  );
                })}
              </div>

              <Link
                href={`/san-pham?category=${activeCategory}`}
                className="text-xs font-bold text-[#eab308] hover:underline"
              >
                Mở trang {currentCategoryMeta.name} →
              </Link>
            </div>

            {/* Category Promo Banner + Product Grid */}
            <div className="mt-6 grid gap-5 lg:grid-cols-12">
              <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-gradient-to-b from-[#1a1d27] to-[#0f1117] p-6 lg:col-span-3">
                <div>
                  <span className="inline-block rounded-md bg-[#e11d2e]/20 px-2.5 py-1 text-[10px] font-extrabold tracking-widest text-[#f87171] uppercase">
                    {currentCategoryMeta.name}
                  </span>
                  <h3 className="font-display mt-3 text-xl font-black text-white">
                    {currentCategoryMeta.promoTitle}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">
                    {currentCategoryMeta.promoHighlight}
                  </p>
                  <p className="mt-3 text-xs text-slate-400">
                    {currentCategoryMeta.tagline}
                  </p>
                </div>

                <div className="mt-6 space-y-2.5 border-t border-white/10 pt-4">
                  <button
                    type="button"
                    onClick={() =>
                      openBooking(`Tư vấn nhóm ${currentCategoryMeta.name}`)
                    }
                    className="w-full rounded-xl bg-[#e11d2e] py-2.5 text-xs font-bold text-white transition hover:bg-[#f43f5e]"
                  >
                    Nhận báo giá theo dòng xe
                  </button>
                  <a
                    href={`tel:${SITE_INFO.hotlinePrimaryRaw}`}
                    className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-white/15 py-2.5 text-xs font-bold text-slate-200 transition hover:border-white/30"
                  >
                    <PhoneCall className="h-3.5 w-3.5 text-[#eab308]" />
                    {SITE_INFO.hotlinePrimary}
                  </a>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-9 lg:grid-cols-3">
                {activeCategoryProducts.map((product) => (
                  <ProductCard key={product.slug} product={product} />
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            {CATEGORIES.map((cat) => {
              const items = PRODUCTS.filter((p) => p.category === cat.id);
              return (
                <div
                  key={cat.id}
                  className="rounded-2xl border border-white/10 bg-[#111318] p-5 sm:p-6"
                >
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
                    <div>
                      <h3 className="font-display text-lg font-extrabold text-white">
                        {cat.name}
                      </h3>
                      <p className="text-xs text-slate-400">{cat.tagline}</p>
                    </div>
                    <Link
                      href={`/san-pham?category=${cat.id}`}
                      className="text-xs font-bold text-[#eab308] hover:underline"
                    >
                      Xem chi tiết ({items.length}) →
                    </Link>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {items.map((product) => (
                      <ProductCard key={product.slug} product={product} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* 6. 4 GIÁ TRỊ CAM KẾT (Trust / Why-Us Strip) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-2xl border border-white/10 bg-[#111318] p-5 transition hover:border-[#e11d2e]/40"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-[#e11d2e]/30 bg-[#e11d2e]/10">
                <PillarIcon name={pillar.icon} />
              </div>
              <h3 className="text-base font-extrabold text-white">
                {pillar.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. XE ĐÃ THI CÔNG TẠI 1997 DETAILING */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold tracking-widest text-[#e11d2e] uppercase">
              Thực tế tại xưởng Phan Rang
            </span>
            <h2 className="font-display mt-1 text-2xl font-black text-white sm:text-3xl">
              Xe đã thi công tại 1997 Detailing
            </h2>
          </div>
          <Link
            href="/xe-thi-cong"
            className="text-sm font-bold text-[#eab308] hover:underline"
          >
            Xem toàn bộ dự án →
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {COMPLETED_PROJECTS.map((project) => (
            <article
              key={project.slug}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-[#141720] transition hover:border-[#e11d2e]/50"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090a0d] via-transparent to-transparent" />
                <span className="absolute top-3 left-3 rounded-md bg-black/75 px-2.5 py-1 text-[10px] font-bold text-[#eab308] uppercase backdrop-blur">
                  {project.carModel}
                </span>
              </div>
              <div className="p-5">
                <p className="text-[11px] font-semibold text-[#e11d2e]">
                  {project.categoryTag}
                </p>
                <h3 className="mt-1 line-clamp-2 text-base font-bold text-white">
                  {project.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-400">
                  {project.summary}
                </p>
                <ul className="mt-3 space-y-1 border-t border-white/5 pt-3">
                  {project.upgrades.slice(0, 2).map((u) => (
                    <li
                      key={u}
                      className="flex items-center gap-1.5 text-[11px] text-slate-300"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                      <span className="truncate">{u}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 8. TRƯỚC VÀ SAU HIỆU CHỈNH SƠN / CERAMIC (Interactive Slider) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-8 rounded-3xl border border-white/10 bg-[#111318] p-6 sm:p-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e11d2e]/15 px-3 py-1 text-[11px] font-extrabold tracking-widest text-[#fca5a5] uppercase">
              <Sparkles className="h-3.5 w-3.5 text-[#e11d2e]" />
              Trước &amp; Sau Chăm Sóc Xe
            </span>
            <h2 className="font-display text-2xl font-black text-white sm:text-3xl">
              Hiệu chỉnh sơn xóa xước xoáy &amp; Phủ Ceramic 9H
            </h2>
            <p className="text-sm leading-relaxed text-slate-300">
              Dưới ánh đèn soi xước chuyên dụng tại 1997 Detailing, mọi vết quầng xoáy mạng nhện, ố nước và vết xước dăm do rửa xe sai cách được xử lý triệt để trước khi khóa bóng bằng lớp Ceramic 9H.
            </p>
            <ul className="space-y-2 text-xs text-slate-200">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Kiểm tra độ dày sơn trước và trong suốt quá trình đánh bóng
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Tạo hiệu ứng lá sen chống bám nước và tia UV vùng biển
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Bảo dưỡng định kỳ tại 121 Trần Quang Diệu, Phan Rang
              </li>
            </ul>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => openBooking("Đánh bóng hiệu chỉnh sơn & Phủ Ceramic 9H")}
                className="inline-flex items-center gap-2 rounded-xl bg-[#e11d2e] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#f43f5e]"
              >
                Đặt lịch soi sơn miễn phí
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <BeforeAfterSlider />
          </div>
        </div>
      </section>

      {/* 9. ĐĂNG KÝ NHẬN TƯ VẤN & BÁO GIÁ */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-start gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <span className="text-xs font-bold tracking-widest text-[#e11d2e] uppercase">
              Nhận ưu đãi &amp; Đặt lịch xưởng
            </span>
            <h2 className="font-display text-2xl font-black text-white sm:text-3xl">
              Đăng ký tư vấn nâng cấp xe cùng 1997 Detailing
            </h2>
            <p className="text-sm leading-relaxed text-slate-300">
              Để lại dòng xe và hạng mục bạn đang quan tâm. Đội ngũ kỹ thuật của chúng tôi sẽ tư vấn giải pháp tối ưu chi phí, giữ zin an toàn và báo giá minh bạch nhất.
            </p>

            <div className="space-y-3 rounded-2xl border border-white/10 bg-[#111318] p-5 text-xs text-slate-300">
              <p className="font-bold text-white">Thông tin xưởng trực tiếp:</p>
              <p>📍 {SITE_INFO.address}</p>
              <p>
                📞 Hotline chính:{" "}
                <a
                  href={`tel:${SITE_INFO.hotlinePrimaryRaw}`}
                  className="font-bold text-[#eab308]"
                >
                  {SITE_INFO.hotlinePrimary}
                </a>{" "}
                • Xưởng:{" "}
                <a
                  href={`tel:${SITE_INFO.hotlineSecondaryRaw}`}
                  className="font-bold text-white"
                >
                  {SITE_INFO.hotlineSecondary}
                </a>
              </p>
              <p>✉️ {SITE_INFO.email}</p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ConsultationForm />
          </div>
        </div>
      </section>
    </div>
  );
}
