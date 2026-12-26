"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { SlidersHorizontal, X } from "lucide-react";
import { PropertyCard } from "./PropertyCard";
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
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

interface CatalogViewProps {
  category: "proyecto" | "segunda";
}

function CatalogViewInner({ category }: CatalogViewProps) {
  const { locale, t } = useLanguage();
  const { properties } = useStore();
  const searchParams = useSearchParams();
  const [zone, setZone] = useState("all");
  const [operation, setOperation] = useState("all");
  const [delivery, setDelivery] = useState("all");
  const [priceRange, setPriceRange] = useState("all");
  const [minBeds, setMinBeds] = useState("0");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    const opParam = searchParams.get("op");
    const zoneParam = searchParams.get("zona");
    if (opParam === "compra" || opParam === "alquiler") {
      setOperation(opParam);
    }
    if (zoneParam) {
      setZone(zoneParam);
    }
  }, [searchParams]);

  const baseList = useMemo(
    () =>
      properties.filter(
        (p) => p.category === category && p.listingStatus !== "borrador"
      ),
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

  const filterSelects = (isMobile: boolean) => (
    <>
      <Select value={zone} onValueChange={setZone}>
        <SelectTrigger className={isMobile ? "w-full" : "w-[180px]"}>
          <SelectValue placeholder={locale === "es" ? "Zona: Todas" : "Area: All"} />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">
            {locale === "es" ? "Zona: Todas" : "Area: All"}
          </SelectItem>
          {zones.map((z) => (
            <SelectItem key={z} value={z}>
              {z}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {category === "proyecto" ? (
        <Select value={delivery} onValueChange={setDelivery}>
          <SelectTrigger className={isMobile ? "w-full" : "w-[195px]"}>
            <SelectValue
              placeholder={
                locale === "es" ? "Entrega: 2026 – 2027" : "Delivery: 2026 – 2027"
              }
            />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">
              {locale === "es" ? "Entrega: 2026 – 2027" : "Delivery: 2026 – 2027"}
            </SelectItem>
            <SelectItem value="2026">2026</SelectItem>
            <SelectItem value="2027">2027</SelectItem>
          </SelectContent>
        </Select>
      ) : (
        <Select value={operation} onValueChange={setOperation}>
          <SelectTrigger className={isMobile ? "w-full" : "w-[225px]"}>
            <SelectValue
              placeholder={
                locale === "es" ? "Operación: Compra / Alquiler" : "Operation: Buy / Rent"
              }
            />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">
              {locale === "es" ? "Operación: Compra / Alquiler" : "Operation: Buy / Rent"}
            </SelectItem>
            <SelectItem value="compra">{t.quickSearch.buy}</SelectItem>
            <SelectItem value="alquiler">{t.quickSearch.rent}</SelectItem>
          </SelectContent>
        </Select>
      )}

      <Select value={priceRange} onValueChange={setPriceRange}>
        <SelectTrigger className={isMobile ? "w-full" : "w-[185px]"}>
          <SelectValue placeholder={locale === "es" ? "Precio: Todos" : "Price: Any"} />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">
            {locale === "es" ? "Precio: Todos" : "Price: Any"}
          </SelectItem>
          <SelectItem value="under350">
            {locale === "es" ? "Hasta $350,000" : "Up to $350,000"}
          </SelectItem>
          <SelectItem value="350to600">$350,000 – $600,000</SelectItem>
          <SelectItem value="over600">
            {locale === "es" ? "Más de $600,000" : "Over $600,000"}
          </SelectItem>
        </SelectContent>
      </Select>

      <Select value={minBeds} onValueChange={setMinBeds}>
        <SelectTrigger className={isMobile ? "w-full" : "w-[180px]"}>
          <SelectValue placeholder={locale === "es" ? "Recámaras: Todas" : "Bedrooms: Any"} />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="0">
            {locale === "es" ? "Recámaras: Todas" : "Bedrooms: Any"}
          </SelectItem>
          <SelectItem value="2">2+ {t.detail.bedrooms}</SelectItem>
          <SelectItem value="3">3+ {t.detail.bedrooms}</SelectItem>
          <SelectItem value="4">4+ {t.detail.bedrooms}</SelectItem>
        </SelectContent>
      </Select>
    </>
  );

  return (
    <div>
      {/* Header Band */}
      <section className="bg-cream border-b border-warm-border py-16 md:py-20">
        <div className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-20 flex flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-champagne">
              {category === "proyecto"
                ? locale === "es"
                  ? "Desarrollos seleccionados"
                  : "Curated developments"
                : locale === "es"
                ? "Portafolio residencial"
                : "Residential portfolio"}
            </span>
            <span className="text-xs font-medium text-stone-muted tabular-nums">
              {filtered.length} {resultWord}
            </span>
          </div>
          <h1 className="font-serif font-medium text-4xl md:text-5xl lg:text-[54px] text-emerald-deep leading-[1.08] tracking-[-0.02em]">
            {title}
          </h1>
          <p className="text-base md:text-lg text-stone-muted max-w-2xl leading-relaxed">{subtitle}</p>

          {/* Mobile filter drawer (shadcn Sheet) */}
          <div className="md:hidden pt-2">
            <Sheet open={mobileFiltersOpen} onOpenChange={setMobileFiltersOpen}>
              <SheetTrigger asChild>
                <button
                  type="button"
                  className="w-full flex items-center justify-between px-4 py-3 bg-white border border-warm-border rounded-[2px] text-sm font-semibold text-emerald-deep cursor-pointer hover:border-champagne transition-colors"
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
              </SheetTrigger>
              <SheetContent side="right">
                <SheetHeader>
                  <SheetTitle>{t.catalog.filtersBtn}</SheetTitle>
                  <SheetDescription>
                    {t.catalog.showing} {filtered.length} {resultWord}
                  </SheetDescription>
                </SheetHeader>
                <div className="flex flex-col gap-3 pt-2">{filterSelects(true)}</div>
                <div className="mt-auto flex flex-col gap-2.5 pt-4 border-t border-warm-border">
                  <Button
                    type="button"
                    onClick={() => setMobileFiltersOpen(false)}
                    className="w-full"
                  >
                    {locale === "es" ? `Ver ${filtered.length} ${resultWord}` : `View ${filtered.length} ${resultWord}`}
                  </Button>
                  {activeChips.length > 0 && (
                    <Button
                      type="button"
                      variant="outline"
                      onClick={clearAll}
                      className="w-full"
                    >
                      {t.catalog.clearFilters}
                    </Button>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>

          {/* Desktop Filter Bar */}
          <div className="hidden md:inline-flex flex-wrap items-center gap-3 bg-ivory border border-warm-border p-3 rounded-[2px] mt-3 self-start">
            {filterSelects(false)}
            {activeChips.length > 0 && (
              <Button type="button" variant="ghost" size="sm" onClick={clearAll}>
                {t.catalog.clearFilters}
              </Button>
            )}
          </div>
        </div>
      </section>

      {/* Active Filters & Result Count + Grid */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-20 py-14 md:py-20 flex flex-col gap-10">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-warm-border">
          <p className="text-sm font-medium text-emerald-deep tabular-nums">
            {t.catalog.showing} <strong className="font-semibold">{filtered.length}</strong> {resultWord}
          </p>
          {activeChips.length > 0 && (
            <div className="flex flex-wrap items-center gap-2.5">
              {activeChips.map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  onClick={chip.clear}
                  className="inline-flex items-center gap-1.5 bg-cream border border-champagne text-emerald-deep text-xs font-medium px-3 py-1.5 rounded-[2px] cursor-pointer hover:bg-warm-border/50 transition-colors"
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
            <Button type="button" onClick={clearAll}>
              {t.catalog.clearFilters}
            </Button>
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

export function CatalogView({ category }: CatalogViewProps) {
  return (
    <Suspense fallback={<div className="min-h-[60vh] bg-ivory" />}>
      <CatalogViewInner category={category} />
    </Suspense>
  );
}
