import type { Metadata } from "next";
import { supabase } from "@/lib/supabase";
import { SITE_NAME, SITE_URL } from "@/lib/site";

type Props = {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
};

async function fetchPropertyMeta(slug: string) {
  try {
    const { data } = await supabase
      .from("properties")
      .select(
        "slug, title_es, summary_es, zone, price_label, price_num, operation, category, image, area, bedrooms, bathrooms, listing_status"
      )
      .eq("slug", slug)
      .neq("listing_status", "borrador")
      .single();
    return data;
  } catch {
    return null;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const prop = await fetchPropertyMeta(slug);

  if (!prop) {
    return {
      title: `Propiedad — ${SITE_NAME}`,
    };
  }

  const title = `${prop.title_es} · ${prop.price_label} | ${prop.zone}`;
  const description =
    prop.summary_es ||
    `${prop.title_es} en ${prop.zone}, Panamá. ${prop.bedrooms} recámaras, ${prop.bathrooms} baños, ${prop.area}.`;
  const imageUrl = prop.image?.startsWith("http")
    ? prop.image
    : `${SITE_URL}${prop.image || "/images/hero-tower.jpg"}`;
  const canonical = `${SITE_URL}/propiedades/${prop.slug}`;

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      type: "website",
      locale: "es_PA",
      siteName: SITE_NAME,
      title,
      description,
      url: canonical,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: prop.title_es,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}

export default async function PropertySlugLayout({ children, params }: Props) {
  const { slug } = await params;
  const prop = await fetchPropertyMeta(slug);

  const jsonLd = prop
    ? {
        "@context": "https://schema.org",
        "@type": "RealEstateListing",
        name: prop.title_es,
        description: prop.summary_es,
        url: `${SITE_URL}/propiedades/${prop.slug}`,
        image: prop.image?.startsWith("http")
          ? prop.image
          : `${SITE_URL}${prop.image || "/images/hero-tower.jpg"}`,
        offers: {
          "@type": "Offer",
          price: prop.price_num,
          priceCurrency: "USD",
          availability:
            prop.listing_status === "vendida"
              ? "https://schema.org/SoldOut"
              : prop.listing_status === "reservada"
              ? "https://schema.org/Reserved"
              : "https://schema.org/InStock",
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: prop.zone,
          addressRegion: "Panamá",
          addressCountry: "PA",
        },
        numberOfRooms: prop.bedrooms,
        numberOfBathroomsTotal: prop.bathrooms,
        broker: {
          "@type": "RealEstateAgent",
          name: "Nilka Salas",
          worksFor: SITE_NAME,
        },
      }
    : null;

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      {children}
    </>
  );
}
