"use client";

import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/context/LanguageContext";
import { Badge } from "@/components/ui/badge";

export default function SobreMiPage() {
  const { t } = useLanguage();

  return (
    <div>
      <section className="bg-cream py-16 md:py-24 border-b border-warm-border">
        <div className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <Reveal className="lg:col-span-5">
            <div className="aspect-[4/5] max-w-md mx-auto lg:mx-0 overflow-hidden border border-champagne/70 rounded-[2px] bg-emerald-deep">
              <img
                src="/images/portrait-nilka.jpg"
                alt="Nilka Salas"
                className="w-full h-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7 flex flex-col gap-6">
            <Badge variant="champagne" className="self-start">
              {t.aboutPage.role}
            </Badge>
            <h1 className="font-serif font-bold text-4xl md:text-5xl text-emerald-deep">
              {t.aboutPage.title}
            </h1>
            <p className="text-base md:text-lg text-stone-muted leading-relaxed">
              {t.aboutPage.bio1}
            </p>
            <p className="text-base text-stone-muted leading-relaxed">{t.aboutPage.bio2}</p>
            <Link
              href="/vende-o-alquila"
              className="mt-2 bg-emerald-brand hover:bg-emerald-deep text-white text-sm font-semibold px-7 py-3.5 rounded-[2px] self-start transition-colors"
            >
              {t.aboutPage.cta}
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-20 py-16 md:py-20 grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          [t.home.cred1Title, t.home.cred1Sub],
          [t.home.cred2Title, t.home.cred2Sub],
          [t.home.cred3Title, t.home.cred3Sub],
        ].map(([title, sub], idx) => (
          <Reveal key={title} delay={idx * 0.08}>
            <div className="bg-white border border-warm-border rounded-[2px] p-8 flex flex-col gap-2 h-full">
              <h2 className="font-serif font-semibold text-2xl text-emerald-deep">{title}</h2>
              <p className="text-sm text-stone-muted">{sub}</p>
            </div>
          </Reveal>
        ))}
      </section>
    </div>
  );
}
