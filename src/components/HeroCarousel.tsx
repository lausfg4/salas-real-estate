"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { useStore } from "@/context/StoreContext";

const SLIDE_DURATION = 5200;

interface HeroSlide {
  slug: string;
  image: string;
  zone: string;
  titleEs: string;
  titleEn: string;
  price: string;
}

const fallbackSlides: HeroSlide[] = [
  {
    slug: "torre-esmeralda-residences",
    image: "/images/hero-tower.jpg",
    zone: "Costa del Este, Panamá",
    titleEs: "Torre Esmeralda Residences",
    titleEn: "Torre Esmeralda Residences",
    price: "Desde $325,000",
  },
  {
    slug: "villas-del-golf-santa-maria",
    image: "/images/villa.jpg",
    zone: "Santa María, Panamá",
    titleEs: "Villas del Golf Santa María",
    titleEn: "Villas del Golf Santa María",
    price: "Desde $680,000",
  },
  {
    slug: "brisas-del-pacifico-playa-blanca",
    image: "/images/beach-condo.jpg",
    zone: "Playa Blanca, Panamá",
    titleEs: "Brisas del Pacífico",
    titleEn: "Brisas del Pacífico",
    price: "Desde $245,000",
  },
  {
    slug: "penthouse-vista-al-mar-punta-pacifica",
    image: "/images/penthouse.jpg",
    zone: "Punta Pacífica, Panamá",
    titleEs: "Penthouse vista al mar",
    titleEn: "Oceanview Penthouse",
    price: "$590,000",
  },
];

export function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const { locale, t } = useLanguage();
  const { properties } = useStore();
  const pointerStartRef = useRef<{ x: number; y: number } | null>(null);

  const slides = useMemo<HeroSlide[]>(() => {
    return fallbackSlides.map((fallback) => {
      const live = properties.find((p) => p.slug === fallback.slug);
      if (!live) return fallback;
      return {
        slug: live.slug,
        image: live.image || fallback.image,
        zone: `${live.zone}, Panamá`,
        titleEs: live.titleEs || fallback.titleEs,
        titleEn: live.titleEn || fallback.titleEn,
        price: live.priceLabel || fallback.price,
      };
    });
  }, [properties]);

  const safeIndex = index % slides.length;
  const current = slides[safeIndex];
  const currentTitle = locale === "es" ? current.titleEs : current.titleEn;

  const goNext = useCallback(() => {
    setIndex((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const goPrev = useCallback(() => {
    setIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    if (paused || prefersReducedMotion) return;
    const timer = setInterval(goNext, SLIDE_DURATION);
    return () => clearInterval(timer);
  }, [paused, prefersReducedMotion, goNext, safeIndex]);

  function handlePointerDown(e: React.PointerEvent<HTMLElement>) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    pointerStartRef.current = { x: e.clientX, y: e.clientY };
  }

  function handlePointerUp(e: React.PointerEvent<HTMLElement>) {
    const start = pointerStartRef.current;
    pointerStartRef.current = null;
    if (!start) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) goNext();
      else goPrev();
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLElement>) {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev();
    }
  }

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={() => {
        pointerStartRef.current = null;
      }}
      onKeyDown={handleKeyDown}
      tabIndex={-1}
      aria-roledescription="carousel"
      aria-label={locale === "es" ? "Propiedades destacadas" : "Featured properties"}
      className="relative w-full min-h-[82svh] sm:min-h-[620px] lg:min-h-[76svh] max-h-[820px] flex flex-col overflow-hidden bg-emerald-deep touch-pan-y outline-none"
    >
      <AnimatePresence mode="sync">
        <motion.div
          key={current.image}
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 1.035 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.95, ease: [0.23, 1, 0.32, 1] }}
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${current.image})` }}
        />
      </AnimatePresence>

      {/* Architectural dual scrim so photography breathes while text stays crisp */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(95deg, rgba(2,62,37,0.88) 0%, rgba(2,62,37,0.52) 48%, rgba(2,62,37,0.12) 100%)",
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-44 pointer-events-none"
        style={{
          background:
            "linear-gradient(to top, rgba(2,62,37,0.78) 0%, rgba(2,62,37,0) 100%)",
        }}
      />

      <div className="relative z-10 max-w-[1440px] w-full mx-auto flex-1 px-5 md:px-12 lg:px-20 pt-20 pb-14 lg:pb-24 flex flex-col justify-between gap-10">
        <div className="my-auto max-w-2xl flex flex-col gap-6">
          <h1 className="font-serif font-medium text-4xl sm:text-5xl lg:text-[62px] text-ivory leading-[1.06] tracking-[-0.02em]">
            {t.hero.headline}
          </h1>
          <p className="text-base md:text-lg text-cream/90 leading-relaxed max-w-lg font-normal">
            {t.hero.subtitle}
          </p>
          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <Link
              href="/proyectos"
              className="inline-flex items-center gap-2 bg-champagne hover:bg-ivory text-emerald-deep text-sm font-semibold px-7 py-3.5 rounded-[2px] transition-[transform,background-color,color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97]"
            >
              {t.hero.ctaPrimary}
            </Link>
            <Link
              href="/vende-o-alquila"
              className="inline-flex items-center gap-2 border border-ivory/65 hover:border-ivory hover:bg-ivory/10 text-ivory text-sm font-medium px-7 py-3.5 rounded-[2px] transition-[transform,background-color,border-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97]"
            >
              {t.hero.ctaSecondary}
            </Link>
          </div>
        </div>

        {/* Choreographed bottom slide caption & controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 border-t border-ivory/15 pt-5">
          <div className="min-h-[54px] flex items-end">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${current.slug}-${locale}`}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: [0.23, 1, 0.32, 1] }}
              >
                <Link
                  href={`/propiedades/${current.slug}`}
                  className="group inline-flex flex-col text-left"
                >
                  <span className="text-[11px] font-medium text-champagne uppercase tracking-[0.14em]">
                    {current.zone}
                  </span>
                  <span className="font-serif font-normal text-lg md:text-xl text-ivory group-hover:text-champagne transition-colors mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    <span>{currentTitle}</span>
                    <span className="text-cream/60">—</span>
                    <span className="font-sans text-sm md:text-base font-medium tabular-nums text-cream/95">
                      {current.price}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-champagne transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={goPrev}
                aria-label={locale === "es" ? "Propiedad anterior" : "Previous property"}
                className="w-8 h-8 inline-flex items-center justify-center border border-ivory/25 hover:border-champagne hover:text-champagne text-ivory rounded-[2px] cursor-pointer transition-[transform,border-color,color] duration-150 active:scale-[0.94]"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label={locale === "es" ? "Siguiente propiedad" : "Next property"}
                className="w-8 h-8 inline-flex items-center justify-center border border-ivory/25 hover:border-champagne hover:text-champagne text-ivory rounded-[2px] cursor-pointer transition-[transform,border-color,color] duration-150 active:scale-[0.94]"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <span className="text-xs font-medium text-cream/85 tabular-nums tracking-[0.12em]">
              0{safeIndex + 1} / 0{slides.length}
            </span>

            <div className="flex items-center gap-2">
              {slides.map((s, i) => {
                const isActive = i === safeIndex;
                return (
                  <button
                    key={s.slug}
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={`${locale === "es" ? "Ver" : "View"} ${locale === "es" ? s.titleEs : s.titleEn}`}
                    aria-current={isActive ? "true" : undefined}
                    className="py-2.5 cursor-pointer group/dot"
                  >
                    <span
                      className={`relative block h-[2px] overflow-hidden bg-ivory/30 transition-[width] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                        isActive ? "w-12 sm:w-14" : "w-6 sm:w-7 group-hover/dot:bg-ivory/55"
                      }`}
                    >
                      {isActive && (
                        <span
                          key={safeIndex}
                          className={`absolute inset-0 bg-champagne ${
                            prefersReducedMotion ? "" : "hero-progress-bar"
                          }`}
                          style={
                            prefersReducedMotion
                              ? undefined
                              : { animationPlayState: paused ? "paused" : "running" }
                          }
                        />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
