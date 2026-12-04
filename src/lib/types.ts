// Modelo de datos de un sitio. Se rellena en src/site.ts a partir del briefing.
export type Day = "Mo" | "Tu" | "We" | "Th" | "Fr" | "Sa" | "Su";

export interface OpeningSlot {
  days: Day[];
  opens: string;  // "13:00"
  closes: string; // "16:00"
}

export interface SiteConfig {
  /** true mientras el contenido sea de ejemplo: muestra un aviso en el pie */
  fictitious?: boolean;
  lang: string;                 // "es"
  url: string;                  // "https://minegocio.es"
  base?: string;                // "/repo/" en GitHub Pages sin dominio
  name: string;                 // nombre comercial
  tagline: string;              // una línea concreta (no "soluciones innovadoras")
  description: string;          // meta description (150–160 caracteres)
  schemaType: string | string[]; // "Restaurant", "AutoDealer", ["GroceryStore"]…
  themeToggle: boolean;         // ¿ofrecer modo oscuro?
  defaultTheme: "light" | "dark";

  legal: {
    holder: string;             // titular (persona o sociedad)
    nif: string;
    registry?: string;          // datos del Registro Mercantil si es sociedad
  };
  address: {
    street: string;
    postalCode: string;
    locality: string;
    region: string;
    country: string;            // "ES"
  };
  geo?: { lat: number; lng: number };
  phone?: string;               // "+34 600 000 000"
  whatsapp?: string;            // solo dígitos con prefijo: "34600000000"
  whatsappText?: string;        // mensaje que aparece ya escrito
  email?: string;
  hours: OpeningSlot[];
  closedNote?: string;          // "Cerrado en agosto"
  social: { label: string; url: string }[];
  priceRange?: string;          // "€€"

  /** Servicios de terceros que ponen cookies o envían datos (mapa, analítica…). */
  thirdParty: {
    forms?: "web3forms";
    map?: "osm-click" | "google";          // mapa que solo se carga tras pulsar
    analytics?: "none" | "goatcounter" | "cloudflare";
    /** true solo si algún servicio pone cookies no técnicas → muestra el banner (Guía AEPD 2023) */
    cookieBanner?: boolean;
  };
  nav: { label: string; href: string }[];
  cta: { label: string; href: string };
}
