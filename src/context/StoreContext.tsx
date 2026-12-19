"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { Property } from "@/data/properties";
import { supabase } from "@/lib/supabase";

export interface User {
  id?: string;
  name: string;
  email: string;
  role: "client" | "admin";
}

export interface Lead {
  id: string;
  type: "visita" | "vende_alquila" | "interiores";
  name: string;
  contact: string;
  message: string;
  propertyTitle?: string;
  createdAt: string;
}

export type AuditAction = "publicar" | "editar" | "eliminar" | "sesion" | "solicitud";
export type AuditEntity = "Proyecto" | "Propiedad" | "Lead" | "Sistema";

export interface AuditEntry {
  id: string;
  action: AuditAction;
  entity: AuditEntity;
  detail: string;
  actor: string;
  timestamp: string;
}

interface StoreContextType {
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
  properties: Property[];
  addProperty: (prop: Property) => void;
  updateProperty: (slug: string, updates: Partial<Property>) => void;
  deleteProperty: (slug: string) => void;
  favorites: string[];
  toggleFavorite: (slug: string) => void;
  recentlyViewed: string[];
  recordView: (slug: string) => void;
  leads: Lead[];
  addLead: (lead: Omit<Lead, "id" | "createdAt">) => void;
  auditLogs: AuditEntry[];
}

const StoreContext = createContext<StoreContextType | null>(null);

const initialAudit: AuditEntry[] = [
  {
    id: "aud-1",
    action: "publicar",
    entity: "Proyecto",
    detail: "Publicó el proyecto Torre Esmeralda Residences (Costa del Este)",
    actor: "Nilka Salas",
    timestamp: "11 dic, 09:15 AM",
  },
  {
    id: "aud-2",
    action: "solicitud",
    entity: "Lead",
    detail: "Nueva solicitud de visita de Carlos Mendoza para Penthouse vista al mar",
    actor: "Sistema",
    timestamp: "11 dic, 10:30 AM",
  },
];

function nowLabel() {
  return new Date().toLocaleDateString("es-PA", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatDateLabel(value: unknown) {
  if (!value) return nowLabel();
  const d = new Date(String(value));
  if (Number.isNaN(d.getTime())) return String(value);
  return d.toLocaleDateString("es-PA", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function mapDbLead(row: Record<string, unknown>): Lead {
  return {
    id: String(row.id),
    type: (row.type as Lead["type"]) || "visita",
    name: String(row.name || ""),
    contact: String(row.contact || ""),
    message: String(row.message || ""),
    propertyTitle: row.property_title ? String(row.property_title) : undefined,
    createdAt: formatDateLabel(row.created_at),
  };
}

function mapDbAudit(row: Record<string, unknown>): AuditEntry {
  return {
    id: String(row.id),
    action: (row.action as AuditAction) || "sesion",
    entity: (row.entity as AuditEntity) || "Sistema",
    detail: String(row.detail || ""),
    actor: String(row.actor_name || "Sistema"),
    timestamp: formatDateLabel(row.created_at),
  };
}

function mapDbProperty(row: Record<string, unknown>): Property {
  return {
    slug: String(row.slug),
    category: (row.category as "proyecto" | "segunda") || "proyecto",
    operation: (row.operation as "compra" | "alquiler") || "compra",
    statusEs: String(row.status_es || ""),
    statusEn: String(row.status_en || ""),
    titleEs: String(row.title_es || ""),
    titleEn: String(row.title_en || ""),
    zone: String(row.zone || ""),
    priceLabel: String(row.price_label || ""),
    priceNum: Number(row.price_num || 0),
    bedrooms: Number(row.bedrooms || 2),
    bathrooms: String(row.bathrooms || "2"),
    area: String(row.area || ""),
    parking: Number(row.parking || 1),
    maintenance: String(row.maintenance || ""),
    deliveryEs: String(row.delivery_es || ""),
    deliveryEn: String(row.delivery_en || ""),
    summaryEs: String(row.summary_es || ""),
    summaryEn: String(row.summary_en || ""),
    descriptionEs: String(row.description_es || ""),
    descriptionEn: String(row.description_en || ""),
    amenitiesEs: Array.isArray(row.amenities_es) ? (row.amenities_es as string[]) : [],
    amenitiesEn: Array.isArray(row.amenities_en) ? (row.amenities_en as string[]) : [],
    mapNoteEs: String(row.map_note_es || ""),
    mapNoteEn: String(row.map_note_en || ""),
    image: String(row.image || "/images/hero-tower.jpg"),
    gallery: Array.isArray(row.gallery) ? (row.gallery as string[]) : [],
    featured: Boolean(row.featured),
    listingStatus: (row.listing_status as Property["listingStatus"]) || "publicada",
  };
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [properties, setProperties] = useState<Property[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>([]);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditEntry[]>([]);

  async function loadAdminData() {
    try {
      const [{ data: propsData }, { data: leadsData }, { data: auditData }] = await Promise.all([
        supabase
          .from("properties")
          .select("*")
          .order("created_at", { ascending: false }),
        supabase
          .from("leads")
          .select("*")
          .order("created_at", { ascending: false }),
        supabase
          .from("audit_logs")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(100),
      ]);
      if (Array.isArray(propsData)) {
        setProperties(propsData.map((r) => mapDbProperty(r as Record<string, unknown>)));
      }
      if (Array.isArray(leadsData)) {
        setLeads(leadsData.map((r) => mapDbLead(r as Record<string, unknown>)));
      }
      if (Array.isArray(auditData)) {
        setAuditLogs(auditData.map((r) => mapDbAudit(r as Record<string, unknown>)));
      }
    } catch {
      // ignore network fallback
    }
  }

  // Hydrate live from Backend API (/api/properties) + Supabase Auth
  useEffect(() => {
    async function loadInitialData() {
      try {
        const [resProps, { data: authData }] = await Promise.all([
          fetch("/api/properties"),
          supabase.auth.getUser(),
        ]);

        if (resProps.ok) {
          const json = await resProps.json();
          if (Array.isArray(json.data)) {
            setProperties(json.data.map(mapDbProperty));
          }
        }

        if (authData?.user) {
          const { data: profile } = await supabase
            .from("profiles")
            .select("full_name, role")
            .eq("id", authData.user.id)
            .single();

          const role = profile?.role === "admin" ? "admin" : "client";
          setUser({
            id: authData.user.id,
            name: profile?.full_name || authData.user.email?.split("@")[0] || "Usuario",
            email: authData.user.email || "",
            role,
          });

          if (role === "admin") {
            await loadAdminData();
          }
        } else {
          setUser(null);
        }
      } catch {
        // network fallback
      }
    }
    loadInitialData();

    try {
      const savedFavs = localStorage.getItem("salas_favorites");
      if (savedFavs) setFavorites(JSON.parse(savedFavs));
      const savedRecent = localStorage.getItem("salas_recent");
      if (savedRecent) setRecentlyViewed(JSON.parse(savedRecent));
    } catch {
      // ignore storage errors
    }
  }, []);

  function pushAudit(action: AuditAction, entity: AuditEntity, detail: string, actorName?: string) {
    const actor = actorName || user?.name || "Sistema";
    const entry: AuditEntry = {
      id: `aud-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      action,
      entity,
      detail,
      actor,
      timestamp: nowLabel(),
    };
    setAuditLogs((prev) => {
      const next = [entry, ...prev];
      localStorage.setItem("salas_audit_logs", JSON.stringify(next));
      return next;
    });
    supabase.from("audit_logs").insert({
      actor_id: user?.id || null,
      actor_name: actor,
      action,
      entity,
      detail,
    }).then(() => {});
  }

  function login(u: User) {
    setUser(u);
    localStorage.setItem("salas_user", JSON.stringify(u));
    if (u.role === "admin") {
      loadAdminData();
    }
    pushAudit(
      "sesion",
      "Sistema",
      `Inicio de sesión como ${u.role === "admin" ? "Administradora" : "Cliente"} (${u.email})`,
      u.name
    );
  }

  function logout() {
    if (user) {
      pushAudit("sesion", "Sistema", `Cierre de sesión (${user.email})`, user.name);
    }
    supabase.auth.signOut().catch(() => {});
    setUser(null);
    localStorage.removeItem("salas_user");
  }

  function addProperty(prop: Property) {
    setProperties((prev) => {
      const next = [prop, ...prev];
      localStorage.setItem("salas_properties", JSON.stringify(next));
      return next;
    });
    supabase.from("properties").insert({
      slug: prop.slug,
      category: prop.category,
      operation: prop.operation,
      status_es: prop.statusEs,
      status_en: prop.statusEn,
      title_es: prop.titleEs,
      title_en: prop.titleEn,
      zone: prop.zone,
      price_label: prop.priceLabel,
      price_num: prop.priceNum,
      bedrooms: prop.bedrooms,
      bathrooms: prop.bathrooms,
      area: prop.area,
      parking: prop.parking,
      maintenance: prop.maintenance,
      delivery_es: prop.deliveryEs,
      delivery_en: prop.deliveryEn,
      summary_es: prop.summaryEs,
      summary_en: prop.summaryEn,
      description_es: prop.descriptionEs,
      description_en: prop.descriptionEn,
      amenities_es: prop.amenitiesEs,
      amenities_en: prop.amenitiesEn,
      map_note_es: prop.mapNoteEs,
      map_note_en: prop.mapNoteEn,
      image: prop.image,
      gallery: prop.gallery,
      featured: Boolean(prop.featured),
      listing_status: prop.listingStatus || "publicada",
    }).then(() => {});
    pushAudit(
      "publicar",
      prop.category === "proyecto" ? "Proyecto" : "Propiedad",
      `Publicó "${prop.titleEs}" en ${prop.zone} (${prop.priceLabel})`
    );
  }

  function updateProperty(slug: string, updates: Partial<Property>) {
    const target = properties.find((p) => p.slug === slug);
    setProperties((prev) => {
      const next = prev.map((p) => (p.slug === slug ? { ...p, ...updates } : p));
      localStorage.setItem("salas_properties", JSON.stringify(next));
      return next;
    });

    const dbPayload: Record<string, unknown> = {};
    if (updates.category !== undefined) dbPayload.category = updates.category;
    if (updates.operation !== undefined) dbPayload.operation = updates.operation;
    if (updates.statusEs !== undefined) dbPayload.status_es = updates.statusEs;
    if (updates.statusEn !== undefined) dbPayload.status_en = updates.statusEn;
    if (updates.titleEs !== undefined) dbPayload.title_es = updates.titleEs;
    if (updates.titleEn !== undefined) dbPayload.title_en = updates.titleEn;
    if (updates.zone !== undefined) dbPayload.zone = updates.zone;
    if (updates.priceLabel !== undefined) dbPayload.price_label = updates.priceLabel;
    if (updates.priceNum !== undefined) dbPayload.price_num = updates.priceNum;
    if (updates.bedrooms !== undefined) dbPayload.bedrooms = updates.bedrooms;
    if (updates.bathrooms !== undefined) dbPayload.bathrooms = updates.bathrooms;
    if (updates.area !== undefined) dbPayload.area = updates.area;
    if (updates.parking !== undefined) dbPayload.parking = updates.parking;
    if (updates.maintenance !== undefined) dbPayload.maintenance = updates.maintenance;
    if (updates.deliveryEs !== undefined) dbPayload.delivery_es = updates.deliveryEs;
    if (updates.deliveryEn !== undefined) dbPayload.delivery_en = updates.deliveryEn;
    if (updates.summaryEs !== undefined) dbPayload.summary_es = updates.summaryEs;
    if (updates.summaryEn !== undefined) dbPayload.summary_en = updates.summaryEn;
    if (updates.descriptionEs !== undefined) dbPayload.description_es = updates.descriptionEs;
    if (updates.descriptionEn !== undefined) dbPayload.description_en = updates.descriptionEn;
    if (updates.featured !== undefined) dbPayload.featured = updates.featured;
    if (updates.listingStatus !== undefined) dbPayload.listing_status = updates.listingStatus;

    if (Object.keys(dbPayload).length > 0) {
      supabase.from("properties").update(dbPayload).eq("slug", slug).then(() => {});
    }

    if (target) {
      const statusNote = updates.listingStatus ? ` → ${updates.listingStatus}` : "";
      pushAudit(
        "editar",
        (updates.category || target.category) === "proyecto" ? "Proyecto" : "Propiedad",
        `Actualizó "${updates.titleEs || target.titleEs}"${statusNote}`
      );
    }
  }

  function deleteProperty(slug: string) {
    const target = properties.find((p) => p.slug === slug);
    setProperties((prev) => {
      const next = prev.filter((p) => p.slug !== slug);
      localStorage.setItem("salas_properties", JSON.stringify(next));
      return next;
    });
    supabase.from("properties").delete().eq("slug", slug).then(() => {});
    if (target) {
      pushAudit(
        "eliminar",
        target.category === "proyecto" ? "Proyecto" : "Propiedad",
        `Eliminó "${target.titleEs}" (${target.zone})`
      );
    }
  }

  function toggleFavorite(slug: string) {
    setFavorites((prev) => {
      const next = prev.includes(slug) ? prev.filter((s) => s !== slug) : [slug, ...prev];
      localStorage.setItem("salas_favorites", JSON.stringify(next));
      return next;
    });
  }

  function recordView(slug: string) {
    setRecentlyViewed((prev) => {
      const next = [slug, ...prev.filter((s) => s !== slug)].slice(0, 8);
      localStorage.setItem("salas_recent", JSON.stringify(next));
      return next;
    });
  }

  function addLead(lead: Omit<Lead, "id" | "createdAt">) {
    const newLead: Lead = {
      ...lead,
      id: `lead-${Date.now()}`,
      createdAt: nowLabel(),
    };
    setLeads((prev) => {
      const next = [newLead, ...prev];
      localStorage.setItem("salas_leads", JSON.stringify(next));
      return next;
    });
    fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: lead.type,
        name: lead.name,
        contact: lead.contact,
        message: lead.message,
        property_title: lead.propertyTitle || null,
      }),
    }).catch(() => {});
    pushAudit(
      "solicitud",
      "Lead",
      `Nueva solicitud de ${lead.name}${lead.propertyTitle ? ` para ${lead.propertyTitle}` : ""}`,
      lead.name
    );
  }

  return (
    <StoreContext.Provider
      value={{
        user,
        login,
        logout,
        properties,
        addProperty,
        updateProperty,
        deleteProperty,
        favorites,
        toggleFavorite,
        recentlyViewed,
        recordView,
        leads,
        addLead,
        auditLogs,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
