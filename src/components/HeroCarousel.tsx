"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

const slides = [
  {
    image: "/images/hero-tower.jpg",
    zone: "Costa del Este, Panamá",
    title: "Torre Esmeralda Residences",
    price: "Desde $325,000",
    slug: "torre-esmeralda-residences",
  },
  {
    image: "/images/villa.jpg",
    zone: "Santa María, Panamá",
    title: "Villas del Golf Santa María",
    price: "Desde $680,000",
    slug: "villas-del-golf-santa-maria",
  },
  {
    image: "/images/beach-condo.jpg",
    zone: "Playa Blanca, Panamá",
    title: "Brisas del Pacífico",
    price: "Desde $245,000",
    slug: "brisas-del-pacifico-playa-blanca",
  },
  {
    image: "/images/penthouse.jpg",
    zone: "Punta Pacífica, Panamá",
    title: "Penthouse vista al mar",
    price: "$590,000",
    slug: "penthouse-vista-al-mar-punta-pacifica",
  },
];

export function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const { t } = useLanguage();

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const current = slides[index];

  return (
    <section className="relative w-full h-[620px] md:h-[680px] overflow-hidden bg-emerald-deep">
      <AnimatePresence mode="sync">
        <motion.div
          key={current.image}
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${current.image})` }}
        />
      </AnimatePresence>

      {/* Editorial deep emerald scrim */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(2,40,25,0.88) 0%, rgba(2,40,25,0.55) 55%, rgba(2,40,25,0.22) 100%)",
        }}
      />

      <div className="relative z-10 max-w-[1440px] mx-auto h-full px-5 md:px-12 lg:px-20 py-14 md:py-16 flex flex-col justify-between">
        <div className="my-auto max-w-2xl flex flex-col gap-6">
          <h1 className="font-serif font-bold text-4xl sm:text-5xl md:text-[58px] text-ivory leading-[1.12]">
            {t.hero.headline}
          </h1>
          <p className="text-base md:text-lg text-cream/90 leading-relaxed max-w-xl">
            {t.hero.subtitle}
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/proyectos"
              className="bg-champagne hover:bg-ivory text-emerald-deep text-sm font-semibold px-7 py-3.5 rounded-[2px] transition-colors"
            >
              {t.hero.ctaPrimary}
            </Link>
            <Link
              href="/vende-o-alquila"
              className="border border-ivory/80 hover:bg-ivory/10 text-ivory text-sm font-medium px-7 py-3.5 rounded-[2px] transition-colors"
            >
              {t.hero.ctaSecondary}
            </Link>
          </div>
        </div>

        {/* Bottom slide indicator */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t border-ivory/15 pt-5">
          <Link href={`/propiedades/${current.slug}`} className="group">
            <p className="text-xs font-medium text-champagne">{current.zone}</p>
            <p className="font-serif text-lg text-ivory group-hover:text-champagne transition-colors">
              {current.title} — {current.price}
            </p>
          </Link>

          <div className="flex flex-col items-start sm:items-end gap-2">
            <span className="text-xs font-semibold text-ivory tracking-wider">
              0{index + 1} / 0{slides.length}
            </span>
            <div className="flex items-center gap-2">
              {slides.map((s, i) => (
                <button
                  key={s.slug}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Ir a diapositiva ${i + 1}`}
                  className={`h-[2px] w-10 sm:w-12 cursor-pointer transition-all ${
                    i === index ? "bg-champagne" : "bg-cream/35 hover:bg-cream/60"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
