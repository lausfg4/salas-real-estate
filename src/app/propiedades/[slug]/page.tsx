"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft, ChevronRight, Expand, Printer, CalendarDays } from "lucide-react";
import { toast } from "sonner";
import { useLanguage } from "@/context/LanguageContext";
import { useStore } from "@/context/StoreContext";
import { getPropertyRef } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function PropertyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const { locale, t } = useLanguage();
  const { properties, recordView, addLead } = useStore();
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [visitDate, setVisitDate] = useState("");
  const [visitSlot, setVisitSlot] = useState("manana");
  const [message, setMessage] = useState("");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const property = properties.find((p) => p.slug === slug);

  useEffect(() => {
    if (slug) recordView(slug);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  useEffect(() => {
    if (property && !message) {
      const title = locale === "es" ? property.titleEs : property.titleEn;
      setMessage(
        locale === "es"
          ? `Me interesa agendar una visita para ${title}.`
          : `I'd like to schedule a visit for ${title}.`
      );
    }
  }, [property, locale, message]);

  if (properties.length === 0) {
    return (
      <div className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-20 py-14 flex flex-col gap-8 animate-pulse">
        <div className="h-4 w-32 bg-cream rounded-[2px]" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-8 aspect-[16/10] bg-cream rounded-[2px]" />
          <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-4">
            <div className="aspect-[16/10] lg:aspect-auto lg:h-full bg-cream rounded-[2px]" />
            <div className="aspect-[16/10] lg:aspect-auto lg:h-full bg-cream rounded-[2px]" />
          </div>
        </div>
        <div className="h-10 w-2/3 bg-cream rounded-[2px]" />
        <div className="h-6 w-48 bg-cream rounded-[2px]" />
      </div>
    );
  }

  if (!property) return notFound();

  const title = locale === "es" ? property.titleEs : property.titleEn;
  const status = locale === "es" ? property.statusEs : property.statusEn;
  const desc = locale === "es" ? property.descriptionEs : property.descriptionEn;
  const delivery = locale === "es" ? property.deliveryEs : property.deliveryEn;
  const amenities = locale === "es" ? property.amenitiesEs : property.amenitiesEn;
  const mapNote = locale === "es" ? property.mapNoteEs : property.mapNoteEn;

  const images =
    property.gallery && property.gallery.length > 0
      ? property.gallery
      : [property.image];

  const refCode = getPropertyRef(property.slug);
  const backHref = property.category === "proyecto" ? "/proyectos" : "/propiedades";
  const slotLabels: Record<string, string> =
    locale === "es"
      ? {
          manana: "Mañana (9:00 AM – 12:00 PM)",
          mediodia: "Mediodía (12:00 PM – 2:00 PM)",
          tarde: "Tarde (2:00 PM – 5:00 PM)",
          finde: "Fin de semana",
        }
      : {
          manana: "Morning (9:00 AM – 12:00 PM)",
          mediodia: "Midday (12:00 PM – 2:00 PM)",
          tarde: "Afternoon (2:00 PM – 5:00 PM)",
          finde: "Weekend",
        };
  const scheduleSummary = visitDate
    ? `${visitDate} · ${slotLabels[visitSlot] || slotLabels.manana}`
    : slotLabels[visitSlot] || "";
  const waText = encodeURIComponent(
    `Hola Nilka, me interesa la propiedad: ${title} (${property.zone}) [Ref: ${refCode}]${
      visitDate ? ` — Fecha sugerida: ${scheduleSummary}` : ""
    }`
  );

  function showPrev() {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + images.length) % images.length);
  }

  function showNext() {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % images.length);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const agendaNote = visitDate
      ? `Fecha preferida: ${scheduleSummary}. `
      : `Horario preferido: ${slotLabels[visitSlot]}. `;
    addLead({
      type: "visita",
      name: name.trim(),
      contact: contact.trim(),
      message: `${agendaNote}${message.trim() || `Solicitud de visita para ${title}.`}`,
      propertyTitle: `[${refCode}] ${title}`,
    });
    setSent(true);
    toast.success(
      locale === "es" ? "Visita solicitada" : "Visit requested",
      {
        description:
          locale === "es"
            ? `Ref: ${refCode} · Nilka te confirmará la cita pronto.`
            : `Ref: ${refCode} · Nilka will confirm your appointment shortly.`,
      }
    );
  }

  const inputClass =
    "bg-ivory border border-warm-border px-3.5 py-2.5 text-sm rounded-[2px] text-charcoal focus:outline-none focus:border-emerald-brand focus:ring-2 focus:ring-emerald-brand/15 transition-colors";

  return (
    <div className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-20 py-10 md:py-14 flex flex-col gap-10">
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <Link
          href={backHref}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-brand hover:text-emerald-deep"
        >
          <ChevronLeft className="w-4 h-4" />
          {t.detail.back}
        </Link>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => window.print()}
        >
          <Printer className="w-4 h-4" />
          {locale === "es" ? "Descargar ficha PDF" : "Download PDF sheet"}
        </Button>
      </div>

      {/* Asymmetric Photo Gallery (click to zoom) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <button
          type="button"
          onClick={() => setLightboxIndex(0)}
          className="group relative lg:col-span-8 aspect-[16/10] bg-emerald-deep overflow-hidden rounded-[2px] cursor-pointer text-left"
        >
          <img
            src={images[0]}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
          <span className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 bg-ivory/90 text-emerald-deep text-xs font-semibold px-3 py-1.5 rounded-[2px] opacity-90 group-hover:opacity-100 transition-opacity">
            <Expand className="w-3.5 h-3.5" />
            {images.length} {images.length === 1 ? "foto" : "fotos"}
          </span>
        </button>
        <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-4">
          <button
            type="button"
            onClick={() => setLightboxIndex(images[1] ? 1 : 0)}
            className="group relative aspect-[16/10] lg:aspect-auto lg:h-full bg-emerald-deep overflow-hidden rounded-[2px] cursor-pointer"
          >
            <img
              src={images[1] || property.image}
              alt={title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
          </button>
          <button
            type="button"
            onClick={() => setLightboxIndex(images[2] ? 2 : 0)}
            className="group relative aspect-[16/10] lg:aspect-auto lg:h-full bg-emerald-deep overflow-hidden rounded-[2px] cursor-pointer"
          >
            <img
              src={images[2] || property.image}
              alt={title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
          </button>
        </div>
      </div>

      {/* Lightbox Dialog */}
      <Dialog
        open={lightboxIndex !== null}
        onOpenChange={(open) => {
          if (!open) setLightboxIndex(null);
        }}
      >
        <DialogContent>
          <DialogTitle className="sr-only">{title}</DialogTitle>
          {lightboxIndex !== null && (
            <div className="relative flex items-center justify-center bg-emerald-deep">
              <img
                src={images[lightboxIndex]}
                alt={`${title} — ${lightboxIndex + 1}`}
                className="max-h-[78vh] w-auto max-w-full object-contain rounded-[2px]"
              />
              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Imagen anterior"
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 bg-ivory/90 hover:bg-ivory text-emerald-deep rounded-[2px] cursor-pointer transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Imagen siguiente"
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 bg-ivory/90 hover:bg-ivory text-emerald-deep rounded-[2px] cursor-pointer transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
              <span className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-emerald-deep/85 text-ivory text-xs font-medium px-3 py-1 rounded-[2px]">
                {lightboxIndex + 1} / {images.length}
              </span>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Main Content + Sticky Advisory Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-8 flex flex-col gap-9">
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="champagne">{status}</Badge>
              <Badge variant="outline" className="tabular-nums">Ref: {refCode}</Badge>
              <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-champagne">
                {property.zone}, Panamá
              </span>
            </div>
            <h1 className="font-serif font-medium text-3xl md:text-5xl text-emerald-deep leading-[1.08] tracking-[-0.02em]">
              {title}
            </h1>
            <p className="text-2xl md:text-3xl font-semibold text-emerald-brand tabular-nums">
              {property.priceLabel}
            </p>
          </div>

          {/* Structured Specs Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-5 py-7 border-y border-warm-border">
            <div>
              <p className="font-serif font-medium text-xl text-emerald-deep tabular-nums">{property.bedrooms}</p>
              <p className="text-[11px] uppercase tracking-[0.08em] text-stone-muted mt-0.5">{t.detail.bedrooms}</p>
            </div>
            <div>
              <p className="font-serif font-medium text-xl text-emerald-deep tabular-nums">{property.bathrooms}</p>
              <p className="text-[11px] uppercase tracking-[0.08em] text-stone-muted mt-0.5">{t.detail.bathrooms}</p>
            </div>
            <div>
              <p className="font-serif font-medium text-xl text-emerald-deep tabular-nums">{property.area}</p>
              <p className="text-[11px] uppercase tracking-[0.08em] text-stone-muted mt-0.5">{t.detail.area}</p>
            </div>
            <div>
              <p className="font-serif font-medium text-xl text-emerald-deep tabular-nums">{property.parking}</p>
              <p className="text-[11px] uppercase tracking-[0.08em] text-stone-muted mt-0.5">{t.detail.parking}</p>
            </div>
            <div>
              <p className="font-serif font-medium text-lg text-emerald-deep tabular-nums">{property.maintenance}</p>
              <p className="text-[11px] uppercase tracking-[0.08em] text-stone-muted mt-0.5">{t.detail.maintenance}</p>
            </div>
            <div>
              <p className="font-serif font-medium text-lg text-emerald-deep">{delivery}</p>
              <p className="text-[11px] uppercase tracking-[0.08em] text-stone-muted mt-0.5">{t.detail.delivery}</p>
            </div>
          </div>

          {/* Description */}
          <div className="flex flex-col gap-3">
            <h2 className="font-serif font-medium text-2xl text-emerald-deep tracking-[-0.015em]">
              {t.detail.aboutProp}
            </h2>
            <p className="text-base text-stone-muted leading-relaxed">{desc}</p>
          </div>

          {/* Amenities */}
          <div className="flex flex-col gap-4">
            <h2 className="font-serif font-medium text-2xl text-emerald-deep tracking-[-0.015em]">
              {t.detail.amenities}
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {amenities.map((a) => (
                <li key={a} className="text-sm text-charcoal flex items-center gap-2.5">
                  <span className="w-3 h-[1.5px] bg-champagne shrink-0" />
                  {a}
                </li>
              ))}
            </ul>
          </div>

          {/* Approximate Location / Map */}
          <div className="flex flex-col gap-3">
            <h2 className="font-serif font-semibold text-2xl text-emerald-deep">
              {t.detail.locationTitle}
            </h2>
            <div className="bg-cream border border-warm-border rounded-[2px] p-7 flex flex-col justify-between gap-4 min-h-[180px]">
              <p className="text-sm font-semibold text-emerald-deep">
                {property.zone}, Ciudad de Panamá
              </p>
              <p className="text-sm text-stone-muted">{mapNote}</p>
            </div>
          </div>
        </div>

        {/* Sticky Advisory Card */}
        <aside className="no-print lg:col-span-4 lg:sticky lg:top-28 bg-white border border-warm-border p-7 flex flex-col gap-5 rounded-[2px]">
          <div className="flex items-center gap-4">
            <img
              src="/images/portrait-nilka.jpg"
              alt="Nilka Salas"
              className="w-14 h-14 rounded-full object-cover border border-champagne/60"
            />
            <div>
              <p className="font-serif font-semibold text-lg text-emerald-deep">Nilka Salas</p>
              <p className="text-xs text-stone-muted">{t.detail.advisorRole}</p>
            </div>
          </div>

          {sent ? (
            <div className="bg-cream border border-champagne p-4 text-sm text-emerald-deep rounded-[2px]">
              {t.detail.sentMessage}
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-emerald-deep">{t.detail.formName}</label>
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-emerald-deep">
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
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-medium text-emerald-deep inline-flex items-center gap-1">
                    <CalendarDays className="w-3.5 h-3.5 text-emerald-brand" />
                    {locale === "es" ? "Fecha preferida" : "Preferred date"}
                  </label>
                  <input
                    type="date"
                    value={visitDate}
                    onChange={(e) => setVisitDate(e.target.value)}
                    min={new Date().toISOString().split("T")[0]}
                    className={inputClass}
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-medium text-emerald-deep">
                    {locale === "es" ? "Horario" : "Time slot"}
                  </label>
                  <Select value={visitSlot} onValueChange={setVisitSlot}>
                    <SelectTrigger className="h-[42px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="manana">
                        {locale === "es" ? "Mañana (9–12)" : "Morning (9–12)"}
                      </SelectItem>
                      <SelectItem value="mediodia">
                        {locale === "es" ? "Mediodía (12–2)" : "Midday (12–2)"}
                      </SelectItem>
                      <SelectItem value="tarde">
                        {locale === "es" ? "Tarde (2–5)" : "Afternoon (2–5)"}
                      </SelectItem>
                      <SelectItem value="finde">
                        {locale === "es" ? "Fin de semana" : "Weekend"}
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-emerald-deep">
                  {t.detail.formMessage}
                </label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className={inputClass}
                />
              </div>
              <Button type="submit" size="lg" className="w-full">
                {t.detail.scheduleVisit}
              </Button>
            </form>
          )}

          <a
            href={`https://wa.me/50760000000?text=${waText}`}
            target="_blank"
            rel="noreferrer"
            className="w-full text-center bg-champagne hover:bg-emerald-deep hover:text-ivory text-emerald-deep text-sm font-semibold py-3 rounded-[2px] transition-colors"
          >
            {t.detail.whatsappConsult}
          </a>
        </aside>
      </div>

      {/* Print-only contact footer */}
      <div className="hidden print:flex items-center justify-between border-t border-warm-border pt-6 mt-6 text-sm text-charcoal">
        <div>
          <p className="font-serif font-bold text-lg text-emerald-deep">
            Salas Real Estate &amp; Design
          </p>
          <p className="text-xs text-stone-muted">
            Nilka Salas · Asesoría inmobiliaria en Panamá
          </p>
        </div>
        <div className="text-right text-xs text-stone-muted">
          <p>Ref: {refCode}</p>
          <p>WhatsApp: +507 6000-0000</p>
        </div>
      </div>
    </div>
  );
}
