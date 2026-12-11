"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useStore } from "@/context/StoreContext";

export default function PropertyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const { locale, t } = useLanguage();
  const { properties, recordView, addLead } = useStore();
  const [sent, setSent] = useState(false);

  const property = properties.find((p) => p.slug === slug);

  useEffect(() => {
    if (slug) recordView(slug);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  if (!property) return notFound();

  const title = locale === "es" ? property.titleEs : property.titleEn;
  const status = locale === "es" ? property.statusEs : property.statusEn;
  const desc = locale === "es" ? property.descriptionEs : property.descriptionEn;
  const delivery = locale === "es" ? property.deliveryEs : property.deliveryEn;
  const amenities = locale === "es" ? property.amenitiesEs : property.amenitiesEn;
  const mapNote = locale === "es" ? property.mapNoteEs : property.mapNoteEn;

  const backHref = property.category === "proyecto" ? "/proyectos" : "/propiedades";
  const waText = encodeURIComponent(`Hola Nilka, me interesa la propiedad: ${title} (${property.zone})`);

  return (
    <div className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-20 py-10 md:py-14 flex flex-col gap-10">
      <Link
        href={backHref}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-brand hover:text-emerald-deep self-start"
      >
        <ChevronLeft className="w-4 h-4" />
        {t.detail.back}
      </Link>

      {/* Asymmetric Photo Gallery */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-8 aspect-[16/10] bg-emerald-deep overflow-hidden rounded-[2px]">
          <img src={property.gallery[0]} alt={title} className="w-full h-full object-cover" />
        </div>
        <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-4">
          <div className="aspect-[16/10] lg:aspect-auto lg:h-full bg-emerald-deep overflow-hidden rounded-[2px]">
            <img
              src={property.gallery[1] || property.image}
              alt={title}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="aspect-[16/10] lg:aspect-auto lg:h-full bg-emerald-deep overflow-hidden rounded-[2px]">
            <img
              src={property.gallery[2] || property.image}
              alt={title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Main Content + Sticky Advisory Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-8 flex flex-col gap-9">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <span className="bg-cream border border-champagne text-emerald-deep text-xs font-semibold px-3 py-1">
                {status}
              </span>
              <span className="text-sm font-medium text-champagne">{property.zone}, Panamá</span>
            </div>
            <h1 className="font-serif font-bold text-3xl md:text-5xl text-emerald-deep">{title}</h1>
            <p className="text-2xl md:text-3xl font-semibold text-emerald-brand">
              {property.priceLabel}
            </p>
          </div>

          {/* Structured Specs Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-5 py-6 border-y border-warm-border">
            <div>
              <p className="font-serif font-bold text-xl text-emerald-deep">{property.bedrooms}</p>
              <p className="text-xs text-stone-muted">{t.detail.bedrooms}</p>
            </div>
            <div>
              <p className="font-serif font-bold text-xl text-emerald-deep">{property.bathrooms}</p>
              <p className="text-xs text-stone-muted">{t.detail.bathrooms}</p>
            </div>
            <div>
              <p className="font-serif font-bold text-xl text-emerald-deep">{property.area}</p>
              <p className="text-xs text-stone-muted">{t.detail.area}</p>
            </div>
            <div>
              <p className="font-serif font-bold text-xl text-emerald-deep">{property.parking}</p>
              <p className="text-xs text-stone-muted">{t.detail.parking}</p>
            </div>
            <div>
              <p className="font-serif font-bold text-lg text-emerald-deep">{property.maintenance}</p>
              <p className="text-xs text-stone-muted">{t.detail.maintenance}</p>
            </div>
            <div>
              <p className="font-serif font-bold text-lg text-emerald-deep">{delivery}</p>
              <p className="text-xs text-stone-muted">{t.detail.delivery}</p>
            </div>
          </div>

          {/* Description */}
          <div className="flex flex-col gap-3">
            <h2 className="font-serif font-semibold text-2xl text-emerald-deep">
              {t.detail.aboutProp}
            </h2>
            <p className="text-base text-stone-muted leading-relaxed">{desc}</p>
          </div>

          {/* Amenities */}
          <div className="flex flex-col gap-4">
            <h2 className="font-serif font-semibold text-2xl text-emerald-deep">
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
            <div className="bg-cream border border-warm-border p-7 flex flex-col justify-between gap-4 min-h-[180px]">
              <p className="text-sm font-semibold text-emerald-deep">
                {property.zone}, Ciudad de Panamá
              </p>
              <p className="text-sm text-stone-muted">{mapNote}</p>
            </div>
          </div>
        </div>

        {/* Sticky Advisory Card */}
        <aside className="lg:col-span-4 lg:sticky lg:top-28 bg-white border border-warm-border p-7 flex flex-col gap-5 rounded-[2px]">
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
            <div className="bg-cream border border-champagne p-4 text-sm text-emerald-deep">
              {t.detail.sentMessage}
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="flex flex-col gap-4"
            >
              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-emerald-deep">{t.detail.formName}</label>
                <input
                  required
                  type="text"
                  className="bg-ivory border border-warm-border px-3.5 py-2.5 text-sm rounded-[2px] focus:outline-none focus:border-emerald-brand"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-emerald-deep">
                  {t.detail.formContact}
                </label>
                <input
                  required
                  type="text"
                  placeholder="+507 6000-0000"
                  className="bg-ivory border border-warm-border px-3.5 py-2.5 text-sm rounded-[2px] focus:outline-none focus:border-emerald-brand"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-emerald-deep">
                  {t.detail.formMessage}
                </label>
                <textarea
                  rows={3}
                  defaultValue={`Me interesa agendar una visita para ${title}.`}
                  className="bg-ivory border border-warm-border px-3.5 py-2.5 text-sm rounded-[2px] focus:outline-none focus:border-emerald-brand"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-emerald-brand hover:bg-emerald-deep text-white text-sm font-semibold py-3 rounded-[2px] cursor-pointer transition-colors"
              >
                {t.detail.scheduleVisit}
              </button>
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
    </div>
  );
}
