export interface Property {
  slug: string;
  category: "proyecto" | "segunda";
  operation: "compra" | "alquiler";
  statusEs: string;
  statusEn: string;
  titleEs: string;
  titleEn: string;
  zone: string;
  priceLabel: string;
  priceNum: number;
  bedrooms: number;
  bathrooms: string;
  area: string;
  parking: number;
  maintenance: string;
  deliveryEs: string;
  deliveryEn: string;
  summaryEs: string;
  summaryEn: string;
  descriptionEs: string;
  descriptionEn: string;
  amenitiesEs: string[];
  amenitiesEn: string[];
  mapNoteEs: string;
  mapNoteEn: string;
  image: string;
  gallery: string[];
  featured?: boolean;
  listingStatus?: "borrador" | "publicada" | "reservada" | "vendida";
}

export const properties: Property[] = [
  {
    slug: "torre-esmeralda-residences",
    category: "proyecto",
    operation: "compra",
    statusEs: "Preventa destacada",
    statusEn: "Featured presale",
    titleEs: "Torre Esmeralda Residences",
    titleEn: "Torre Esmeralda Residences",
    zone: "Costa del Este",
    priceLabel: "Desde $325,000",
    priceNum: 325000,
    bedrooms: 3,
    bathrooms: "3.5",
    area: "115 – 185 m²",
    parking: 2,
    maintenance: "$280 / mes",
    deliveryEs: "Entrega 2027",
    deliveryEn: "Delivery 2027",
    summaryEs: "Apartamentos de 2 y 3 recámaras frente al parque, con entrega estimada en 2027.",
    summaryEn: "2 and 3 bedroom park-front residences with estimated delivery in 2027.",
    descriptionEs:
      "Proyecto residencial de arquitectura contemporánea en el corazón de Costa del Este. Diseñado para aprovechar la luz natural y la ventilación cruzada, con ventanales amplios, terrazas habitables y más de 2,500 m² de áreas sociales pensadas para la vida familiar.",
    descriptionEn:
      "Contemporary residential tower in the heart of Costa del Este. Designed for abundant natural light and cross ventilation, featuring floor-to-ceiling glass, generous terraces, and over 2,500 m² of family-oriented amenities.",
    amenitiesEs: [
      "Piscina semiolímpica y solárium",
      "Gimnasio y estudio de pilates",
      "Salón social y terraza con vista al parque",
      "Seguridad y conserjería 24/7",
      "Planta eléctrica total",
      "Estacionamientos para visitas",
    ],
    amenitiesEn: [
      "Lap pool and sun deck",
      "Fitness center & pilates studio",
      "Social lounge overlooking the park",
      "24/7 security and concierge",
      "Full backup power plant",
      "Visitor parking",
    ],
    mapNoteEs: "A 2 min del Parque Felipe Motta, TownCenter Costa del Este y Corredor Sur.",
    mapNoteEn: "2 minutes from Felipe Motta Park, TownCenter Costa del Este, and Corredor Sur.",
    image: "/images/hero-tower.jpg",
    gallery: ["/images/hero-tower.jpg", "/images/penthouse.jpg", "/images/apartment.jpg"],
    featured: true,
  },
  {
    slug: "villas-del-golf-santa-maria",
    category: "proyecto",
    operation: "compra",
    statusEs: "Nuevo lanzamiento",
    statusEn: "New launch",
    titleEs: "Villas del Golf Santa María",
    titleEn: "Villas del Golf Santa María",
    zone: "Santa María",
    priceLabel: "Desde $680,000",
    priceNum: 680000,
    bedrooms: 4,
    bathrooms: "4.5",
    area: "290 m²",
    parking: 3,
    maintenance: "$420 / mes",
    deliveryEs: "Entrega 2026",
    deliveryEn: "Delivery 2026",
    summaryEs: "3 y 4 recámaras, 290 m² con acceso al campo de golf y jardín privado.",
    summaryEn: "3 and 4 bedrooms, 290 m² with golf course access and private garden.",
    descriptionEs:
      "Conjunto exclusivo de villas contemporáneas rodeadas de vegetación en Santa María Golf & Country Club. Doble altura en sala principal, cocina abierta con isla de cuarzo, terraza techada y piscina privada opcional.",
    descriptionEn:
      "Exclusive collection of contemporary villas surrounded by lush greenery in Santa María Golf & Country Club. Double-height living area, open quartz-island kitchen, covered terrace, and optional private pool.",
    amenitiesEs: [
      "Acceso al campo de golf Nicklaus Design",
      "Jardín privado y terraza techada",
      "Garita de seguridad con doble control",
      "Senderos peatonales y parques infantiles",
    ],
    amenitiesEn: [
      "Access to Nicklaus Design golf course",
      "Private garden and covered terrace",
      "Double-gated 24/7 security",
      "Walking trails and family parks",
    ],
    mapNoteEs: "Dentro de Santa María Golf & Country Club, a 10 min del Aeropuerto de Tocumen.",
    mapNoteEn: "Inside Santa María Golf & Country Club, 10 minutes from Tocumen International Airport.",
    image: "/images/villa.jpg",
    gallery: ["/images/villa.jpg", "/images/apartment.jpg", "/images/penthouse.jpg"],
  },
  {
    slug: "brisas-del-pacifico-playa-blanca",
    category: "proyecto",
    operation: "compra",
    statusEs: "Frente al mar",
    statusEn: "Beachfront",
    titleEs: "Brisas del Pacífico",
    titleEn: "Brisas del Pacífico",
    zone: "Playa Blanca",
    priceLabel: "Desde $245,000",
    priceNum: 245000,
    bedrooms: 2,
    bathrooms: "2",
    area: "98 m²",
    parking: 1,
    maintenance: "$210 / mes",
    deliveryEs: "Entrega 2027",
    deliveryEn: "Delivery 2027",
    summaryEs: "2 recámaras, 98 m² con club de playa privado y vista directa al océano.",
    summaryEn: "2 bedrooms, 98 m² with private beach club and direct ocean views.",
    descriptionEs:
      "Apartamentos de playa diseñados para disfrutar fines de semana o generar renta vacacional. Balcones amplios frente al Pacífico, acabados resistentes al clima costero y acceso directo a la arena.",
    descriptionEn:
      "Beachfront residences designed for weekend getaways or high-yield vacation rentals. Expansive Pacific-facing balconies, coastal-grade finishes, and direct beach access.",
    amenitiesEs: [
      "Acceso directo a la playa",
      "Piscina infinita frente al mar",
      "Club de playa y restaurante",
      "Administración de renta vacacional opcional",
    ],
    amenitiesEn: [
      "Direct beach access",
      "Oceanfront infinity pool",
      "Beach club and dining",
      "Optional vacation rental management",
    ],
    mapNoteEs: "Riviera Pacífica, a 90 minutos de Ciudad de Panamá.",
    mapNoteEn: "Pacific Riviera, 90 minutes from Panama City.",
    image: "/images/beach-condo.jpg",
    gallery: ["/images/beach-condo.jpg", "/images/penthouse.jpg", "/images/villa.jpg"],
  },
  {
    slug: "penthouse-vista-al-mar-punta-pacifica",
    category: "segunda",
    operation: "compra",
    statusEs: "Venta",
    statusEn: "For Sale",
    titleEs: "Penthouse vista al mar",
    titleEn: "Oceanview Penthouse",
    zone: "Punta Pacífica",
    priceLabel: "$590,000",
    priceNum: 590000,
    bedrooms: 3,
    bathrooms: "3.5",
    area: "260 m²",
    parking: 2,
    maintenance: "$390 / mes",
    deliveryEs: "Entrega inmediata",
    deliveryEn: "Immediate delivery",
    summaryEs: "3 recámaras, 3.5 baños, 260 m² en piso alto con terraza panorámica.",
    summaryEn: "3 bedrooms, 3.5 baths, 260 m² high-floor residence with panoramic terrace.",
    descriptionEs:
      "Residencia luminosa en piso alto con ventanales de piso a techo y vista abierta a la bahía de Panamá. Pisos de mármol travertino, cocina italiana equipada, sala comedor de concepto abierto y terraza privada ideal para disfrutar el atardecer.",
    descriptionEn:
      "Sun-drenched high-floor penthouse with floor-to-ceiling windows overlooking the Bay of Panama. Travertine marble floors, equipped Italian kitchen, open-concept living and dining, and a private sunset terrace.",
    amenitiesEs: [
      "Vista panorámica al océano",
      "Terraza privada",
      "Cocina italiana equipada",
      "Cuarto y baño de servicio",
      "Piscina infinita y solárium",
      "Seguridad y conserjería 24/7",
    ],
    amenitiesEn: [
      "Panoramic ocean views",
      "Private sunset terrace",
      "Equipped Italian kitchen",
      "Maid's quarters",
      "Infinity pool and sun deck",
      "24/7 security and concierge",
    ],
    mapNoteEs: "A 3 min de Multiplaza, Hospital Punta Pacífica y Corredor Sur.",
    mapNoteEn: "3 minutes from Multiplaza Mall, Punta Pacífica Hospital, and Corredor Sur.",
    image: "/images/penthouse.jpg",
    gallery: ["/images/penthouse.jpg", "/images/apartment.jpg", "/images/beach-condo.jpg"],
  },
  {
    slug: "apartamento-remodelado-san-francisco",
    category: "segunda",
    operation: "alquiler",
    statusEs: "Alquiler",
    statusEn: "For Rent",
    titleEs: "Apartamento remodelado",
    titleEn: "Remodeled Modern Apartment",
    zone: "San Francisco",
    priceLabel: "$2,100 / mes",
    priceNum: 2100,
    bedrooms: 2,
    bathrooms: "2",
    area: "128 m²",
    parking: 2,
    maintenance: "Incluido",
    deliveryEs: "Disponible hoy",
    deliveryEn: "Available now",
    summaryEs: "2 recámaras, 2 baños, 128 m² completamente amoblado y con luz natural.",
    summaryEn: "2 bedrooms, 2 baths, 128 m² fully furnished with abundant daylight.",
    descriptionEs:
      "Apartamento recientemente remodelado con pisos de roble claro, mobiliario contemporáneo y cocina abierta. Ubicado en calle tranquila de San Francisco, a pasos de cafés, restaurantes y Parque Omar.",
    descriptionEn:
      "Freshly remodeled residence with light oak flooring, contemporary furnishings, and an open kitchen. Set on a quiet San Francisco street steps from cafés, dining, and Parque Omar.",
    amenitiesEs: [
      "Totalmente amoblado y equipado",
      "Aires acondicionados Inverter",
      "Área social con piscina y gimnasio",
      "A pasos de Parque Omar",
    ],
    amenitiesEn: [
      "Fully furnished and equipped",
      "Inverter air conditioning",
      "Pool and fitness center",
      "Steps from Parque Omar",
    ],
    mapNoteEs: "San Francisco, cerca de Calle 74 y Parque Omar.",
    mapNoteEn: "San Francisco, near Calle 74 and Parque Omar.",
    image: "/images/apartment.jpg",
    gallery: ["/images/apartment.jpg", "/images/penthouse.jpg", "/images/hero-tower.jpg"],
  },
  {
    slug: "residencia-familiar-jardin-clayton",
    category: "segunda",
    operation: "compra",
    statusEs: "Venta",
    statusEn: "For Sale",
    titleEs: "Residencia familiar con jardín",
    titleEn: "Family Residence with Garden",
    zone: "Clayton",
    priceLabel: "$465,000",
    priceNum: 465000,
    bedrooms: 4,
    bathrooms: "3.5",
    area: "340 m²",
    parking: 2,
    maintenance: "$180 / mes",
    deliveryEs: "Entrega inmediata",
    deliveryEn: "Immediate delivery",
    summaryEs: "4 recámaras, 3.5 baños, 340 m² rodeada de naturaleza y colegios internacionales.",
    summaryEn: "4 bedrooms, 3.5 baths, 340 m² surrounded by nature and international schools.",
    descriptionEs:
      "Casa espaciosa en comunidad cerrada de Clayton con jardín maduro, terraza techada para reuniones y estudio independiente. Ideal para familias que buscan tranquilidad cerca de Ciudad del Saber.",
    descriptionEn:
      "Spacious residence in a gated Clayton community featuring a mature garden, covered entertaining terrace, and private home office. Ideal for families seeking serenity near City of Knowledge.",
    amenitiesEs: [
      "Jardín privado y terraza techada",
      "Estudio / oficina en casa",
      "Comunidad cerrada con seguridad 24/7",
      "Cerca de colegios internacionales",
    ],
    amenitiesEn: [
      "Private garden and covered terrace",
      "Dedicated home office",
      "24/7 gated community",
      "Close to international schools",
    ],
    mapNoteEs: "Clayton, a 5 min de Ciudad del Saber y colegios internacionales.",
    mapNoteEn: "Clayton, 5 minutes from City of Knowledge and international schools.",
    image: "/images/villa.jpg",
    gallery: ["/images/villa.jpg", "/images/apartment.jpg", "/images/penthouse.jpg"],
  },
];

export const blogPosts = [
  {
    slug: "guia-invertir-panama-2026",
    categoryEs: "Inversión",
    categoryEn: "Investment",
    titleEs: "Guía práctica para invertir en bienes raíces en Panamá en 2026",
    titleEn: "A practical guide to investing in Panama real estate in 2026",
    summaryEs: "Zonas de mayor valorización, rendimientos estimados y aspectos legales clave.",
    summaryEn: "Highest-appreciation areas, expected yields, and key legal considerations.",
    readTimeEs: "5 min de lectura",
    readTimeEn: "5 min read",
  },
  {
    slug: "preventa-o-segunda-mano",
    categoryEs: "Compradores",
    categoryEn: "Buyers",
    titleEs: "Preventa o propiedad de segunda mano: cómo decidir",
    titleEn: "Presale vs. resale property: how to choose wisely",
    summaryEs: "Comparamos tiempos de entrega, financiamiento y valor real por metro cuadrado.",
    summaryEn: "Comparing delivery timelines, financing options, and real value per square meter.",
    readTimeEs: "4 min de lectura",
    readTimeEn: "4 min read",
  },
  {
    slug: "cinco-detalles-valor-apartamento",
    categoryEs: "Propietarios",
    categoryEn: "Owners",
    titleEs: "Cinco detalles que elevan el valor de tu apartamento antes de vender",
    titleEn: "Five details that raise your apartment's value before selling",
    summaryEs: "Preparación, fotografía y estrategia de precio para cerrar mejor y más rápido.",
    summaryEn: "Preparation, photography, and pricing strategy for a stronger, faster closing.",
    readTimeEs: "6 min de lectura",
    readTimeEn: "6 min read",
  },
];

export const testimonials = [
  {
    quoteEs:
      "“Nilka nos mostró solo opciones que realmente encajaban con nuestra familia. Nos ahorró meses de búsqueda y nos acompañó hasta la entrega de llaves.”",
    quoteEn:
      "“Nilka only showed us homes that truly fit our family. She saved us months of searching and guided us all the way to handover.”",
    author: "Carlos y Elena Mendoza",
    roleEs: "Compradores en Costa del Este",
    roleEn: "Buyers in Costa del Este",
  },
  {
    quoteEs:
      "“Vendí mi apartamento en Punta Pacífica en menos de 60 días y al precio esperado. Transparencia total en cada paso.”",
    quoteEn:
      "“I sold my Punta Pacífica apartment in under 60 days at my target price. Complete transparency at every step.”",
    author: "Andrea Vallarino",
    roleEs: "Propietaria en Punta Pacífica",
    roleEn: "Owner in Punta Pacífica",
  },
];
