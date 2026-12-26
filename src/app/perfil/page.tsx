"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { useStore } from "@/context/StoreContext";
import { PropertyCard } from "@/components/PropertyCard";
import { useLanguage } from "@/context/LanguageContext";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function PerfilPage() {
  const { user, logout, properties, favorites, recentlyViewed, leads } = useStore();
  const { locale } = useLanguage();
  const router = useRouter();
  const [prefZone, setPrefZone] = useState("Costa del Este");
  const [prefBudget, setPrefBudget] = useState("$300,000 – $600,000");
  const [prefSaved, setPrefSaved] = useState(false);

  if (!user) {
    return (
      <section className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-20 py-24 text-center flex flex-col items-center gap-5">
        <h1 className="font-serif font-bold text-3xl text-emerald-deep">
          {locale === "es" ? "Inicia sesión para ver tu perfil" : "Sign in to view your profile"}
        </h1>
        <Link
          href="/login"
          className="bg-emerald-brand text-white text-sm font-semibold px-6 py-3 rounded-[2px]"
        >
          {locale === "es" ? "Ir a iniciar sesión" : "Go to sign in"}
        </Link>
      </section>
    );
  }

  const favProps = properties.filter((p) => favorites.includes(p.slug));
  const recentProps = recentlyViewed
    .map((slug) => properties.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div>
      {/* Profile Header */}
      <section className="bg-cream border-b border-warm-border py-14 md:py-16">
        <div className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-20 flex flex-col sm:flex-row sm:items-end justify-between gap-5">
          <div className="flex flex-col gap-2">
            <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-champagne">
              {user.role === "admin" ? "Administradora" : "Perfil de cliente"}
            </span>
            <h1 className="font-serif font-medium text-3xl md:text-4xl lg:text-[42px] text-emerald-deep tracking-[-0.02em]">
              Hola, {user.name}
            </h1>
            <p className="text-sm text-stone-muted">{user.email}</p>
          </div>
          <div className="flex items-center gap-3">
            {user.role === "admin" && (
              <Link
                href="/admin"
                className="bg-champagne text-emerald-deep text-sm font-semibold px-5 py-2.5 rounded-[2px]"
              >
                Ir al Panel Admin
              </Link>
            )}
            <button
              type="button"
              onClick={() => {
                logout();
                router.push("/");
              }}
              className="border border-emerald-deep text-emerald-deep hover:bg-emerald-deep hover:text-ivory text-sm font-medium px-5 py-2.5 rounded-[2px] cursor-pointer transition-colors"
            >
              Cerrar sesión
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-20 py-14 flex flex-col gap-16">
        {/* 1. Recently Viewed */}
        <section className="flex flex-col gap-8">
          <h2 className="font-serif font-medium text-2xl md:text-3xl text-emerald-deep tracking-[-0.015em] pb-4 border-b border-warm-border">
            {locale === "es" ? "Propiedades vistas recientemente" : "Recently viewed properties"}
          </h2>
          {recentProps.length === 0 ? (
            <div className="bg-white border border-warm-border p-8 text-sm text-stone-muted flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span>
                Aún no has visitado ninguna propiedad. Explora el catálogo y aparecerán aquí.
              </span>
              <Link href="/proyectos" className="text-emerald-brand font-semibold hover:underline">
                Explorar propiedades
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-9">
              {recentProps.map((p) => (
                <PropertyCard key={p.slug} property={p} />
              ))}
            </div>
          )}
        </section>

        {/* 2. Saved / Favorites */}
        <section className="flex flex-col gap-8">
          <h2 className="font-serif font-medium text-2xl md:text-3xl text-emerald-deep tracking-[-0.015em] pb-4 border-b border-warm-border tabular-nums">
            {locale === "es" ? "Propiedades guardadas" : "Saved properties"} ({favProps.length})
          </h2>
          {favProps.length === 0 ? (
            <div className="bg-white border border-warm-border p-8 text-sm text-stone-muted">
              Haz clic en el corazón de cualquier propiedad para guardarla en tu lista de favoritas.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-9">
              {favProps.map((p) => (
                <PropertyCard key={p.slug} property={p} />
              ))}
            </div>
          )}
        </section>

        {/* 3. Search Preferences & Inquiries */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 bg-white border border-warm-border p-8 flex flex-col gap-5">
            <h2 className="font-serif font-bold text-2xl text-emerald-deep">
              Preferencias de búsqueda
            </h2>
            <p className="text-sm text-stone-muted">
              Cuéntale a Nilka qué estás buscando para recibir opciones filtradas antes de salir al
              mercado.
            </p>
            <div className="flex flex-col gap-3">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-emerald-deep">Zona preferida</label>
                <Select
                  value={prefZone}
                  onValueChange={(value) => {
                    setPrefZone(value);
                    setPrefSaved(false);
                  }}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Costa del Este">Costa del Este</SelectItem>
                    <SelectItem value="Santa María">Santa María</SelectItem>
                    <SelectItem value="Punta Pacífica">Punta Pacífica</SelectItem>
                    <SelectItem value="San Francisco">San Francisco</SelectItem>
                    <SelectItem value="Playa Blanca">Playa Blanca</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-emerald-deep">Presupuesto</label>
                <Select
                  value={prefBudget}
                  onValueChange={(value) => {
                    setPrefBudget(value);
                    setPrefSaved(false);
                  }}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Hasta $300,000">Hasta $300,000</SelectItem>
                    <SelectItem value="$300,000 – $600,000">$300,000 – $600,000</SelectItem>
                    <SelectItem value="Más de $600,000">Más de $600,000</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button
                type="button"
                className="mt-2 self-start"
                onClick={() => {
                  setPrefSaved(true);
                  toast.success("Preferencias guardadas", {
                    description: `${prefZone} · ${prefBudget}`,
                  });
                }}
              >
                Guardar preferencias
              </Button>
              {prefSaved && (
                <p className="text-xs font-medium text-emerald-brand">
                  Preferencias guardadas correctamente.
                </p>
              )}
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-warm-border p-8 flex flex-col gap-5">
            <h2 className="font-serif font-bold text-2xl text-emerald-deep">
              Mis solicitudes recientes
            </h2>
            {leads.length === 0 ? (
              <p className="text-sm text-stone-muted">No tienes solicitudes registradas.</p>
            ) : (
              <div className="flex flex-col divide-y divide-warm-border">
                {leads.slice(0, 4).map((l) => (
                  <div key={l.id} className="py-4 flex flex-col gap-1">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-emerald-deep">
                        {l.propertyTitle || "Solicitud de asesoría"}
                      </span>
                      <span className="text-xs text-stone-muted">{l.createdAt}</span>
                    </div>
                    <p className="text-sm text-stone-muted">{l.message}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
