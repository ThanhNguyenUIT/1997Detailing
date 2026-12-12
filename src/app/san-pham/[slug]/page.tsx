import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, ShieldCheck, MapPin } from "lucide-react";
import { CATEGORIES, PRODUCTS } from "@/data/catalog";
import { SITE_INFO } from "@/data/site";
import { ProductVisual } from "@/components/ProductVisual";
import { ProductDetailActions } from "@/components/ProductDetailClient";
import { ProductCard } from "@/components/ProductCard";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);
  if (!product) return { title: "Không tìm thấy sản phẩm" };
  return {
    title: product.name,
    description: product.shortDesc,
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);
  if (!product) notFound();

  const category = CATEGORIES.find((c) => c.id === product.category);
  const related = PRODUCTS.filter(
    (p) => p.category === product.category && p.slug !== product.slug
  ).slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-8 sm:px-6">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
        <Link href="/" className="hover:text-white">
          Trang chủ
        </Link>
        <span>/</span>
        <Link href="/san-pham" className="hover:text-white">
          Sản phẩm
        </Link>
        {category && (
          <>
            <span>/</span>
            <Link
              href={`/san-pham?category=${category.id}`}
              className="hover:text-white"
            >
              {category.name}
            </Link>
          </>
        )}
        <span>/</span>
        <span className="text-slate-200">{product.name}</span>
      </nav>

      {/* Product Main Box */}
      <section className="grid gap-8 rounded-3xl border border-white/10 bg-[#111318] p-5 sm:p-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-white/10">
            <ProductVisual
              visual={product.visual}
              brand={product.brand}
              title={product.name}
              photo={product.photo}
              className="aspect-square"
            />
          </div>
        </div>

        <div className="flex flex-col justify-between space-y-6 lg:col-span-7">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-full bg-[#e11d2e]/15 px-3 py-1 text-xs font-extrabold text-[#f87171]">
                {product.brand}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-400">
                <ShieldCheck className="h-3.5 w-3.5" />
                {product.warranty}
              </span>
              <span className="rounded-full bg-amber-500/15 px-3 py-1 text-xs font-bold text-[#eab308]">
                {product.promoTag}
              </span>
            </div>

            <h1 className="font-display text-2xl font-black leading-snug text-white sm:text-3xl">
              {product.name}
            </h1>

            <div className="flex items-baseline gap-3 border-y border-white/10 py-4">
              <span className="text-xs font-semibold text-slate-400">
                Giá tham khảo trọn gói:
              </span>
              <span className="font-display text-3xl font-black text-[#eab308]">
                {product.priceLabel}
              </span>
            </div>

            <p className="text-sm leading-relaxed text-slate-300">
              {product.shortDesc}
            </p>

            {/* Highlights */}
            <div className="space-y-2">
              <h2 className="text-xs font-extrabold tracking-wider text-white uppercase">
                Điểm nổi bật khi lắp đặt tại 1997 Detailing
              </h2>
              <ul className="space-y-2">
                {product.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-slate-200"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Technical Specs */}
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0c0e13]">
              <div className="border-b border-white/10 px-4 py-2.5 text-xs font-extrabold tracking-wider text-white uppercase">
                Thông số kỹ thuật cơ bản
              </div>
              <dl className="divide-y divide-white/5 text-xs">
                {product.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="grid grid-cols-3 gap-3 px-4 py-2.5"
                  >
                    <dt className="font-medium text-slate-400">{spec.label}</dt>
                    <dd className="col-span-2 font-bold text-slate-100">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="space-y-3 border-t border-white/10 pt-4">
            <ProductDetailActions productName={product.name} />
            <p className="flex items-center gap-1.5 text-xs text-slate-400">
              <MapPin className="h-3.5 w-3.5 text-[#e11d2e]" />
              Lắp đặt trực tiếp tại: {SITE_INFO.address}
            </p>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-black text-white">
              Sản phẩm cùng danh mục
            </h2>
            <Link
              href={`/san-pham?category=${product.category}`}
              className="inline-flex items-center gap-1 text-xs font-bold text-[#eab308] hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Xem tất cả {category?.name}
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <ProductCard key={item.slug} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
