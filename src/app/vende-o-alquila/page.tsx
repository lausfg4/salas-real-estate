"use client";

import { useState } from "react";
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
        <div className="max-w-3xl mx-auto bg-white border border-warm-border rounded-[2px] p-8 md:p-12 flex flex-col gap-6">
          <h2 className="font-serif font-bold text-2xl md:text-3xl text-emerald-deep">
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
    </div>
  );
}
