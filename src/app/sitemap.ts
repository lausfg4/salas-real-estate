import type { MetadataRoute } from "next";
import { supabase } from "@/lib/supabase";
import { SITE_URL } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/proyectos`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/propiedades`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/vende-o-alquila`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/interiores`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/blog`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE_URL}/sobre-mi`, changeFrequency: "monthly", priority: 0.7 },
  ];

  try {
    const { data } = await supabase
      .from("properties")
      .select("slug, created_at, listing_status")
      .neq("listing_status", "borrador");

    const propertyRoutes: MetadataRoute.Sitemap = (data || []).map((row) => ({
      url: `${SITE_URL}/propiedades/${row.slug}`,
      lastModified: row.created_at ? new Date(row.created_at) : new Date(),
      changeFrequency: "weekly",
      priority: 0.85,
    }));

    return [...staticRoutes, ...propertyRoutes];
  } catch {
    return staticRoutes;
  }
}
