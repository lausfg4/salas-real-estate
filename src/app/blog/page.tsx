"use client";

import { useState } from "react";
import { blogPosts } from "@/data/properties";
import { useLanguage } from "@/context/LanguageContext";
import { Button } from "@/components/ui/button";

export default function BlogPage() {
  const { locale, t } = useLanguage();
  const [selectedCat, setSelectedCat] = useState("all");

  const categories = [
    { id: "all", label: t.blogPage.all },
    { id: "Inversión", label: locale === "es" ? "Inversión" : "Investment" },
    { id: "Compradores", label: locale === "es" ? "Compradores" : "Buyers" },
    { id: "Propietarios", label: locale === "es" ? "Propietarios" : "Owners" },
  ];

  const filtered =
    selectedCat === "all"
      ? blogPosts
      : blogPosts.filter((p) => p.categoryEs === selectedCat);

  const featured = filtered[0] || blogPosts[0];

  return (
    <div>
      <section className="bg-cream border-b border-warm-border py-16 md:py-20">
        <div className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-20 flex flex-col gap-5">
          <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-champagne">
            {locale === "es" ? "Notas editoriales" : "Editorial notes"}
          </span>
          <h1 className="font-serif font-medium text-4xl md:text-5xl lg:text-[54px] text-emerald-deep leading-[1.08] tracking-[-0.02em]">
            {t.blogPage.title}
          </h1>
          <p className="text-base md:text-lg text-stone-muted max-w-2xl leading-relaxed">
            {t.blogPage.subtitle}
          </p>
          <div className="flex flex-wrap gap-2.5 pt-2">
            {categories.map((cat) => (
              <Button
                key={cat.id}
                type="button"
                size="sm"
                variant={selectedCat === cat.id ? "default" : "outline"}
                onClick={() => setSelectedCat(cat.id)}
              >
                {cat.label}
              </Button>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-20 py-16 md:py-24 flex flex-col gap-16">
        {/* Featured Article */}
        <article className="group grid grid-cols-1 lg:grid-cols-12 bg-ivory border border-warm-border rounded-[2px] overflow-hidden">
          <div className="lg:col-span-6 min-h-[300px] lg:min-h-[400px] bg-emerald-deep overflow-hidden">
            <img
              src="/images/penthouse.jpg"
              alt={locale === "es" ? featured.titleEs : featured.titleEn}
              className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
            />
          </div>
          <div className="lg:col-span-6 p-8 md:p-12 lg:p-14 flex flex-col justify-center gap-4">
            <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-champagne">
              {locale === "es" ? featured.categoryEs : featured.categoryEn}
            </span>
            <h2 className="font-serif font-medium text-2xl md:text-3xl lg:text-[34px] text-emerald-deep leading-[1.15] tracking-[-0.015em]">
              {locale === "es" ? featured.titleEs : featured.titleEn}
            </h2>
            <p className="text-sm md:text-base text-stone-muted leading-relaxed">
              {locale === "es" ? featured.summaryEs : featured.summaryEn}
            </p>
            <span className="text-xs font-medium text-stone-muted tabular-nums pt-2">
              {locale === "es" ? featured.readTimeEs : featured.readTimeEn}
            </span>
          </div>
        </article>

        {/* Editorial Index */}
        <div className="flex flex-col border-b border-warm-border">
          {filtered.map((post) => (
            <article
              key={post.slug}
              className="py-8 border-t border-warm-border grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-center transition-colors hover:bg-cream/45 px-2 -mx-2 rounded-[2px]"
            >
              <span className="md:col-span-2 text-[11px] font-medium uppercase tracking-[0.12em] text-champagne">
                {locale === "es" ? post.categoryEs : post.categoryEn}
              </span>
              <div className="md:col-span-8 flex flex-col gap-1.5">
                <h3 className="font-serif font-medium text-xl md:text-2xl text-charcoal tracking-[-0.01em]">
                  {locale === "es" ? post.titleEs : post.titleEn}
                </h3>
                <p className="text-sm text-stone-muted leading-relaxed">
                  {locale === "es" ? post.summaryEs : post.summaryEn}
                </p>
              </div>
              <span className="md:col-span-2 md:text-right text-xs font-medium text-stone-muted tabular-nums">
                {locale === "es" ? post.readTimeEs : post.readTimeEn}
              </span>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
