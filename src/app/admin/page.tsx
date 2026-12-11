"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Trash2, PlusCircle, ShieldCheck, Search, Upload, X } from "lucide-react";
import { useStore, AuditAction, AuditEntity } from "@/context/StoreContext";
import { Property } from "@/data/properties";

export default function AdminPage() {
  const { user, logout, properties, addProperty, deleteProperty, leads, auditLogs } = useStore();
  const router = useRouter();
  const [tab, setTab] = useState<"publish" | "catalog" | "leads" | "audit">("publish");
  const [publishedMsg, setPublishedMsg] = useState("");

  // Audit filter state
  const [auditSearch, setAuditSearch] = useState("");
  const [auditActionFilter, setAuditActionFilter] = useState<"all" | AuditAction>("all");
  const [auditEntityFilter, setAuditEntityFilter] = useState<"all" | AuditEntity>("all");

  const filteredAudit = useMemo(() => {
    return auditLogs.filter((entry) => {
      if (auditActionFilter !== "all" && entry.action !== auditActionFilter) return false;
      if (auditEntityFilter !== "all" && entry.entity !== auditEntityFilter) return false;
      if (auditSearch.trim()) {
        const q = auditSearch.toLowerCase();
        const hay = `${entry.detail} ${entry.actor} ${entry.entity}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [auditLogs, auditActionFilter, auditEntityFilter, auditSearch]);

  // Form state for publishing a new project or property
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<"proyecto" | "segunda">("proyecto");
  const [operation, setOperation] = useState<"compra" | "alquiler">("compra");
  const [zone, setZone] = useState("Costa del Este");
  const [priceNum, setPriceNum] = useState("350000");
  const [bedrooms, setBedrooms] = useState("3");
  const [bathrooms, setBathrooms] = useState("3.5");
  const [area, setArea] = useState("180 m²");
  const [maintenance, setMaintenance] = useState("$290 / mes");
  const [delivery, setDelivery] = useState("Entrega 2027");
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  const [summary, setSummary] = useState("");

  function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          setUploadedImages((prev) => [...prev, reader.result as string]);
        }
      };
      reader.readAsDataURL(file);
    });
    e.target.value = "";
  }

  function removeImage(idx: number) {
    setUploadedImages((prev) => prev.filter((_, i) => i !== idx));
  }

  if (!user || user.role !== "admin") {
    return (
      <section className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-20 py-24 text-center flex flex-col items-center gap-5">
        <h1 className="font-serif font-bold text-3xl text-emerald-deep">
          Acceso exclusivo para Nilka Salas (Administradora)
        </h1>
        <p className="text-sm text-stone-muted max-w-md">
          Inicia sesión con la cuenta de administradora para publicar nuevos proyectos, propiedades
          y revisar solicitudes.
        </p>
        <Link
          href="/login"
          className="bg-emerald-brand text-white text-sm font-semibold px-6 py-3 rounded-[2px]"
        >
          Iniciar sesión como Admin
        </Link>
      </section>
    );
  }

  function handlePublish(e: React.FormEvent) {
    e.preventDefault();
    const num = Number(priceNum) || 0;
    const formattedPrice =
      operation === "alquiler"
        ? `$${num.toLocaleString("en-US")} / mes`
        : category === "proyecto"
        ? `Desde $${num.toLocaleString("en-US")}`
        : `$${num.toLocaleString("en-US")}`;

    const slug =
      title
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "") +
      "-" +
      Date.now().toString().slice(-4);

    const newProp: Property = {
      slug,
      category,
      operation,
      statusEs: category === "proyecto" ? "Nuevo proyecto" : operation === "alquiler" ? "Alquiler" : "Venta",
      statusEn: category === "proyecto" ? "New project" : operation === "alquiler" ? "For Rent" : "For Sale",
      titleEs: title.trim(),
      titleEn: title.trim(),
      zone,
      priceLabel: formattedPrice,
      priceNum: num,
      bedrooms: Number(bedrooms) || 2,
      bathrooms,
      area,
      parking: 2,
      maintenance,
      deliveryEs: delivery,
      deliveryEn: delivery,
      summaryEs: summary.trim() || `${bedrooms} recámaras, ${area} en ${zone}.`,
      summaryEn: summary.trim() || `${bedrooms} bedrooms, ${area} in ${zone}.`,
      descriptionEs: summary.trim() || `Propiedad exclusiva en ${zone}, publicada directamente por Nilka Salas.`,
      descriptionEn: summary.trim() || `Exclusive property in ${zone}, listed directly by Nilka Salas.`,
      amenitiesEs: ["Seguridad 24/7", "Área social completa", "Excelente ubicación"],
      amenitiesEn: ["24/7 security", "Full social amenities", "Prime location"],
      mapNoteEs: `Ubicada en ${zone}, Panamá.`,
      mapNoteEn: `Located in ${zone}, Panama.`,
      image: uploadedImages[0] || "/images/hero-tower.jpg",
      gallery:
        uploadedImages.length > 0
          ? uploadedImages
          : ["/images/hero-tower.jpg", "/images/penthouse.jpg", "/images/apartment.jpg"],
    };

    addProperty(newProp);
    setTitle("");
    setSummary("");
    setUploadedImages([]);
    setPublishedMsg(`“${newProp.titleEs}” se publicó correctamente y ya aparece en el catálogo.`);
  }

  return (
    <div>
      {/* Admin Header */}
      <section className="bg-emerald-deep text-ivory py-12">
        <div className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-semibold text-champagne">Panel de Administración</span>
            <h1 className="font-serif font-bold text-3xl md:text-4xl text-ivory">
              Bienvenida, {user.name}
            </h1>
            <p className="text-sm text-cream/80">
              {properties.length} publicaciones activas — {leads.length} solicitudes recibidas
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              logout();
              router.push("/");
            }}
            className="border border-champagne text-ivory hover:bg-champagne hover:text-emerald-deep text-sm font-medium px-5 py-2.5 rounded-[2px] self-start sm:self-auto cursor-pointer transition-colors"
          >
            Cerrar sesión
          </button>
        </div>
      </section>

      {/* Tabs */}
      <div className="bg-white border-b border-warm-border">
        <div className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-20 flex items-center gap-8">
          {[
            { id: "publish", label: "Publicar proyecto o propiedad" },
            { id: "catalog", label: `Catálogo actual (${properties.length})` },
            { id: "leads", label: `Solicitudes / Leads (${leads.length})` },
            { id: "audit", label: `Auditoría (${auditLogs.length})` },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id as typeof tab)}
              className={`py-4 text-sm font-semibold border-b-2 cursor-pointer transition-colors ${
                tab === item.id
                  ? "border-champagne text-emerald-deep"
                  : "border-transparent text-stone-muted hover:text-emerald-deep"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-20 py-12">
        {tab === "publish" && (
          <form
            onSubmit={handlePublish}
            className="max-w-3xl bg-white border border-warm-border p-8 md:p-10 flex flex-col gap-6"
          >
            <div className="flex items-center gap-2.5">
              <PlusCircle className="w-5 h-5 text-emerald-brand" />
              <h2 className="font-serif font-bold text-2xl text-emerald-deep">
                Nueva publicación
              </h2>
            </div>

            {publishedMsg && (
              <div className="bg-cream border border-champagne p-4 text-sm text-emerald-deep">
                {publishedMsg}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-emerald-deep">
                  Nombre del proyecto o propiedad
                </label>
                <input
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Ej. Residencial Palma Real"
                  className="bg-ivory border border-warm-border px-3.5 py-2.5 text-sm rounded-[2px]"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-emerald-deep">Categoría</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as "proyecto" | "segunda")}
                  className="bg-ivory border border-warm-border px-3.5 py-2.5 text-sm rounded-[2px]"
                >
                  <option value="proyecto">Proyecto nuevo</option>
                  <option value="segunda">Propiedad de segunda mano</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-emerald-deep">Operación</label>
                <select
                  value={operation}
                  onChange={(e) => setOperation(e.target.value as "compra" | "alquiler")}
                  className="bg-ivory border border-warm-border px-3.5 py-2.5 text-sm rounded-[2px]"
                >
                  <option value="compra">Venta</option>
                  <option value="alquiler">Alquiler</option>
                </select>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-emerald-deep">Zona</label>
                <input
                  required
                  value={zone}
                  onChange={(e) => setZone(e.target.value)}
                  className="bg-ivory border border-warm-border px-3.5 py-2.5 text-sm rounded-[2px]"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-emerald-deep">Precio (USD)</label>
                <input
                  required
                  type="number"
                  value={priceNum}
                  onChange={(e) => setPriceNum(e.target.value)}
                  className="bg-ivory border border-warm-border px-3.5 py-2.5 text-sm rounded-[2px]"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-emerald-deep">Recámaras</label>
                <input
                  value={bedrooms}
                  onChange={(e) => setBedrooms(e.target.value)}
                  className="bg-ivory border border-warm-border px-3 py-2 text-sm rounded-[2px]"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-emerald-deep">Baños</label>
                <input
                  value={bathrooms}
                  onChange={(e) => setBathrooms(e.target.value)}
                  className="bg-ivory border border-warm-border px-3 py-2 text-sm rounded-[2px]"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-emerald-deep">Área</label>
                <input
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  className="bg-ivory border border-warm-border px-3 py-2 text-sm rounded-[2px]"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-emerald-deep">Entrega</label>
                <input
                  value={delivery}
                  onChange={(e) => setDelivery(e.target.value)}
                  className="bg-ivory border border-warm-border px-3 py-2 text-sm rounded-[2px]"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-emerald-deep">Mantenimiento</label>
              <input
                value={maintenance}
                onChange={(e) => setMaintenance(e.target.value)}
                className="bg-ivory border border-warm-border px-3.5 py-2.5 text-sm rounded-[2px] max-w-xs"
              />
            </div>

            {/* Multi-image uploader */}
            <div className="flex flex-col gap-2.5">
              <label className="text-xs font-semibold text-emerald-deep">
                Fotografías de la propiedad (la primera será la portada)
              </label>
              <label className="flex flex-col items-center justify-center gap-2 border border-dashed border-champagne bg-ivory hover:bg-cream/60 px-6 py-7 rounded-[2px] cursor-pointer transition-colors">
                <Upload className="w-5 h-5 text-emerald-brand" />
                <span className="text-sm font-medium text-emerald-deep">
                  Haz clic para subir una o varias imágenes
                </span>
                <span className="text-xs text-stone-muted">JPG, PNG o WebP</span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </label>

              {uploadedImages.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                  {uploadedImages.map((src, idx) => (
                    <div
                      key={idx}
                      className="relative aspect-[4/3] bg-emerald-deep rounded-[2px] overflow-hidden border border-warm-border"
                    >
                      <img src={src} alt={`Foto ${idx + 1}`} className="w-full h-full object-cover" />
                      {idx === 0 && (
                        <span className="absolute bottom-1.5 left-1.5 bg-champagne text-emerald-deep text-[10px] font-semibold px-2 py-0.5">
                          Portada
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => removeImage(idx)}
                        aria-label="Quitar imagen"
                        className="absolute top-1.5 right-1.5 p-1 bg-ivory/90 hover:bg-ivory text-emerald-deep rounded-[2px] cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-emerald-deep">Descripción</label>
              <textarea
                rows={3}
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="Describe los puntos fuertes, vistas y amenidades..."
                className="bg-ivory border border-warm-border px-3.5 py-2.5 text-sm rounded-[2px]"
              />
            </div>

            <button
              type="submit"
              className="bg-emerald-brand hover:bg-emerald-deep text-white text-sm font-semibold px-7 py-3.5 rounded-[2px] self-start cursor-pointer transition-colors"
            >
              Publicar ahora
            </button>
          </form>
        )}

        {tab === "catalog" && (
          <div className="bg-white border border-warm-border divide-y divide-warm-border">
            {properties.map((p) => (
              <div
                key={p.slug}
                className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={p.image}
                    alt={p.titleEs}
                    className="w-20 h-14 object-cover rounded-[2px] bg-emerald-deep"
                  />
                  <div>
                    <p className="font-serif font-semibold text-lg text-emerald-deep">{p.titleEs}</p>
                    <p className="text-xs text-stone-muted">
                      {p.category === "proyecto" ? "Proyecto nuevo" : "Segunda mano"} — {p.zone} —{" "}
                      {p.priceLabel}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Link
                    href={`/propiedades/${p.slug}`}
                    className="text-xs font-semibold text-emerald-brand hover:underline"
                  >
                    Ver ficha
                  </Link>
                  <button
                    type="button"
                    onClick={() => deleteProperty(p.slug)}
                    className="p-2 text-stone-muted hover:text-red-700 cursor-pointer"
                    aria-label="Eliminar publicación"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "leads" && (
          <div className="bg-white border border-warm-border divide-y divide-warm-border">
            {leads.map((l) => (
              <div key={l.id} className="p-6 flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-emerald-deep text-sm">
                    {l.name} — {l.contact}
                  </span>
                  <span className="text-xs text-stone-muted">{l.createdAt}</span>
                </div>
                {l.propertyTitle && (
                  <span className="text-xs font-medium text-champagne">{l.propertyTitle}</span>
                )}
                <p className="text-sm text-stone-muted">{l.message}</p>
              </div>
            ))}
          </div>
        )}

        {tab === "audit" && (
          <div className="flex flex-col gap-6">
            {/* Audit Filter Bar */}
            <div className="bg-white border border-warm-border p-4 flex flex-col md:flex-row md:items-center gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-stone-muted absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={auditSearch}
                  onChange={(e) => setAuditSearch(e.target.value)}
                  placeholder="Buscar por acción, propiedad o usuario..."
                  className="w-full bg-ivory border border-warm-border pl-9 pr-3.5 py-2 text-sm rounded-[2px] focus:outline-none focus:border-emerald-brand"
                />
              </div>

              <select
                value={auditActionFilter}
                onChange={(e) => setAuditActionFilter(e.target.value as "all" | AuditAction)}
                className="bg-ivory border border-warm-border px-3.5 py-2 text-sm rounded-[2px] cursor-pointer"
              >
                <option value="all">Acción: Todas</option>
                <option value="publicar">Publicación</option>
                <option value="eliminar">Eliminación</option>
                <option value="sesion">Sesión</option>
                <option value="solicitud">Solicitud</option>
              </select>

              <select
                value={auditEntityFilter}
                onChange={(e) => setAuditEntityFilter(e.target.value as "all" | AuditEntity)}
                className="bg-ivory border border-warm-border px-3.5 py-2 text-sm rounded-[2px] cursor-pointer"
              >
                <option value="all">Módulo: Todos</option>
                <option value="Proyecto">Proyecto</option>
                <option value="Propiedad">Propiedad</option>
                <option value="Lead">Lead</option>
                <option value="Sistema">Sistema</option>
              </select>

              {(auditSearch || auditActionFilter !== "all" || auditEntityFilter !== "all") && (
                <button
                  type="button"
                  onClick={() => {
                    setAuditSearch("");
                    setAuditActionFilter("all");
                    setAuditEntityFilter("all");
                  }}
                  className="text-xs font-semibold text-emerald-brand hover:underline px-2 cursor-pointer"
                >
                  Limpiar filtros
                </button>
              )}
            </div>

            <div className="flex items-center justify-between text-xs font-semibold text-emerald-deep">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-brand" />
                Mostrando {filteredAudit.length}{" "}
                {filteredAudit.length === 1 ? "registro" : "registros"} de auditoría
              </span>
            </div>

            {/* Audit Log List */}
            <div className="bg-white border border-warm-border divide-y divide-warm-border">
              {filteredAudit.length === 0 ? (
                <div className="p-8 text-center text-sm text-stone-muted">
                  No hay registros de auditoría que coincidan con los filtros seleccionados.
                </div>
              ) : (
                filteredAudit.map((entry) => {
                  const badgeStyle =
                    entry.action === "publicar"
                      ? "bg-emerald-brand/10 text-emerald-deep border-emerald-brand/30"
                      : entry.action === "eliminar"
                      ? "bg-red-50 text-red-800 border-red-200"
                      : entry.action === "solicitud"
                      ? "bg-champagne/20 text-emerald-deep border-champagne"
                      : "bg-cream text-stone-muted border-warm-border";

                  const actionLabel =
                    entry.action === "publicar"
                      ? "Publicación"
                      : entry.action === "eliminar"
                      ? "Eliminación"
                      : entry.action === "solicitud"
                      ? "Solicitud"
                      : "Sesión";

                  return (
                    <div
                      key={entry.id}
                      className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="flex flex-col gap-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`text-[11px] font-semibold px-2.5 py-0.5 border rounded-[2px] ${badgeStyle}`}
                          >
                            {actionLabel}
                          </span>
                          <span className="text-xs font-medium text-champagne">{entry.entity}</span>
                          <span className="text-xs text-stone-muted">por {entry.actor}</span>
                        </div>
                        <p className="text-sm text-charcoal">{entry.detail}</p>
                      </div>
                      <span className="text-xs text-stone-muted shrink-0">{entry.timestamp}</span>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
