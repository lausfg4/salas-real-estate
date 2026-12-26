"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { toast } from "sonner";
import { Reveal } from "@/components/Reveal";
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

export default function VendeOAlquilaPage() {
  const { locale, t } = useLanguage();
  const { addLead } = useStore();
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [operation, setOperation] = useState<"venta" | "alquiler">("venta");
  const [zone, setZone] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const inputClass =
    "bg-ivory border border-warm-border px-4 py-3 text-sm rounded-[2px] text-charcoal focus:outline-none focus:border-emerald-brand focus:ring-2 focus:ring-emerald-brand/15 transition-colors";

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const opLabel = operation === "venta" ? t.quickSearch.buy : t.quickSearch.rent;
    addLead({
      type: "vende_alquila",
      name: name.trim(),
      contact: contact.trim(),
      message: `${opLabel} — ${zone.trim()}. ${message.trim()}`.trim(),
      propertyTitle: `${opLabel} en ${zone.trim()}`,
    });
    setSubmitted(true);
    toast.success(
      locale === "es" ? "Solicitud enviada" : "Request sent",
      {
        description:
          locale === "es"
            ? "Nilka se pondrá en contacto contigo pronto."
            : "Nilka will reach out to you shortly.",
      }
    );
  }

  const faqs =
    locale === "es"
      ? [
          {
            q: "¿Cuánto tiempo toma vender o alquilar una propiedad en Panamá?",
            a: "Depende de la zona, el precio de mercado y la presentación. Con una valoración realista y fotografía profesional, la mayoría de propiedades bien posicionadas reciben visitas calificadas desde las primeras dos semanas.",
          },
          {
            q: "¿Tiene algún costo la valoración inicial?",
            a: "No. La primera conversación y estimación de rango de precio de mercado para tu propiedad es completamente sin compromiso.",
          },
          {
            q: "¿Atienden también propiedades para alquiler o solo venta?",
            a: "Ambos. Gestionamos venta y alquiler residencial, así como proyectos nuevos en preventa y entrega inmediata en las principales zonas de Ciudad de Panamá y playa.",
          },
          {
            q: "¿Acompañan el proceso legal y bancario hasta el cierre?",
            a: "Sí. Coordinamos visitas filtradas, negociación, documentación básica y acompañamiento con abogados y entidades bancarias hasta la entrega de llaves.",
          },
        ]
      : [
          {
            q: "How long does it take to sell or rent a property in Panama?",
            a: "It depends on location, market pricing, and presentation. With accurate pricing and professional photography, well-positioned listings typically receive qualified viewings within the first two weeks.",
          },
          {
            q: "Is there any fee for the initial valuation?",
            a: "No. The initial consultation and market price range estimate for your property is completely complimentary.",
          },
          {
            q: "Do you handle both rentals and sales?",
            a: "Yes. We represent residential sales and rentals, as well as presale and move-in-ready new developments across Panama City and beach communities.",
          },
          {
            q: "Do you assist through legal and banking closing steps?",
            a: "Yes. We coordinate vetted showings, negotiation, documentation, and close alongside trusted attorneys and banks through handover.",
          },
        ];

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      {/* Hero Band */}
      <section className="bg-emerald-deep text-ivory py-20 md:py-24">
        <div className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-20">
          <div className="flex flex-col gap-5 max-w-3xl">
            <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-champagne">
              {locale === "es" ? "Asesoría a propietarios" : "Owner advisory"}
            </span>
            <h1 className="font-serif font-medium text-4xl md:text-5xl lg:text-[54px] text-ivory leading-[1.08] tracking-[-0.02em]">
              {t.sellPage.title}
            </h1>
            <p className="text-base md:text-lg text-cream/85 leading-relaxed max-w-2xl">
              {t.sellPage.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* 3 Steps */}
      <section className="bg-cream border-b border-warm-border py-16 md:py-20">
        <div className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-20 grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
          {[
            [t.sellPage.step1Title, t.sellPage.step1Desc],
            [t.sellPage.step2Title, t.sellPage.step2Desc],
            [t.sellPage.step3Title, t.sellPage.step3Desc],
          ].map(([title, desc], idx) => (
            <Reveal
              key={title}
              delay={idx * 0.08}
              className="pt-6 border-t-2 border-champagne flex flex-col gap-2.5"
            >
              <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-stone-muted tabular-nums">
                {locale === "es" ? `Paso ${idx + 1}` : `Step ${idx + 1}`}
              </span>
              <h2 className="font-serif font-medium text-2xl text-emerald-deep tracking-[-0.01em]">
                {title}
              </h2>
              <p className="text-sm text-stone-muted leading-relaxed">{desc}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Valuation Form */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-20 py-20 md:py-24">
        <div className="max-w-3xl mx-auto bg-ivory border border-warm-border rounded-[2px] p-8 md:p-12 lg:p-14 flex flex-col gap-7">
          <h2 className="font-serif font-medium text-2xl md:text-3xl lg:text-[34px] text-emerald-deep tracking-[-0.015em]">
            {t.sellPage.formTitle}
          </h2>

          {submitted ? (
            <div className="bg-cream border border-champagne p-6 text-emerald-deep text-base rounded-[2px] flex flex-col gap-4">
              <p>{t.sellPage.submitted}</p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="self-start"
                onClick={() => {
                  setName("");
                  setContact("");
                  setZone("");
                  setMessage("");
                  setSubmitted(false);
                }}
              >
                {locale === "es" ? "Enviar otra propiedad" : "Submit another property"}
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-emerald-deep">
                    {t.detail.formName}
                  </label>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="María González"
                    className={inputClass}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-emerald-deep">
                    {t.detail.formContact}
                  </label>
                  <input
                    required
                    type="text"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="+507 6000-0000"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-emerald-deep">
                    {t.quickSearch.operation}
                  </label>
                  <Select
                    value={operation}
                    onValueChange={(value) => setOperation(value as "venta" | "alquiler")}
                  >
                    <SelectTrigger className="h-[46px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="venta">{t.quickSearch.buy}</SelectItem>
                      <SelectItem value="alquiler">{t.quickSearch.rent}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-emerald-deep">
                    {t.quickSearch.zone}
                  </label>
                  <input
                    required
                    type="text"
                    value={zone}
                    onChange={(e) => setZone(e.target.value)}
                    placeholder="Costa del Este, San Francisco..."
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-emerald-deep">
                  {t.detail.formMessage}
                </label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Metraje aproximado, recámaras, precio estimado..."
                  className={inputClass}
                />
              </div>

              <Button type="submit" size="lg" className="self-start">
                {t.sellPage.submitBtn}
              </Button>
            </form>
          )}
        </div>
      </section>

      {/* FAQ Section (SEO + GEO) */}
      <section className="bg-cream border-t border-warm-border py-20 md:py-24">
        <div className="max-w-3xl mx-auto px-5 md:px-12 flex flex-col gap-10">
          <div className="flex flex-col gap-2">
            <h2 className="font-serif font-medium text-3xl md:text-4xl text-emerald-deep tracking-[-0.02em]">
              {locale === "es" ? "Preguntas frecuentes" : "Frequently asked questions"}
            </h2>
            <p className="text-sm md:text-base text-stone-muted">
              {locale === "es"
                ? "Respuestas claras antes de vender, alquilar o invertir en Panamá."
                : "Clear answers before selling, renting, or investing in Panama."}
            </p>
          </div>
          <div className="flex flex-col border-b border-warm-border">
            {faqs.map((item) => (
              <details
                key={item.q}
                className="group border-t border-warm-border py-5"
              >
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-serif font-medium text-lg text-emerald-deep">
                  {item.q}
                  <ChevronDown className="w-4 h-4 shrink-0 text-champagne transition-transform duration-300 group-open:rotate-180" />
                </summary>
                <p className="text-sm text-stone-muted leading-relaxed pt-3 max-w-2xl">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
