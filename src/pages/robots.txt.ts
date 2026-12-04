import type { APIRoute } from "astro";
import { absolute } from "../lib/helpers";
import { site } from "../site";

// Mientras la web sea una demo con datos de ejemplo (site.fictitious), no se indexa nada.
const demo = "User-agent: *\nDisallow: /\n";
const live = () =>
  `User-agent: *\nAllow: /\nDisallow: ${absolute("/og/").replace(/^https?:\/\/[^/]+/, "")}\n\nSitemap: ${absolute("/sitemap-index.xml")}\n`;

export const GET: APIRoute = () =>
  new Response(site.fictitious ? demo : live(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
