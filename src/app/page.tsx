"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { HeroCarousel } from "@/components/HeroCarousel";
import { PropertyCard } from "@/components/PropertyCard";
import { Reveal } from "@/components/Reveal";
import { blogPosts, testimonials } from "@/data/properties";
import { useLanguage } from "@/context/LanguageContext";
import { useStore } from "@/context/StoreContext";
import { Badge } from "@/components/ui/badge";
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
      {/* 1. Full-bleed Auto-Playing Hero Carousel */}
      <HeroCarousel />

      {/* 2. Architectural Quick Search Strip */}
      <section className="bg-white border-b border-warm-border">
        <form
          onSubmit={handleSearch}
          className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-20 py-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-end"
        >
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-stone-muted">
              {t.quickSearch.operation}
            </label>
            <Select value={operation} onValueChange={setOperation}>
              <SelectTrigger className="h-[42px] font-semibold">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t.quickSearch.operationAll}</SelectItem>
                <SelectItem value="compra">{t.quickSearch.buy}</SelectItem>
                <SelectItem value="alquiler">{t.quickSearch.rent}</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-stone-muted">{t.quickSearch.zone}</label>
            <Select value={zone} onValueChange={setZone}>
              <SelectTrigger className="h-[42px] font-semibold">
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

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-stone-muted">
              {t.quickSearch.category}
            </label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="h-[42px] font-semibold">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t.quickSearch.categoryAll}</SelectItem>
                <SelectItem value="proyecto">{t.quickSearch.categoryProject}</SelectItem>
                <SelectItem value="segunda">{t.quickSearch.categoryResale}</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button type="submit" className="h-[42px]">
            {t.quickSearch.searchBtn}
          </Button>
        </form>
      </section>

      {/* 3. Proyectos Destacados (Asymmetric Editorial Showcase) */}
      <section className="bg-cream py-20 md:py-24">
        <div className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-20 flex flex-col gap-12">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h2 className="font-serif font-bold text-3xl md:text-4xl text-emerald-deep">
              {t.home.projectsTitle}
            </h2>
            <Link
              href="/proyectos"
              className="border border-emerald-deep text-emerald-deep hover:bg-emerald-deep hover:text-ivory text-sm font-medium px-5 py-2.5 rounded-[2px] transition-colors self-start sm:self-auto"
            >
              {t.home.projectsCta}
            </Link>
          </Reveal>

          {/* Featured Project */}
          {featuredProject && (
            <Reveal>
              <Link
                href={`/propiedades/${featuredProject.slug}`}
                className="group grid grid-cols-1 lg:grid-cols-12 bg-white border border-warm-border overflow-hidden"
              >
                <div className="lg:col-span-7 relative min-h-[300px] lg:min-h-[400px] overflow-hidden bg-emerald-deep">
                  <img
                    src={featuredProject.image}
                    alt={featuredProject.titleEs}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <Badge variant="champagne" className="absolute top-5 left-5 bg-champagne text-emerald-deep px-3 py-1">
                    {t.home.featuredTag}
                  </Badge>
                </div>
                <div className="lg:col-span-5 p-8 md:p-12 flex flex-col justify-center gap-4">
                  <span className="text-xs font-medium text-champagne">{featuredProject.zone}</span>
                  <h3 className="font-serif font-bold text-2xl md:text-3xl text-emerald-deep">
                    {locale === "es" ? featuredProject.titleEs : featuredProject.titleEn}
                  </h3>
                  <p className="text-sm md:text-base text-stone-muted leading-relaxed">
                    {locale === "es" ? featuredProject.summaryEs : featuredProject.summaryEn}
                  </p>
                  <p className="text-xl font-semibold text-emerald-brand pt-1">
                    {featuredProject.priceLabel}
                  </p>
                  <span className="mt-2 inline-block bg-emerald-brand group-hover:bg-emerald-deep text-white text-sm font-semibold px-6 py-3 rounded-[2px] self-start transition-colors">
                    {t.home.viewProject}
                  </span>
                </div>
              </Link>
            </Reveal>
          )}

          {/* 2 Secondary Projects */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {secondaryProjects.map((p, idx) => (
              <Reveal key={p.slug} delay={idx * 0.08}>
                <PropertyCard property={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Propiedades de Segunda Mano */}
      <section className="bg-ivory py-20 md:py-24">
        <div className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-20 flex flex-col gap-12">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h2 className="font-serif font-bold text-3xl md:text-4xl text-emerald-deep">
              {t.home.resaleTitle}
            </h2>
            <Link
              href="/propiedades"
              className="border border-emerald-deep text-emerald-deep hover:bg-emerald-deep hover:text-ivory text-sm font-medium px-5 py-2.5 rounded-[2px] transition-colors self-start sm:self-auto"
            >
              {t.home.resaleCta}
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-9">
            {resaleProperties.map((p, idx) => (
              <Reveal key={p.slug} delay={idx * 0.08}>
                <PropertyCard property={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Vende o Alquila Band */}
      <section className="bg-emerald-deep text-ivory py-20">
        <Reveal className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-20 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl flex flex-col gap-4">
            <h2 className="font-serif font-bold text-3xl md:text-4xl text-ivory leading-tight">
              {t.home.sellTitle}
            </h2>
            <p className="text-base text-cream/85 leading-relaxed">{t.home.sellDesc}</p>
          </div>
          <Link
            href="/vende-o-alquila"
            className="bg-champagne hover:bg-ivory text-emerald-deep text-sm font-semibold px-7 py-3.5 rounded-[2px] transition-colors self-start lg:self-auto shrink-0"
          >
            {t.home.sellCta}
          </Link>
        </Reveal>
      </section>

      {/* 6. Sobre Nilka Salas + Credenciales */}
      <section className="bg-cream py-20 md:py-24">
        <div className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <Reveal className="lg:col-span-5">
            <div className="aspect-[4/5] max-w-md mx-auto lg:mx-0 overflow-hidden border border-champagne/60 rounded-[2px] bg-emerald-deep">
              <img
                src="/images/portrait-nilka.jpg"
                alt="Nilka Salas"
                className="w-full h-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7 flex flex-col gap-6">
            <h2 className="font-serif font-bold text-3xl md:text-4xl text-emerald-deep">
              {t.home.aboutTitle}
            </h2>
            <p className="text-base md:text-lg text-stone-muted leading-relaxed max-w-2xl">
              {t.home.aboutDesc}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-5 border-t border-warm-border">
              <div>
                <p className="font-serif font-bold text-lg text-emerald-deep">{t.home.cred1Title}</p>
                <p className="text-xs text-stone-muted mt-0.5">{t.home.cred1Sub}</p>
              </div>
              <div>
                <p className="font-serif font-bold text-lg text-emerald-deep">{t.home.cred2Title}</p>
                <p className="text-xs text-stone-muted mt-0.5">{t.home.cred2Sub}</p>
              </div>
              <div>
                <p className="font-serif font-bold text-lg text-emerald-deep">{t.home.cred3Title}</p>
                <p className="text-xs text-stone-muted mt-0.5">{t.home.cred3Sub}</p>
              </div>
            </div>
            <Link
              href="/sobre-mi"
              className="mt-2 bg-emerald-brand hover:bg-emerald-deep text-white text-sm font-semibold px-6 py-3 rounded-[2px] self-start transition-colors"
            >
              {t.home.aboutCta}
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 7. Testimonios */}
      <section className="bg-ivory py-20 border-b border-warm-border">
        <div className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-20 flex flex-col gap-10">
          <Reveal>
            <h2 className="font-serif font-bold text-3xl text-emerald-deep">
              {t.home.testimonialsTitle}
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((item, idx) => (
              <Reveal key={item.author} delay={idx * 0.08}>
                <blockquote className="bg-white border border-warm-border p-8 flex flex-col gap-5 h-full justify-between">
                  <p className="font-serif italic text-base md:text-lg text-charcoal leading-relaxed">
                    {locale === "es" ? item.quoteEs : item.quoteEn}
                  </p>
                  <div>
                    <p className="text-sm font-semibold text-emerald-deep">{item.author}</p>
                    <p className="text-xs text-champagne">
                      {locale === "es" ? item.roleEs : item.roleEn}
                    </p>
                  </div>
                </blockquote>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Blog Editorial Index */}
      <section className="bg-ivory py-20 md:py-24">
        <div className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-20 flex flex-col gap-10">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h2 className="font-serif font-bold text-3xl md:text-4xl text-emerald-deep">
              {t.home.blogTitle}
            </h2>
            <Link
              href="/blog"
              className="border border-emerald-deep text-emerald-deep hover:bg-emerald-deep hover:text-ivory text-sm font-medium px-5 py-2.5 rounded-[2px] transition-colors self-start sm:self-auto"
            >
              {t.home.blogCta}
            </Link>
          </Reveal>

          <div className="flex flex-col">
            {blogPosts.map((post) => (
              <Link
                key={post.slug}
                href="/blog"
                className="group py-7 border-t border-warm-border grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-center"
              >
                <span className="md:col-span-2 text-xs font-semibold text-champagne">
                  {locale === "es" ? post.categoryEs : post.categoryEn}
                </span>
                <div className="md:col-span-8 flex flex-col gap-1">
                  <h3 className="font-serif font-semibold text-xl text-charcoal group-hover:text-emerald-brand transition-colors">
                    {locale === "es" ? post.titleEs : post.titleEn}
                  </h3>
                  <p className="text-sm text-stone-muted">
                    {locale === "es" ? post.summaryEs : post.summaryEn}
                  </p>
                </div>
                <span className="md:col-span-2 md:text-right text-sm font-semibold text-emerald-brand">
                  {t.home.readArticle}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
