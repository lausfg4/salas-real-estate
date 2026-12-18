"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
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

  return (
    <div className="group flex flex-col gap-4 relative">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-emerald-deep rounded-[2px]">
        <Link href={`/propiedades/${property.slug}`} className="block w-full h-full">
          <img
            src={property.image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        </Link>
        <span className="absolute top-4 left-4 bg-ivory text-emerald-deep text-xs font-medium px-3 py-1 pointer-events-none">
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
          aria-label={isFav ? "Quitar de guardadas" : "Guardar propiedad"}
          className="absolute top-3.5 right-3.5 p-2 bg-ivory/90 hover:bg-ivory text-emerald-deep rounded-[2px] cursor-pointer transition-colors"
        >
          <Heart className={`w-4 h-4 ${isFav ? "fill-emerald-brand text-emerald-brand" : ""}`} />
        </button>
      </div>

      <Link href={`/propiedades/${property.slug}`} className="flex flex-col gap-1.5">
        <span className="text-xs font-medium text-champagne">{property.zone}</span>
        <h3 className="font-serif font-semibold text-xl text-charcoal group-hover:text-emerald-brand transition-colors">
          {title}
        </h3>
        <p className="text-sm text-stone-muted line-clamp-2">{summary}</p>
        <div className="mt-2 pt-3 border-t border-warm-border flex items-center justify-between">
          <span className="text-lg font-semibold text-emerald-deep">{property.priceLabel}</span>
          <span className="text-xs font-semibold text-emerald-brand group-hover:underline">
            {t.home.viewProperty}
          </span>
        </div>
      </Link>
    </div>
  );
}
