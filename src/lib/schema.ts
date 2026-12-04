// Datos estructurados schema.org (JSON-LD). Google recomienda el subtipo
// más específico de LocalBusiness (knowledge/05).
import { site } from "../site";
import { absolute } from "./helpers";

const DAY_URI = { Mo: "Monday", Tu: "Tuesday", We: "Wednesday", Th: "Thursday", Fr: "Friday", Sa: "Saturday", Su: "Sunday" } as const;

export function localBusiness(extra: Record<string, unknown> = {}) {
  return {
    "@context": "https://schema.org",
    "@type": site.schemaType,
    "@id": absolute("/#business"),
    name: site.name,
    description: site.description,
    url: absolute("/"),
    image: absolute("/og.png"),
    telephone: site.phone,
    email: site.email,
    priceRange: site.priceRange,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      postalCode: site.address.postalCode,
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      addressCountry: site.address.country,
    },
    ...(site.geo && { geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng } }),
    openingHoursSpecification: site.hours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.days.map((d) => DAY_URI[d]),
      opens: h.opens,
      closes: h.closes,
    })),
    sameAs: site.social.map((s) => s.url),
    ...extra,
  };
}
