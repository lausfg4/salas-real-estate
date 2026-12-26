"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { HeroCarousel } from "@/components/HeroCarousel";
import { PropertyCard } from "@/components/PropertyCard";
import { Reveal } from "@/components/Reveal";
import { blogPosts, testimonials } from "@/data/properties";
import { useLanguage } from "@/context/LanguageContext";
import { useStore } from "@/context/StoreContext";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function HomePage() {
  const { locale, t } = useLanguage();
  const { properties } = useStore();
  const router = useRouter();
  const [operation, setOperation] = useState("all");
  const [zone, setZone] = useState("all");
  const [category, setCategory] = useState("all");

  const publicProperties = properties.filter((p) => p.listingStatus !== "borrador");
  const featuredProject = publicProperties.find((p) => p.featured) || publicProperties[0];
  const secondaryProjects = publicProperties
    .filter((p) => p.category === "proyecto" && p.slug !== featuredProject?.slug)
    .slice(0, 2);
  const resaleProperties = publicProperties.filter((p) => p.category === "segunda").slice(0, 3);

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const target = category === "proyecto" ? "/proyectos" : "/propiedades";
    const params = new URLSearchParams();
    if (operation !== "all") params.set("op", operation);
    if (zone !== "all") params.set("zona", zone);
    router.push(params.toString() ? `${target}?${params.toString()}` : target);
  }

  return (
    <div>
      {/* 1. Full-bleed Architectural Hero Carousel */}
      <HeroCarousel />

      {/* 2. Floating Architectural Quick Search Bar */}
      <section className="bg-cream relative z-20 px-5 md:px-12 lg:px-20 pb-4 lg:pb-0">
        <div className="max-w-[1280px] mx-auto -mt-0 lg:-mt-12 bg-ivory border border-warm-border rounded-[2px] shadow-[0_14px_40px_-22px_rgba(2,62,37,0.28)]">
          <form
            onSubmit={handleSearch}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 items-stretch divide-y sm:divide-y-0 lg:divide-x divide-warm-border"
          >
            <div className="lg:col-span-3 px-5 md:px-6 py-4 flex flex-col gap-1 justify-center">
              <label className="text-[11px] font-medium uppercase tracking-[0.12em] text-stone-muted">
                {t.quickSearch.operation}
              </label>
              <Select value={operation} onValueChange={setOperation}>
                <SelectTrigger className="h-9 border-0 border-b border-warm-border/70 rounded-none px-0 bg-transparent font-semibold text-emerald-deep shadow-none focus:ring-0 focus:border-emerald-brand">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t.quickSearch.operationAll}</SelectItem>
                  <SelectItem value="compra">{t.quickSearch.buy}</SelectItem>
                  <SelectItem value="alquiler">{t.quickSearch.rent}</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="lg:col-span-3 px-5 md:px-6 py-4 flex flex-col gap-1 justify-center">
              <label className="text-[11px] font-medium uppercase tracking-[0.12em] text-stone-muted">
                {t.quickSearch.zone}
              </label>
              <Select value={zone} onValueChange={setZone}>
                <SelectTrigger className="h-9 border-0 border-b border-warm-border/70 rounded-none px-0 bg-transparent font-semibold text-emerald-deep shadow-none focus:ring-0 focus:border-emerald-brand">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t.quickSearch.zoneAll}</SelectItem>
                  <SelectItem value="Costa del Este">Costa del Este</SelectItem>
                  <SelectItem value="Santa María">Santa María</SelectItem>
                  <SelectItem value="Punta Pacífica">Punta Pacífica</SelectItem>
                  <SelectItem value="San Francisco">San Francisco</SelectItem>
                  <SelectItem value="Clayton">Clayton</SelectItem>
                  <SelectItem value="Playa Blanca">Playa Blanca</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="lg:col-span-3 px-5 md:px-6 py-4 flex flex-col gap-1 justify-center">
              <label className="text-[11px] font-medium uppercase tracking-[0.12em] text-stone-muted">
                {t.quickSearch.category}
              </label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger className="h-9 border-0 border-b border-warm-border/70 rounded-none px-0 bg-transparent font-semibold text-emerald-deep shadow-none focus:ring-0 focus:border-emerald-brand">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t.quickSearch.categoryAll}</SelectItem>
                  <SelectItem value="proyecto">{t.quickSearch.categoryProject}</SelectItem>
                  <SelectItem value="segunda">{t.quickSearch.categoryResale}</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="lg:col-span-3 p-4 lg:p-5 flex items-center">
              <Button
                type="submit"
                className="w-full h-12 bg-emerald-deep hover:bg-emerald-brand text-ivory text-sm font-semibold rounded-[2px] tracking-[0.02em]"
              >
                {t.quickSearch.searchBtn}
              </Button>
            </div>
          </form>
        </div>
      </section>

      {/* 3. Proyectos Destacados (Asymmetric Editorial Showcase) */}
      <section className="bg-cream py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-20 flex flex-col gap-14">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 pb-6 border-b border-warm-border">
            <h2 className="font-serif font-medium text-3xl md:text-4xl lg:text-[42px] text-emerald-deep tracking-[-0.02em] leading-[1.12]">
              {t.home.projectsTitle}
            </h2>
            <Link
              href="/proyectos"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-deep hover:text-emerald-brand transition-colors self-start sm:self-auto"
            >
              {t.home.projectsCta}
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </Reveal>

          {/* Featured Project */}
          {featuredProject && (
            <Reveal>
              <Link
                href={`/propiedades/${featuredProject.slug}`}
                className="group grid grid-cols-1 lg:grid-cols-12 bg-ivory border border-warm-border rounded-[2px] overflow-hidden"
              >
                <div className="lg:col-span-7 relative min-h-[300px] lg:min-h-[440px] overflow-hidden bg-emerald-deep">
                  <img
                    src={featuredProject.image}
                    alt={locale === "es" ? featuredProject.titleEs : featuredProject.titleEn}
                    className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-5 left-5 bg-champagne text-emerald-deep text-[11px] font-semibold uppercase tracking-[0.1em] px-3 py-1 rounded-[2px]">
                    {t.home.featuredTag}
                  </span>
                </div>
                <div className="lg:col-span-5 p-8 md:p-12 lg:p-14 flex flex-col justify-between gap-8">
                  <div className="flex flex-col gap-4">
                    <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-champagne">
                      {featuredProject.zone}
                    </span>
                    <h3 className="font-serif font-medium text-2xl md:text-3xl lg:text-[34px] text-emerald-deep leading-[1.15] tracking-[-0.015em]">
                      {locale === "es" ? featuredProject.titleEs : featuredProject.titleEn}
                    </h3>
                    <p className="text-sm md:text-base text-stone-muted leading-relaxed">
                      {locale === "es" ? featuredProject.summaryEs : featuredProject.summaryEn}
                    </p>
                  </div>

                  <div className="flex flex-col gap-5 pt-6 border-t border-warm-border">
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-stone-muted tabular-nums">
                      {featuredProject.bedrooms > 0 && (
                        <span>
                          <strong className="font-semibold text-charcoal">
                            {featuredProject.bedrooms}
                          </strong>{" "}
                          {locale === "es" ? "recámaras" : "bedrooms"}
                        </span>
                      )}
                      {featuredProject.bathrooms && (
                        <span>
                          <strong className="font-semibold text-charcoal">
                            {featuredProject.bathrooms}
                          </strong>{" "}
                          {locale === "es" ? "baños" : "baths"}
                        </span>
                      )}
                      {featuredProject.area && (
                        <span>
                          <strong className="font-semibold text-charcoal">
                            {featuredProject.area}
                          </strong>
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <p className="text-2xl font-semibold text-emerald-deep tabular-nums">
                        {featuredProject.priceLabel}
                      </p>
                      <span className="inline-flex items-center gap-1.5 bg-emerald-brand group-hover:bg-emerald-deep text-white text-sm font-semibold px-6 py-3 rounded-[2px] transition-colors">
                        {t.home.viewProject}
                        <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </Reveal>
          )}

          {/* 2 Secondary Projects */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12">
            {secondaryProjects.map((p, idx) => (
              <Reveal key={p.slug} delay={idx * 0.08}>
                <PropertyCard property={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Propiedades de Segunda Mano */}
      <section className="bg-ivory py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-20 flex flex-col gap-14">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 pb-6 border-b border-warm-border">
            <h2 className="font-serif font-medium text-3xl md:text-4xl lg:text-[42px] text-emerald-deep tracking-[-0.02em] leading-[1.12]">
              {t.home.resaleTitle}
            </h2>
            <Link
              href="/propiedades"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-deep hover:text-emerald-brand transition-colors self-start sm:self-auto"
            >
              {t.home.resaleCta}
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-9 lg:gap-10">
            {resaleProperties.map((p, idx) => (
              <Reveal key={p.slug} delay={idx * 0.08}>
                <PropertyCard property={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Signature Full-Bleed Advisory Band */}
      <section className="bg-emerald-deep text-ivory py-24 lg:py-28">
        <Reveal className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          <div className="lg:col-span-8 flex flex-col gap-5">
            <h2 className="font-serif font-medium text-3xl md:text-4xl lg:text-[46px] text-ivory leading-[1.1] tracking-[-0.02em] max-w-3xl">
              {t.home.sellTitle}
            </h2>
            <p className="text-base md:text-lg text-cream/85 leading-relaxed max-w-2xl">
              {t.home.sellDesc}
            </p>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <Link
              href="/vende-o-alquila"
              className="group inline-flex items-center gap-2 bg-champagne hover:bg-ivory text-emerald-deep text-sm font-semibold px-7 py-4 rounded-[2px] transition-colors shrink-0"
            >
              {t.home.sellCta}
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </Reveal>
      </section>

      {/* 6. Sobre Nilka Salas + Credenciales */}
      <section className="bg-cream py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <Reveal className="lg:col-span-5">
            <div className="relative max-w-md mx-auto lg:mx-0">
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -bottom-4 -right-4 w-full h-full border border-champagne/65 rounded-[2px] pointer-events-none"
              />
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2px] bg-emerald-deep">
                <img
                  src="/images/portrait-nilka.jpg"
                  alt="Nilka Salas"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7 flex flex-col gap-7">
            <h2 className="font-serif font-medium text-3xl md:text-4xl lg:text-[42px] text-emerald-deep tracking-[-0.02em] leading-[1.12]">
              {t.home.aboutTitle}
            </h2>
            <p className="text-base md:text-lg text-stone-muted leading-relaxed max-w-2xl">
              {t.home.aboutDesc}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-7 border-t border-warm-border">
              <div className="flex flex-col gap-1">
                <p className="font-serif font-medium text-xl text-emerald-deep tabular-nums">
                  {t.home.cred1Title}
                </p>
                <p className="text-xs text-stone-muted leading-relaxed">{t.home.cred1Sub}</p>
              </div>
              <div className="flex flex-col gap-1">
                <p className="font-serif font-medium text-xl text-emerald-deep tabular-nums">
                  {t.home.cred2Title}
                </p>
                <p className="text-xs text-stone-muted leading-relaxed">{t.home.cred2Sub}</p>
              </div>
              <div className="flex flex-col gap-1">
                <p className="font-serif font-medium text-xl text-emerald-deep tabular-nums">
                  {t.home.cred3Title}
                </p>
                <p className="text-xs text-stone-muted leading-relaxed">{t.home.cred3Sub}</p>
              </div>
            </div>
            <Link
              href="/sobre-mi"
              className="group inline-flex items-center gap-2 bg-emerald-brand hover:bg-emerald-deep text-white text-sm font-semibold px-7 py-3.5 rounded-[2px] self-start transition-colors"
            >
              {t.home.aboutCta}
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 7. Editorial Pull-Quote Testimonials */}
      <section className="bg-ivory py-20 lg:py-24 border-b border-warm-border">
        <div className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-20 flex flex-col gap-12">
          <Reveal>
            <h2 className="font-serif font-medium text-3xl md:text-4xl text-emerald-deep tracking-[-0.02em]">
              {t.home.testimonialsTitle}
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
            {testimonials.map((item, idx) => (
              <Reveal key={item.author} delay={idx * 0.08}>
                <blockquote className="pt-7 border-t-2 border-champagne flex flex-col gap-6 h-full justify-between">
                  <p className="font-serif italic text-xl md:text-[22px] text-charcoal leading-[1.45] tracking-[-0.01em]">
                    “{locale === "es" ? item.quoteEs : item.quoteEn}”
                  </p>
                  <footer className="flex flex-col gap-0.5">
                    <p className="text-sm font-semibold text-emerald-deep">{item.author}</p>
                    <p className="text-xs text-stone-muted">
                      {locale === "es" ? item.roleEs : item.roleEn}
                    </p>
                  </footer>
                </blockquote>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Blog Editorial Index */}
      <section className="bg-ivory py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-20 flex flex-col gap-12">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
            <h2 className="font-serif font-medium text-3xl md:text-4xl lg:text-[42px] text-emerald-deep tracking-[-0.02em] leading-[1.12]">
              {t.home.blogTitle}
            </h2>
            <Link
              href="/blog"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-deep hover:text-emerald-brand transition-colors self-start sm:self-auto"
            >
              {t.home.blogCta}
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </Reveal>

          <div className="flex flex-col border-b border-warm-border">
            {blogPosts.map((post) => (
              <Link
                key={post.slug}
                href="/blog"
                className="group py-8 border-t border-warm-border grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-center transition-colors hover:bg-cream/45 px-2 -mx-2 rounded-[2px]"
              >
                <span className="md:col-span-2 text-[11px] font-medium uppercase tracking-[0.12em] text-champagne">
                  {locale === "es" ? post.categoryEs : post.categoryEn}
                </span>
                <div className="md:col-span-8 flex flex-col gap-1.5">
                  <h3 className="font-serif font-medium text-xl md:text-2xl text-charcoal tracking-[-0.01em] group-hover:text-emerald-brand transition-colors">
                    {locale === "es" ? post.titleEs : post.titleEn}
                  </h3>
                  <p className="text-sm text-stone-muted leading-relaxed">
                    {locale === "es" ? post.summaryEs : post.summaryEn}
                  </p>
                </div>
                <span className="md:col-span-2 inline-flex md:justify-end items-center gap-1 text-sm font-semibold text-emerald-brand">
                  {t.home.readArticle}
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
