"use client";

import { useMemo, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { PropertyCard } from "./PropertyCard";
import { useLanguage } from "@/context/LanguageContext";
import { useStore } from "@/context/StoreContext";

interface CatalogViewProps {
  category: "proyecto" | "segunda";
}

export function CatalogView({ category }: CatalogViewProps) {
  const { locale, t } = useLanguage();
  const { properties } = useStore();
  const [zone, setZone] = useState("all");
  const [operation, setOperation] = useState("all");
  const [delivery, setDelivery] = useState("all");
  const [priceRange, setPriceRange] = useState("all");
  const [minBeds, setMinBeds] = useState("0");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const baseList = useMemo(
    () => properties.filter((p) => p.category === category),
    [properties, category]
  );

  const zones = useMemo(
    () => Array.from(new Set(baseList.map((p) => p.zone))),
    [baseList]
  );

  const filtered = useMemo(() => {
    return baseList.filter((p) => {
      if (zone !== "all" && p.zone !== zone) return false;
      if (operation !== "all" && p.operation !== operation) return false;
      if (delivery !== "all" && !p.deliveryEs.includes(delivery)) return false;
      if (priceRange === "under350" && p.priceNum > 350000) return false;
      if (priceRange === "350to600" && (p.priceNum < 350000 || p.priceNum > 600000)) return false;
      if (priceRange === "over600" && p.priceNum < 600000) return false;
      if (Number(minBeds) > 0 && p.bedrooms < Number(minBeds)) return false;
      return true;
    });
  }, [baseList, zone, operation, delivery, priceRange, minBeds]);

  const activeChips: { label: string; clear: () => void }[] = [];
  if (zone !== "all") activeChips.push({ label: zone, clear: () => setZone("all") });
  if (operation !== "all")
    activeChips.push({
      label: operation === "compra" ? t.quickSearch.buy : t.quickSearch.rent,
      clear: () => setOperation("all"),
    });
  if (delivery !== "all")
    activeChips.push({ label: `Entrega ${delivery}`, clear: () => setDelivery("all") });
  if (priceRange !== "all") {
    const pLabel =
      priceRange === "under350"
        ? "Hasta $350k"
        : priceRange === "350to600"
        ? "$350k – $600k"
        : "$600k+";
    activeChips.push({ label: pLabel, clear: () => setPriceRange("all") });
  }
  if (minBeds !== "0")
    activeChips.push({ label: `${minBeds}+ ${t.detail.bedrooms}`, clear: () => setMinBeds("0") });

  function clearAll() {
    setZone("all");
    setOperation("all");
    setDelivery("all");
    setPriceRange("all");
    setMinBeds("0");
  }

  const title = category === "proyecto" ? t.catalog.projectsTitle : t.catalog.resaleTitle;
  const subtitle = category === "proyecto" ? t.catalog.projectsSubtitle : t.catalog.resaleSubtitle;
  const resultWord =
    locale === "es"
      ? filtered.length === 1
        ? "resultado"
        : "resultados"
      : filtered.length === 1
      ? "result"
      : "results";

  const selectClass =
    "text-sm font-medium text-charcoal bg-ivory border border-warm-border px-3.5 py-2 rounded-[2px] focus:outline-none focus:border-emerald-brand cursor-pointer";

  return (
    <div>
      {/* Header Band */}
      <section className="bg-cream border-b border-warm-border py-14 md:py-16">
        <div className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-20 flex flex-col gap-5">
          <h1 className="font-serif font-bold text-4xl md:text-5xl text-emerald-deep">{title}</h1>
          <p className="text-base text-stone-muted max-w-2xl leading-relaxed">{subtitle}</p>

          {/* Mobile filter toggle */}
          <div className="md:hidden pt-2">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
              className="w-full flex items-center justify-between px-4 py-3 bg-white border border-warm-border rounded-[2px] text-sm font-semibold text-emerald-deep"
            >
              <span className="inline-flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4" />
                {t.catalog.filtersBtn}
                {activeChips.length > 0 ? ` (${activeChips.length})` : ""}
              </span>
              <span className="text-emerald-brand font-medium">
                {filtered.length} {resultWord}
              </span>
            </button>
          </div>

          {/* Compact Figma-style Filter Bar */}
          <div
            className={`${
              mobileFiltersOpen ? "flex" : "hidden md:inline-flex"
            } flex-col md:flex-row flex-wrap md:items-center gap-3 bg-white border border-warm-border p-3.5 rounded-[2px] mt-2 md:self-start`}
          >
            <select value={zone} onChange={(e) => setZone(e.target.value)} className={selectClass}>
              <option value="all">
                {locale === "es" ? "Zona: Todas" : "Area: All"}
              </option>
              {zones.map((z) => (
                <option key={z} value={z}>
                  {z}
                </option>
              ))}
            </select>

            {category === "proyecto" ? (
              <select
                value={delivery}
                onChange={(e) => setDelivery(e.target.value)}
                className={selectClass}
              >
                <option value="all">
                  {locale === "es" ? "Entrega: 2026 – 2027" : "Delivery: 2026 – 2027"}
                </option>
                <option value="2026">2026</option>
                <option value="2027">2027</option>
              </select>
            ) : (
              <select
                value={operation}
                onChange={(e) => setOperation(e.target.value)}
                className={selectClass}
              >
                <option value="all">
                  {locale === "es" ? "Operación: Compra / Alquiler" : "Operation: Buy / Rent"}
                </option>
                <option value="compra">{t.quickSearch.buy}</option>
                <option value="alquiler">{t.quickSearch.rent}</option>
              </select>
            )}

            <select
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
              className={selectClass}
            >
              <option value="all">
                {locale === "es" ? "Precio: Todos" : "Price: Any"}
              </option>
              <option value="under350">{locale === "es" ? "Hasta $350,000" : "Up to $350,000"}</option>
              <option value="350to600">$350,000 – $600,000</option>
              <option value="over600">{locale === "es" ? "Más de $600,000" : "Over $600,000"}</option>
            </select>

            <select
              value={minBeds}
              onChange={(e) => setMinBeds(e.target.value)}
              className={selectClass}
            >
              <option value="0">
                {locale === "es" ? "Recámaras: Todas" : "Bedrooms: Any"}
              </option>
              <option value="2">2+ {t.detail.bedrooms}</option>
              <option value="3">3+ {t.detail.bedrooms}</option>
              <option value="4">4+ {t.detail.bedrooms}</option>
            </select>

            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              className="bg-emerald-brand hover:bg-emerald-deep text-white text-sm font-semibold px-5 py-2 rounded-[2px] cursor-pointer transition-colors"
            >
              {locale === "es" ? "Aplicar filtros" : "Apply filters"}
            </button>
          </div>
        </div>
      </section>

      {/* Active Filters & Result Count + Grid */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-20 py-12 md:py-16 flex flex-col gap-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm font-semibold text-emerald-deep">
            {t.catalog.showing} {filtered.length} {resultWord}
          </p>
          {activeChips.length > 0 && (
            <div className="flex flex-wrap items-center gap-2.5">
              {activeChips.map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  onClick={chip.clear}
                  className="inline-flex items-center gap-1.5 bg-cream border border-champagne text-emerald-deep text-xs font-medium px-3 py-1.5 rounded-[2px] cursor-pointer"
                >
                  {chip.label}
                  <X className="w-3 h-3" />
                </button>
              ))}
              <button
                type="button"
                onClick={clearAll}
                className="text-xs font-semibold text-emerald-brand hover:underline pl-1 cursor-pointer"
              >
                {t.catalog.clearFilters}
              </button>
            </div>
          )}
        </div>

        {filtered.length === 0 ? (
          <div className="bg-white border border-warm-border p-12 text-center flex flex-col items-center gap-4">
            <p className="text-stone-muted">{t.catalog.noResults}</p>
            <button
              type="button"
              onClick={clearAll}
              className="bg-emerald-brand text-white text-sm font-semibold px-5 py-2.5 rounded-[2px] cursor-pointer"
            >
              {t.catalog.clearFilters}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {filtered.map((p) => (
              <PropertyCard key={p.slug} property={p} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
