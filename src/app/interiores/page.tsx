"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/context/LanguageContext";
import { useStore } from "@/context/StoreContext";

export default function InterioresPage() {
  const { locale, t } = useLanguage();
  const { addLead } = useStore();
  const [contact, setContact] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <section className="bg-emerald-deep text-ivory min-h-[calc(100vh-80px)] grid grid-cols-1 lg:grid-cols-12">
      {/* Left Editorial Column */}
      <div className="lg:col-span-6 px-5 md:px-12 lg:px-20 py-16 md:py-24 flex flex-col justify-center gap-8">
        <Reveal className="flex flex-col gap-6">
          <span className="self-start border border-champagne text-champagne text-xs font-semibold tracking-[0.14em] px-3.5 py-1.5 rounded-[2px]">
            {t.interiors.badge}
          </span>
          <h1 className="font-serif font-bold text-4xl md:text-5xl text-ivory leading-[1.14]">
            {t.interiors.title}
          </h1>
          <p className="text-base text-cream/85 leading-relaxed max-w-xl">{t.interiors.desc}</p>
        </Reveal>

        <Reveal delay={0.1} className="flex flex-col">
          {[
            [t.interiors.p1Title, t.interiors.p1Desc],
            [t.interiors.p2Title, t.interiors.p2Desc],
            [t.interiors.p3Title, t.interiors.p3Desc],
          ].map(([title, desc]) => (
            <div key={title} className="py-4 border-t border-emerald-brand/60 flex flex-col gap-1">
              <p className="font-serif font-semibold text-base text-champagne">{title}</p>
              <p className="text-sm text-cream/80">{desc}</p>
            </div>
          ))}
        </Reveal>

        <Reveal delay={0.15}>
          {submitted ? (
            <div className="border border-champagne bg-emerald-brand/30 p-4 text-sm text-ivory">
              {t.interiors.notified}
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const value = contact.trim();
                if (!value) return;
                addLead({
                  type: "interiores",
                  name: value,
                  contact: value,
                  message: "Registro en lista de espera — Salas Interiores.",
                  propertyTitle: "Salas Interiores",
                });
                setSubmitted(true);
                toast.success(
                  locale === "es" ? "¡Te anotamos en la lista!" : "You're on the waitlist!",
                  {
                    description:
                      locale === "es"
                        ? "Te avisaremos apenas abramos Salas Interiores."
                        : "We'll notify you as soon as Salas Interiors launches.",
                  }
                );
              }}
              className="flex flex-col sm:flex-row gap-3 max-w-lg"
            >
              <input
                type="text"
                required
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder={t.interiors.placeholder}
                className="flex-1 bg-ivory text-charcoal placeholder:text-stone-muted px-4 py-3 text-sm rounded-[2px] focus:outline-none"
              />
              <button
                type="submit"
                className="bg-champagne hover:bg-ivory text-emerald-deep text-sm font-semibold px-6 py-3 rounded-[2px] cursor-pointer transition-colors shrink-0"
              >
                {t.interiors.notifyBtn}
              </button>
            </form>
          )}
        </Reveal>
      </div>

      {/* Right Editorial Interior Photography */}
      <div className="lg:col-span-6 relative min-h-[420px] lg:min-h-full overflow-hidden">
        <img
          src="/images/apartment.jpg"
          alt="Diseño de interiores Salas"
          className="w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(2,40,25,0.05) 0%, rgba(2,40,25,0.65) 100%)",
          }}
        />
        <div className="absolute bottom-8 left-8 right-8 sm:right-auto bg-emerald-deep/90 border border-champagne px-6 py-4 backdrop-blur-sm">
          <p className="font-serif font-semibold text-base text-ivory">{t.interiors.captionTitle}</p>
          <p className="text-xs text-cream/80 mt-0.5">{t.interiors.captionSub}</p>
        </div>
      </div>
    </section>
  );
}
