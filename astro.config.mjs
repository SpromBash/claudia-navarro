// Configuración de Astro. Todo es estático (HTML generado en la build):
// por eso la web es rápida y se puede alojar gratis en cualquier sitio.
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import cspInlineHashes from "./integrations/csp-inline-hashes.mjs";
import { site } from "./src/site.ts";

export default defineConfig({
  // SITE_URL y BASE_PATH los pone el workflow de GitHub Pages (demo en https://<usuario>.github.io/<repo>/).
  site: process.env.SITE_URL ?? site.url, // dominio final: lo usan el sitemap, la URL canónica y Open Graph
  base: process.env.BASE_PATH ?? site.base ?? "/",
  trailingSlash: "ignore",
  integrations: [
    sitemap({ filter: (page) => !page.includes("/og") }),
    cspInlineHashes(), // tras security.csp: hashes de los scripts is:inline / define:vars
  ],
  vite: { plugins: [tailwindcss()] },
  // Content-Security-Policy como <meta> (GitHub Pages no permite cabeceras propias).
  // Astro añade el hash de cada <script>: un script inyectado no tendría hash y no se ejecutaría.
  // Solo se permite incrustar el mapa (Google Maps u OpenStreetMap); nada más sale de la web.
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self' data:",
        "connect-src 'self'",
        "frame-src https://www.google.com https://maps.google.com https://www.openstreetmap.org",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
      ],
      // Atributos style="…" (retardos de animación) necesitan estilos inline; no ejecutan código.
      styleDirective: { resources: ["'self'", "'unsafe-inline'"] },
    },
  },
});
