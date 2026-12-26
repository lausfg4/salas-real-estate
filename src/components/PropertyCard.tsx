"use client";

import Link from "next/link";
import { ArrowUpRight, Heart } from "lucide-react";
import { toast } from "sonner";
import { Property } from "@/data/properties";
import { useLanguage } from "@/context/LanguageContext";
import { useStore } from "@/context/StoreContext";

export function PropertyCard({ property }: { property: Property }) {
  const { locale, t } = useLanguage();
  const { favorites, toggleFavorite } = useStore();
  const isFav = favorites.includes(property.slug);
  const status = locale === "es" ? property.statusEs : property.statusEn;
  const title = locale === "es" ? property.titleEs : property.titleEn;
  const summary = locale === "es" ? property.summaryEs : property.summaryEn;

  const specs = [
    property.bedrooms > 0
      ? `${property.bedrooms} ${locale === "es" ? "rec." : "bd"}`
      : null,
    property.bathrooms
      ? `${property.bathrooms} ${locale === "es" ? "baños" : "ba"}`
      : null,
    property.area || null,
  ].filter(Boolean);

  return (
    <article className="group flex flex-col gap-4 h-full">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-emerald-deep rounded-[2px]">
        <Link href={`/propiedades/${property.slug}`} className="block w-full h-full">
          <img
            src={property.image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
          />
        </Link>
        <span className="absolute top-3.5 left-3.5 bg-ivory/95 text-emerald-deep text-[11px] font-medium tracking-[0.06em] px-2.5 py-1 rounded-[2px] pointer-events-none">
          {status}
        </span>
        <button
          type="button"
          onClick={() => {
            toggleFavorite(property.slug);
            if (isFav) {
              toast(locale === "es" ? "Quitada de guardadas" : "Removed from saved", {
                description: title,
              });
            } else {
              toast.success(locale === "es" ? "Propiedad guardada" : "Property saved", {
                description: title,
              });
            }
          }}
          aria-pressed={isFav}
          aria-label={
            isFav
              ? locale === "es"
                ? `Quitar ${title} de guardadas`
                : `Remove ${title} from saved`
              : locale === "es"
              ? `Guardar ${title}`
              : `Save ${title}`
          }
          className="absolute top-3 right-3 w-10 h-10 inline-flex items-center justify-center bg-ivory/92 hover:bg-ivory text-emerald-deep rounded-[2px] cursor-pointer transition-[transform,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.9]"
        >
          <Heart
            className={`w-4 h-4 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
              isFav ? "fill-emerald-brand text-emerald-brand scale-110" : ""
            }`}
          />
        </button>
      </div>

      <Link href={`/propiedades/${property.slug}`} className="flex flex-col flex-1 gap-1.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-medium text-champagne uppercase tracking-[0.12em]">
            {property.zone}
          </span>
          {specs.length > 0 && (
            <span className="text-xs text-stone-muted tabular-nums truncate">
              {specs.join(" · ")}
            </span>
          )}
        </div>
        <h3 className="font-serif font-medium text-xl text-charcoal leading-snug tracking-[-0.01em] group-hover:text-emerald-brand transition-colors">
          {title}
        </h3>
        <p className="text-sm text-stone-muted leading-relaxed line-clamp-2">{summary}</p>
        <div className="mt-auto pt-3.5 border-t border-warm-border flex items-center justify-between">
          <span className="text-lg font-semibold text-emerald-deep tabular-nums">
            {property.priceLabel}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-brand">
            {t.home.viewProperty}
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </Link>
    </article>
  );
}
