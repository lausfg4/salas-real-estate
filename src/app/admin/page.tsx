"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Trash2, PlusCircle, ShieldCheck, Search, Upload, X, ExternalLink, Pencil } from "lucide-react";
import { toast } from "sonner";
import { useStore, AuditAction, AuditEntity } from "@/context/StoreContext";
import { Property } from "@/data/properties";
import { uploadPropertyImage } from "@/lib/storage";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

export default function AdminPage() {
  const { user, logout, properties, addProperty, updateProperty, deleteProperty, leads, auditLogs } = useStore();
  const router = useRouter();
  const [tab, setTab] = useState<"publish" | "catalog" | "leads" | "audit">("publish");
  const [editingProp, setEditingProp] = useState<Property | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editZone, setEditZone] = useState("");
  const [editPriceNum, setEditPriceNum] = useState("");
  const [editOperation, setEditOperation] = useState<"compra" | "alquiler">("compra");
  const [editCategory, setEditCategory] = useState<"proyecto" | "segunda">("proyecto");
  const [editStatus, setEditStatus] = useState<NonNullable<Property["listingStatus"]>>("publicada");
  const [editBedrooms, setEditBedrooms] = useState("");
  const [editBathrooms, setEditBathrooms] = useState("");
  const [editArea, setEditArea] = useState("");
  const [editMaintenance, setEditMaintenance] = useState("");
  const [editDelivery, setEditDelivery] = useState("");
  const [editSummary, setEditSummary] = useState("");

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
  const [listingStatus, setListingStatus] = useState<NonNullable<Property["listingStatus"]>>("publicada");

  function formatPriceLabel(num: number, cat: "proyecto" | "segunda", op: "compra" | "alquiler") {
    if (op === "alquiler") return `$${num.toLocaleString("en-US")} / mes`;
    if (cat === "proyecto") return `Desde $${num.toLocaleString("en-US")}`;
    return `$${num.toLocaleString("en-US")}`;
  }

  function openEditDialog(p: Property) {
    setEditingProp(p);
    setEditTitle(p.titleEs);
    setEditZone(p.zone);
    setEditPriceNum(String(p.priceNum));
    setEditOperation(p.operation);
    setEditCategory(p.category);
    setEditStatus(p.listingStatus || "publicada");
    setEditBedrooms(String(p.bedrooms));
    setEditBathrooms(p.bathrooms);
    setEditArea(p.area);
    setEditMaintenance(p.maintenance);
    setEditDelivery(p.deliveryEs);
    setEditSummary(p.summaryEs);
  }

  function handleSaveEdit(e: React.FormEvent) {
    e.preventDefault();
    if (!editingProp) return;
    const num = Number(editPriceNum) || 0;
    updateProperty(editingProp.slug, {
      titleEs: editTitle.trim(),
      titleEn: editTitle.trim(),
      zone: editZone.trim(),
      category: editCategory,
      operation: editOperation,
      priceNum: num,
      priceLabel: formatPriceLabel(num, editCategory, editOperation),
      bedrooms: Number(editBedrooms) || 2,
      bathrooms: editBathrooms,
      area: editArea,
      maintenance: editMaintenance,
      deliveryEs: editDelivery,
      deliveryEn: editDelivery,
      summaryEs: editSummary.trim(),
      summaryEn: editSummary.trim(),
      listingStatus: editStatus,
    });
    toast.success("Publicación actualizada", {
      description: `Se guardaron los cambios en “${editTitle.trim()}”.`,
    });
    setEditingProp(null);
  }

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    for (const file of Array.from(files)) {
      const url = await uploadPropertyImage(file);
      setUploadedImages((prev) => [...prev, url]);
    }
    toast.success(
      files.length === 1 ? "Imagen agregada" : `${files.length} imágenes agregadas`
    );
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
          className="bg-emerald-brand hover:bg-emerald-deep text-white text-sm font-semibold px-6 py-3 rounded-[2px] transition-colors"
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
      listingStatus,
    };

    addProperty(newProp);
    setTitle("");
    setSummary("");
    setUploadedImages([]);
    setListingStatus("publicada");
    toast.success(listingStatus === "borrador" ? "Guardada como borrador" : "Publicación creada", {
      description:
        listingStatus === "borrador"
          ? `“${newProp.titleEs}” está oculta hasta que la publiques.`
          : `“${newProp.titleEs}” ya aparece en el catálogo.`,
    });
  }

  function handleDeleteProperty(slug: string, propTitle: string) {
    deleteProperty(slug);
    toast("Publicación eliminada", {
      description: `Se eliminó “${propTitle}” del catálogo.`,
    });
  }

  const inputClass =
    "bg-ivory border border-warm-border px-3.5 py-2.5 text-sm rounded-[2px] text-charcoal focus:outline-none focus:border-emerald-brand focus:ring-2 focus:ring-emerald-brand/15 transition-colors";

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

      {/* Tabs Navigation & Content */}
      <Tabs
        value={tab}
        onValueChange={(value) => setTab(value as typeof tab)}
        className="w-full"
      >
        <div className="bg-white border-b border-warm-border">
          <div className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-20">
            <TabsList className="border-b-0">
              <TabsTrigger value="publish">Publicar proyecto o propiedad</TabsTrigger>
              <TabsTrigger value="catalog">Catálogo actual ({properties.length})</TabsTrigger>
              <TabsTrigger value="leads">Solicitudes / Leads ({leads.length})</TabsTrigger>
              <TabsTrigger value="audit">Auditoría ({auditLogs.length})</TabsTrigger>
            </TabsList>
          </div>
        </div>

        <section className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-20 py-12">
          {/* Publish Tab */}
          <TabsContent value="publish">
            <form
              onSubmit={handlePublish}
              className="max-w-3xl bg-white border border-warm-border rounded-[2px] p-8 md:p-10 flex flex-col gap-6"
            >
              <div className="flex items-center gap-2.5">
                <PlusCircle className="w-5 h-5 text-emerald-brand" />
                <h2 className="font-serif font-bold text-2xl text-emerald-deep">
                  Nueva publicación
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-emerald-deep">
                    Nombre del proyecto o propiedad
                  </label>
                  <input
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Ej. Residencial Palma Real"
                    className={inputClass}
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-emerald-deep">Categoría</label>
                  <Select
                    value={category}
                    onValueChange={(value) => setCategory(value as "proyecto" | "segunda")}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="proyecto">Proyecto nuevo</SelectItem>
                      <SelectItem value="segunda">Propiedad de segunda mano</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-emerald-deep">Operación</label>
                  <Select
                    value={operation}
                    onValueChange={(value) => setOperation(value as "compra" | "alquiler")}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="compra">Venta</SelectItem>
                      <SelectItem value="alquiler">Alquiler</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-emerald-deep">Zona</label>
                  <input
                    required
                    value={zone}
                    onChange={(e) => setZone(e.target.value)}
                    className={inputClass}
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-emerald-deep">Precio (USD)</label>
                  <input
                    required
                    type="number"
                    value={priceNum}
                    onChange={(e) => setPriceNum(e.target.value)}
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-emerald-deep">Recámaras</label>
                  <input
                    value={bedrooms}
                    onChange={(e) => setBedrooms(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-emerald-deep">Baños</label>
                  <input
                    value={bathrooms}
                    onChange={(e) => setBathrooms(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-emerald-deep">Área</label>
                  <input
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-emerald-deep">Entrega</label>
                  <input
                    value={delivery}
                    onChange={(e) => setDelivery(e.target.value)}
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-emerald-deep">Mantenimiento</label>
                  <input
                    value={maintenance}
                    onChange={(e) => setMaintenance(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-emerald-deep">
                    Estado inicial
                  </label>
                  <Select
                    value={listingStatus}
                    onValueChange={(value) =>
                      setListingStatus(value as NonNullable<Property["listingStatus"]>)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="publicada">Publicada (visible)</SelectItem>
                      <SelectItem value="borrador">Borrador (oculta para revisión)</SelectItem>
                      <SelectItem value="reservada">Reservada</SelectItem>
                      <SelectItem value="vendida">Vendida</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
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
                        <img
                          src={src}
                          alt={`Foto ${idx + 1}`}
                          className="w-full h-full object-cover"
                        />
                        {idx === 0 && (
                          <span className="absolute bottom-1.5 left-1.5 bg-champagne text-emerald-deep text-[10px] font-semibold px-2 py-0.5 rounded-[2px]">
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

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-emerald-deep">Descripción</label>
                <textarea
                  rows={3}
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder="Describe los puntos fuertes, vistas y amenidades..."
                  className={inputClass}
                />
              </div>

              <Button type="submit" size="lg" className="self-start">
                Publicar ahora
              </Button>
            </form>
          </TabsContent>

          {/* Catalog Tab */}
          <TabsContent value="catalog">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead>Propiedad</TableHead>
                  <TableHead>Tipo</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead>Zona</TableHead>
                  <TableHead>Precio</TableHead>
                  <TableHead className="text-right">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {properties.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center text-stone-muted py-10">
                      Aún no hay publicaciones en el catálogo.
                    </TableCell>
                  </TableRow>
                ) : (
                  properties.map((p) => (
                    <TableRow key={p.slug}>
                      <TableCell>
                        <div className="flex items-center gap-3.5">
                          <img
                            src={p.image}
                            alt={p.titleEs}
                            className="w-16 h-12 object-cover rounded-[2px] bg-emerald-deep shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="font-serif font-semibold text-base text-emerald-deep truncate">
                              {p.titleEs}
                            </p>
                            <p className="text-xs text-stone-muted">
                              {p.bedrooms} rec · {p.bathrooms} baños · {p.area}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={p.category === "proyecto" ? "default" : "champagne"}>
                          {p.category === "proyecto" ? "Proyecto" : "Segunda mano"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Select
                          value={p.listingStatus || "publicada"}
                          onValueChange={(value) => {
                            const nextStatus = value as NonNullable<Property["listingStatus"]>;
                            updateProperty(p.slug, { listingStatus: nextStatus });
                            toast.success("Estado actualizado", {
                              description: `“${p.titleEs}” ahora está como ${nextStatus}.`,
                            });
                          }}
                        >
                          <SelectTrigger className="h-8 w-[125px] text-xs">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="publicada">Publicada</SelectItem>
                            <SelectItem value="borrador">Borrador</SelectItem>
                            <SelectItem value="reservada">Reservada</SelectItem>
                            <SelectItem value="vendida">Vendida</SelectItem>
                          </SelectContent>
                        </Select>
                      </TableCell>
                      <TableCell className="text-stone-muted whitespace-nowrap">{p.zone}</TableCell>
                      <TableCell className="font-semibold text-emerald-deep whitespace-nowrap">
                        {p.priceLabel}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center justify-end gap-1.5">
                          <Link
                            href={`/propiedades/${p.slug}`}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-brand hover:underline px-2 py-1"
                          >
                            Ver ficha
                            <ExternalLink className="w-3.5 h-3.5" />
                          </Link>

                          <button
                            type="button"
                            onClick={() => openEditDialog(p)}
                            className="p-2 text-stone-muted hover:text-emerald-deep hover:bg-cream rounded-[2px] cursor-pointer transition-colors"
                            aria-label={`Editar ${p.titleEs}`}
                          >
                            <Pencil className="w-4 h-4" />
                          </button>

                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <button
                                type="button"
                                className="p-2 text-stone-muted hover:text-red-700 hover:bg-red-50 rounded-[2px] cursor-pointer transition-colors"
                                aria-label={`Eliminar ${p.titleEs}`}
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>¿Eliminar esta publicación?</AlertDialogTitle>
                                <AlertDialogDescription>
                                  Se eliminará <strong className="text-charcoal">{p.titleEs}</strong>{" "}
                                  del catálogo público. Esta acción quedará registrada en la auditoría.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancelar</AlertDialogCancel>
                                <AlertDialogAction
                                  onClick={() => handleDeleteProperty(p.slug, p.titleEs)}
                                >
                                  Sí, eliminar
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </TabsContent>

          {/* Leads Tab */}
          <TabsContent value="leads">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead>Cliente / Contacto</TableHead>
                  <TableHead>Propiedad</TableHead>
                  <TableHead>Mensaje</TableHead>
                  <TableHead className="text-right">Fecha</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {leads.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center text-stone-muted py-10">
                      Todavía no hay solicitudes recibidas.
                    </TableCell>
                  </TableRow>
                ) : (
                  leads.map((l) => (
                    <TableRow key={l.id}>
                      <TableCell className="whitespace-nowrap">
                        <p className="font-semibold text-emerald-deep text-sm">{l.name}</p>
                        <p className="text-xs text-stone-muted">{l.contact}</p>
                      </TableCell>
                      <TableCell>
                        {l.propertyTitle ? (
                          <Badge variant="champagne">{l.propertyTitle}</Badge>
                        ) : (
                          <span className="text-xs text-stone-muted">Consulta general</span>
                        )}
                      </TableCell>
                      <TableCell className="text-sm text-stone-muted max-w-md">{l.message}</TableCell>
                      <TableCell className="text-right text-xs text-stone-muted whitespace-nowrap">
                        {l.createdAt}
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </TabsContent>

          {/* Audit Tab */}
          <TabsContent value="audit">
            <div className="flex flex-col gap-6">
              {/* Audit Filter Bar */}
              <div className="bg-white border border-warm-border rounded-[2px] p-4 flex flex-col md:flex-row md:items-center gap-3">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-stone-muted absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={auditSearch}
                    onChange={(e) => setAuditSearch(e.target.value)}
                    placeholder="Buscar por acción, propiedad o usuario..."
                    className="w-full h-10 bg-ivory border border-warm-border pl-9 pr-3.5 text-sm rounded-[2px] focus:outline-none focus:border-emerald-brand focus:ring-2 focus:ring-emerald-brand/15"
                  />
                </div>

                <Select
                  value={auditActionFilter}
                  onValueChange={(value) => setAuditActionFilter(value as "all" | AuditAction)}
                >
                  <SelectTrigger className="w-full md:w-[175px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Acción: Todas</SelectItem>
                    <SelectItem value="publicar">Publicación</SelectItem>
                    <SelectItem value="editar">Edición</SelectItem>
                    <SelectItem value="eliminar">Eliminación</SelectItem>
                    <SelectItem value="sesion">Sesión</SelectItem>
                    <SelectItem value="solicitud">Solicitud</SelectItem>
                  </SelectContent>
                </Select>

                <Select
                  value={auditEntityFilter}
                  onValueChange={(value) => setAuditEntityFilter(value as "all" | AuditEntity)}
                >
                  <SelectTrigger className="w-full md:w-[175px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Módulo: Todos</SelectItem>
                    <SelectItem value="Proyecto">Proyecto</SelectItem>
                    <SelectItem value="Propiedad">Propiedad</SelectItem>
                    <SelectItem value="Lead">Lead</SelectItem>
                    <SelectItem value="Sistema">Sistema</SelectItem>
                  </SelectContent>
                </Select>

                {(auditSearch || auditActionFilter !== "all" || auditEntityFilter !== "all") && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setAuditSearch("");
                      setAuditActionFilter("all");
                      setAuditEntityFilter("all");
                    }}
                  >
                    Limpiar filtros
                  </Button>
                )}
              </div>

              <div className="flex items-center justify-between text-xs font-semibold text-emerald-deep">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-brand" />
                  Mostrando {filteredAudit.length}{" "}
                  {filteredAudit.length === 1 ? "registro" : "registros"} de auditoría
                </span>
              </div>

              {/* Audit Log Table */}
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead>Acción</TableHead>
                    <TableHead>Módulo</TableHead>
                    <TableHead>Detalle</TableHead>
                    <TableHead>Usuario</TableHead>
                    <TableHead className="text-right">Fecha</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredAudit.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={5} className="p-8 text-center text-sm text-stone-muted">
                        No hay registros de auditoría que coincidan con los filtros seleccionados.
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredAudit.map((entry) => {
                      const badgeVariant =
                        entry.action === "publicar"
                          ? "default"
                          : entry.action === "editar"
                          ? "outline"
                          : entry.action === "eliminar"
                          ? "destructive"
                          : entry.action === "solicitud"
                          ? "champagne"
                          : "secondary";

                      const actionLabel =
                        entry.action === "publicar"
                          ? "Publicación"
                          : entry.action === "editar"
                          ? "Edición"
                          : entry.action === "eliminar"
                          ? "Eliminación"
                          : entry.action === "solicitud"
                          ? "Solicitud"
                          : "Sesión";

                      return (
                        <TableRow key={entry.id}>
                          <TableCell>
                            <Badge variant={badgeVariant}>{actionLabel}</Badge>
                          </TableCell>
                          <TableCell className="text-xs font-medium text-champagne whitespace-nowrap">
                            {entry.entity}
                          </TableCell>
                          <TableCell className="text-sm text-charcoal">{entry.detail}</TableCell>
                          <TableCell className="text-xs text-stone-muted whitespace-nowrap">
                            {entry.actor}
                          </TableCell>
                          <TableCell className="text-right text-xs text-stone-muted whitespace-nowrap">
                            {entry.timestamp}
                          </TableCell>
                        </TableRow>
                      );
                    })
                  )}
                </TableBody>
              </Table>
            </div>
          </TabsContent>
        </section>
      </Tabs>

      {/* Edit Property Dialog */}
      <Dialog
        open={editingProp !== null}
        onOpenChange={(open) => {
          if (!open) setEditingProp(null);
        }}
      >
        <DialogContent className="max-w-2xl bg-ivory border-warm-border p-6 md:p-8 max-h-[90vh] overflow-y-auto">
          <DialogTitle className="font-serif text-2xl font-bold text-emerald-deep pr-8">
            Editar publicación
          </DialogTitle>
          <form onSubmit={handleSaveEdit} className="flex flex-col gap-4 pt-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-emerald-deep">Título</label>
                <input
                  required
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-emerald-deep">Estado</label>
                <Select
                  value={editStatus}
                  onValueChange={(value) =>
                    setEditStatus(value as NonNullable<Property["listingStatus"]>)
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="publicada">Publicada</SelectItem>
                    <SelectItem value="borrador">Borrador</SelectItem>
                    <SelectItem value="reservada">Reservada</SelectItem>
                    <SelectItem value="vendida">Vendida</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-emerald-deep">Categoría</label>
                <Select
                  value={editCategory}
                  onValueChange={(value) => setEditCategory(value as "proyecto" | "segunda")}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="proyecto">Proyecto nuevo</SelectItem>
                    <SelectItem value="segunda">Segunda mano</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-emerald-deep">Operación</label>
                <Select
                  value={editOperation}
                  onValueChange={(value) => setEditOperation(value as "compra" | "alquiler")}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="compra">Venta</SelectItem>
                    <SelectItem value="alquiler">Alquiler</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-emerald-deep">Precio (USD)</label>
                <input
                  required
                  type="number"
                  value={editPriceNum}
                  onChange={(e) => setEditPriceNum(e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-emerald-deep">Zona</label>
                <input
                  required
                  value={editZone}
                  onChange={(e) => setEditZone(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-emerald-deep">Recámaras</label>
                <input
                  value={editBedrooms}
                  onChange={(e) => setEditBedrooms(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-emerald-deep">Baños</label>
                <input
                  value={editBathrooms}
                  onChange={(e) => setEditBathrooms(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-emerald-deep">Área</label>
                <input
                  value={editArea}
                  onChange={(e) => setEditArea(e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-emerald-deep">Mantenimiento</label>
                <input
                  value={editMaintenance}
                  onChange={(e) => setEditMaintenance(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-emerald-deep">Entrega</label>
                <input
                  value={editDelivery}
                  onChange={(e) => setEditDelivery(e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-emerald-deep">Resumen</label>
              <textarea
                rows={3}
                value={editSummary}
                onChange={(e) => setEditSummary(e.target.value)}
                className={inputClass}
              />
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <Button type="button" variant="outline" onClick={() => setEditingProp(null)}>
                Cancelar
              </Button>
              <Button type="submit">Guardar cambios</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
