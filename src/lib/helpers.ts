import { site } from "../site";
import type { Day } from "./types";

/** Ruta interna respetando `base` (necesario en GitHub Pages sin dominio). */
export function url(path = "/"): string {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

// SITE viene de astro.config (site): en GitHub Pages es la URL de la demo; si no, el dominio de site.ts.
export const absolute = (path = "/") => new URL(url(path), import.meta.env.SITE ?? site.url).href;

export function whatsappLink(text = site.whatsappText): string | undefined {
  if (!site.whatsapp) return undefined;
  const q = text ? `?text=${encodeURIComponent(text)}` : "";
  return `https://wa.me/${site.whatsapp}${q}`; // formato oficial (knowledge/06)
}

export const telLink = (p = site.phone) => (p ? `tel:${p.replace(/[^\d+]/g, "")}` : undefined);

export const DAY_NAMES: Record<Day, string> = {
  Mo: "Lunes", Tu: "Martes", We: "Miércoles", Th: "Jueves", Fr: "Viernes", Sa: "Sábado", Su: "Domingo",
};
export const DAY_ORDER: Day[] = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

export function formatAddress(): string {
  const a = site.address;
  return `${a.street}, ${a.postalCode} ${a.locality} (${a.region})`;
}
