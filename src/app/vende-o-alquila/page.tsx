"use client";

import { useState } from "react";
import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/context/LanguageContext";

export default function VendeOAlquilaPage() {
  const { t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);

  return (
    <div>
      {/* Hero Band */}
      <section className="bg-emerald-deep text-ivory py-16 md:py-20">
        <div className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-20 flex flex-col gap-4 max-w-3xl">
          <h1 className="font-serif font-bold text-4xl md:text-5xl text-ivory leading-tight">
            {t.sellPage.title}
          </h1>
          <p className="text-base text-cream/85 leading-relaxed">{t.sellPage.subtitle}</p>
        </div>
      </section>

      {/* 3 Steps */}
      <section className="bg-cream border-b border-warm-border py-14 md:py-16">
        <div className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            ["01", t.sellPage.step1Title, t.sellPage.step1Desc],
            ["02", t.sellPage.step2Title, t.sellPage.step2Desc],
            ["03", t.sellPage.step3Title, t.sellPage.step3Desc],
          ].map(([num, title, desc]) => (
            <Reveal key={num} className="bg-white border border-warm-border p-7 flex flex-col gap-3">
              <span className="font-serif font-bold text-2xl text-champagne">{num}</span>
              <h2 className="font-serif font-semibold text-xl text-emerald-deep">{title}</h2>
              <p className="text-sm text-stone-muted leading-relaxed">{desc}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Valuation Form */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-20 py-16 md:py-20">
        <div className="max-w-3xl mx-auto bg-white border border-warm-border p-8 md:p-12 flex flex-col gap-6">
          <h2 className="font-serif font-bold text-2xl md:text-3xl text-emerald-deep">
            {t.sellPage.formTitle}
          </h2>

          {submitted ? (
            <div className="bg-cream border border-champagne p-6 text-emerald-deep text-base">
              {t.sellPage.submitted}
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="flex flex-col gap-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-emerald-deep">
                    {t.detail.formName}
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="María González"
                    className="bg-ivory border border-warm-border px-4 py-3 text-sm rounded-[2px] focus:outline-none focus:border-emerald-brand"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-emerald-deep">
                    {t.detail.formContact}
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="+507 6000-0000"
                    className="bg-ivory border border-warm-border px-4 py-3 text-sm rounded-[2px] focus:outline-none focus:border-emerald-brand"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-emerald-deep">
                    {t.quickSearch.operation}
                  </label>
                  <select className="bg-ivory border border-warm-border px-4 py-3 text-sm rounded-[2px] focus:outline-none focus:border-emerald-brand">
                    <option>{t.quickSearch.buy}</option>
                    <option>{t.quickSearch.rent}</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-emerald-deep">
                    {t.quickSearch.zone}
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="Costa del Este, San Francisco..."
                    className="bg-ivory border border-warm-border px-4 py-3 text-sm rounded-[2px] focus:outline-none focus:border-emerald-brand"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-emerald-deep">
                  {t.detail.formMessage}
                </label>
                <textarea
                  rows={4}
                  placeholder="Metraje aproximado, recámaras, precio estimado..."
                  className="bg-ivory border border-warm-border px-4 py-3 text-sm rounded-[2px] focus:outline-none focus:border-emerald-brand"
                />
              </div>

              <button
                type="submit"
                className="bg-emerald-brand hover:bg-emerald-deep text-white text-sm font-semibold px-7 py-3.5 rounded-[2px] self-start cursor-pointer transition-colors"
              >
                {t.sellPage.submitBtn}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
