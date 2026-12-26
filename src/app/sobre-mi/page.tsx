"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/context/LanguageContext";

export default function SobreMiPage() {
  const { t } = useLanguage();

  return (
    <div>
      <section className="bg-cream py-20 md:py-28 border-b border-warm-border">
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
          <Reveal delay={0.1} className="lg:col-span-7 flex flex-col gap-6">
            <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-champagne">
              {t.aboutPage.role}
            </span>
            <h1 className="font-serif font-medium text-4xl md:text-5xl lg:text-[54px] text-emerald-deep leading-[1.08] tracking-[-0.02em]">
              {t.aboutPage.title}
            </h1>
            <p className="text-base md:text-lg text-stone-muted leading-relaxed max-w-2xl">
              {t.aboutPage.bio1}
            </p>
            <p className="text-base text-stone-muted leading-relaxed max-w-2xl">
              {t.aboutPage.bio2}
            </p>
            <Link
              href="/vende-o-alquila"
              className="group mt-2 inline-flex items-center gap-2 bg-emerald-brand hover:bg-emerald-deep text-white text-sm font-semibold px-7 py-3.5 rounded-[2px] self-start transition-colors"
            >
              {t.aboutPage.cta}
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-20 py-20 md:py-24 grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
        {[
          [t.home.cred1Title, t.home.cred1Sub],
          [t.home.cred2Title, t.home.cred2Sub],
          [t.home.cred3Title, t.home.cred3Sub],
        ].map(([title, sub], idx) => (
          <Reveal key={title} delay={idx * 0.08}>
            <div className="pt-6 border-t-2 border-champagne flex flex-col gap-2 h-full">
              <h2 className="font-serif font-medium text-2xl md:text-[26px] text-emerald-deep tabular-nums">
                {title}
              </h2>
              <p className="text-sm text-stone-muted leading-relaxed">{sub}</p>
            </div>
          </Reveal>
        ))}
      </section>
    </div>
  );
}
