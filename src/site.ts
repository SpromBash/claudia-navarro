// Datos de Claudia Navarro · Fisioterapeuta. Rellenado desde BRIEFING.md (2026-12-04).
// Todo lo marcado // EJEMPLO es un dato verosímil a la espera del real: buscar "EJEMPLO" y sustituir.
import type { SiteConfig } from "./lib/types";

export const site: SiteConfig = {
  fictitious: true, // quitar cuando todos los // EJEMPLO tengan su dato real validado por Claudia
  lang: "es",
  url: "https://claudianavarrofisio.es", // EJEMPLO: dominio sin comprar
  name: "Claudia Navarro · Fisioterapeuta",
  tagline: "Fisioterapia en La Laguna y a domicilio",
  description:
    "Fisioterapeuta en La Laguna (Tenerife): terapia manual, dolor crónico, electropunción y ejercicio terapéutico. Consulta propia y a domicilio. Pide cita por WhatsApp.",
  schemaType: "Physiotherapy",
  themeToggle: true,
  defaultTheme: "light",
  legal: {
    holder: "Claudia Navarro", // EJEMPLO: nombre y apellidos completos
    nif: "00000000T", // EJEMPLO
  },
  address: {
    street: "C/ Nava y Grimón, 14",
    postalCode: "38201", // CP de la calle según OpenStreetMap; confirmar piso o local
    locality: "San Cristóbal de La Laguna",
    region: "Santa Cruz de Tenerife",
    country: "ES",
  },
  geo: { lat: 28.4900934, lng: -16.3130922 }, // centro de la calle (Nominatim/OSM); afinar con el portal 14
  phone: "+34 600 000 000", // EJEMPLO
  whatsapp: "34600000000", // EJEMPLO
  whatsappText: "Hola Claudia, me gustaría pedir cita",
  email: "hola@claudianavarrofisio.es", // EJEMPLO
  hours: [
    // EJEMPLO
    { days: ["Mo", "Tu", "We", "Th", "Fr"], opens: "09:00", closes: "14:00" },
    { days: ["Mo", "Tu", "We", "Th", "Fr"], opens: "16:00", closes: "20:30" },
  ],
  closedNote: "Sábados con cita previa. Los domicilios se organizan por la mañana.", // EJEMPLO
  social: [{ label: "Instagram", url: "https://www.instagram.com/" }], // EJEMPLO: perfil real
  priceRange: "45–55 €", // EJEMPLO
  thirdParty: { map: "google", analytics: "none" },
  nav: [
    { label: "Especialidades", href: "#especialidades" },
    { label: "¿Dónde te duele?", href: "#donde-duele" },
    { label: "Consulta o domicilio", href: "#modalidades" },
    { label: "Sobre mí", href: "#sobre-mi" },
    { label: "Contacto", href: "#contacto" },
  ],
  cta: { label: "Pedir cita", href: "https://wa.me/34600000000?text=Hola%20Claudia%2C%20me%20gustar%C3%ADa%20pedir%20cita" },
};

/** Datos propios del sector (no forman parte del modelo común de webforge). */
export const clinic = {
  collegiate: "", // PENDIENTE (dato real de Claudia): "Col. nº XXXX · Colegio Oficial de Fisioterapeutas de Canarias". Vacío = no se muestra
  healthRegistry: "", // PENDIENTE (dato real de Claudia): "Centro sanitario inscrito con el nº NRS XXXX". Vacío = no se muestra
  yearsExperience: 10, // EJEMPLO
  homeArea: ["San Cristóbal de La Laguna", "Santa Cruz de Tenerife", "Tegueste", "El Rosario"], // EJEMPLO
};
