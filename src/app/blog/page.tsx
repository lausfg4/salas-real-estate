"use client";

import { useState } from "react";
import { blogPosts } from "@/data/properties";
import { useLanguage } from "@/context/LanguageContext";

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
      <section className="bg-cream border-b border-warm-border py-14 md:py-16">
        <div className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-20 flex flex-col gap-5">
          <h1 className="font-serif font-bold text-4xl md:text-5xl text-emerald-deep">
            {t.blogPage.title}
          </h1>
          <p className="text-base text-stone-muted max-w-2xl">{t.blogPage.subtitle}</p>
          <div className="flex flex-wrap gap-2.5 pt-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCat(cat.id)}
                className={`px-4 py-2 text-xs font-semibold rounded-[2px] cursor-pointer transition-colors ${
                  selectedCat === cat.id
                    ? "bg-emerald-brand text-white"
                    : "bg-white border border-warm-border text-charcoal hover:border-emerald-brand"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-20 py-14 md:py-16 flex flex-col gap-12">
        {/* Featured Article */}
        <article className="grid grid-cols-1 lg:grid-cols-12 bg-white border border-warm-border overflow-hidden">
          <div className="lg:col-span-6 min-h-[280px] bg-emerald-deep">
            <img
              src="/images/penthouse.jpg"
              alt={featured.titleEs}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-6 p-8 md:p-12 flex flex-col justify-center gap-4">
            <span className="text-xs font-semibold text-champagne">
              {locale === "es" ? featured.categoryEs : featured.categoryEn}
            </span>
            <h2 className="font-serif font-bold text-2xl md:text-3xl text-emerald-deep">
              {locale === "es" ? featured.titleEs : featured.titleEn}
            </h2>
            <p className="text-sm md:text-base text-stone-muted leading-relaxed">
              {locale === "es" ? featured.summaryEs : featured.summaryEn}
            </p>
            <span className="text-xs text-stone-muted">
              {locale === "es" ? featured.readTimeEs : featured.readTimeEn}
            </span>
          </div>
        </article>

        {/* Editorial Index */}
        <div className="flex flex-col">
          {filtered.map((post) => (
            <article
              key={post.slug}
              className="py-7 border-t border-warm-border grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-center"
            >
              <span className="md:col-span-2 text-xs font-semibold text-champagne">
                {locale === "es" ? post.categoryEs : post.categoryEn}
              </span>
              <div className="md:col-span-8 flex flex-col gap-1">
                <h3 className="font-serif font-semibold text-xl text-charcoal">
                  {locale === "es" ? post.titleEs : post.titleEn}
                </h3>
                <p className="text-sm text-stone-muted">
                  {locale === "es" ? post.summaryEs : post.summaryEn}
                </p>
              </div>
              <span className="md:col-span-2 md:text-right text-xs text-stone-muted">
                {locale === "es" ? post.readTimeEs : post.readTimeEn}
              </span>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
