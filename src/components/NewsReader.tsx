"use client";

import { useState } from "react";
import Image from "next/image";
import { Clock, ChevronDown, ChevronUp } from "lucide-react";
import { ARTICLES } from "@/data/catalog";

export function NewsReader() {
  const [expandedSlug, setExpandedSlug] = useState<string | null>(
    ARTICLES[0]?.slug ?? null
  );

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {ARTICLES.map((article) => {
        const isOpen = expandedSlug === article.slug;
        return (
          <article
            key={article.slug}
            className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#111318]"
          >
            <div className="relative aspect-[16/9] overflow-hidden">
              <Image
                src={article.image}
                alt={article.title}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111318] via-transparent to-transparent" />
              <span className="absolute top-3 left-3 rounded-md bg-[#e11d2e] px-2.5 py-1 text-[10px] font-bold text-white uppercase">
                {article.category}
              </span>
            </div>

            <div className="flex flex-1 flex-col p-6">
              <div className="flex items-center gap-3 text-xs text-slate-400">
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-[#eab308]" />
                  {article.readTime}
                </span>
                <span>•</span>
                <span>{article.date}</span>
              </div>

              <h2 className="mt-2 font-display text-xl font-black text-white">
                {article.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {article.excerpt}
              </p>

              {isOpen && (
                <div className="mt-4 space-y-3 border-t border-white/10 pt-4 text-sm leading-relaxed text-slate-300">
                  {article.content.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>
              )}

              <button
                type="button"
                onClick={() => setExpandedSlug(isOpen ? null : article.slug)}
                className="mt-5 inline-flex items-center gap-1.5 self-start rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold text-white transition hover:border-[#e11d2e]"
              >
                {isOpen ? (
                  <>
                    Thu gọn bài viết
                    <ChevronUp className="h-4 w-4" />
                  </>
                ) : (
                  <>
                    Đọc bài viết đầy đủ
                    <ChevronDown className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>
          </article>
        );
      })}
    </div>
  );
}
