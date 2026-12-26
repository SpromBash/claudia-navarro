# DECISIONES · claudia-navarro

## Idea de diseño
- **Lo que hay que recordar:** fisioterapeuta con experiencia que no se queda en la camilla: trata (manual + electropunción) y te enseña a seguir mejorando en su gimnasio y en casa. Con buen ánimo.
- **Recurso visual propio:** la elipse de dos arcos de su logo, redibujada en SVG (`BrandMark.astro`), es el sistema gráfico: marco del hero (se dibuja al cargar), sello giratorio, marcas de lista, mapa de cobertura con anillos elípticos y separadores de la marquesina. Los listones de madera de su consulta aparecen como textura fina detrás de la foto del hero.
- **Estilo:** `melocoton` (crema, melocotón, coral del logo, negro azulado del uniforme). Ritmo: bg → marquesina → surface (especialidades) → bg (mapa corporal) → surface (método) → bg (modalidades, sobre mí) → surface (opiniones) → bg (FAQ) → **inverse** (contacto, el uniforme 1).
- **Orden de secciones:** hero, marquesina, especialidades, ¿dónde te duele?, método en 4 pasos, consulta/domicilio, sobre mí, opiniones, FAQ, contacto. Cambio sobre la guía del sector: "¿Dónde te duele?" va justo tras las especialidades, porque traduce la lista a la duda real del paciente.

## Excepciones a GENERAR-WEB
| Regla | Excepción | Motivo |
|---|---|---|
| §4 "una sola microinteracción" | Varias: dibujo de la elipse, mapa corporal, pasos sticky, pestañas, marquesina, sello, bordes curvos scroll-driven, aparición en bloques clave, carrusel | Pedido expreso de Tecén (nivel de su portfolio). Todo con alternativa bajo `prefers-reduced-motion`, contenido visible sin JS, Lighthouse 100 |
| §4 "reseñas inventadas" | 4 opiniones de ejemplo | La web es una demo para que Claudia la vea terminada; `fictitious: true` y `// EJEMPLO` hasta tener las reales |
| Aviso "Contenido de ejemplo ficticio" del pie | Quitado | Tecén quiere que se vea como definitiva. No publicar hasta sustituir los `// EJEMPLO` |

## Decisiones asumidas
| Fecha | Decisión | Motivo |
|---|---|---|
| 2026-12-04 | Sin pantalla de entrada: la "entrada de marca" es el dibujo de la elipse del hero | No tapa el contenido ni retrasa el LCP |
| 2026-12-04 | Sin Lenis ni GSAP | Scroll nativo + IntersectionObserver + CSS scroll-driven dan el efecto con cero dependencias |
| 2026-12-04 | Sin vídeo todavía; el hero usa la foto del gimnasio | Claudia pasará los vídeos tras ver la web. Hueco previsto: hero y pasos del método |
| 2026-12-04 | Sin contadores animados | El único dato sería "años de experiencia", y es de ejemplo; un contador de cifras inventadas sería una afirmación falsa |
| 2026-12-04 | Cifras en Outfit (`@font-face` "Cifras" con `unicode-range` en `global.css`) | El cero tachado de Atkinson parecía texto tachado en horarios y precios |
| 2026-12-04 | Botones en forma de píldora (`Button.astro`) | Lo pide el estilo `melocoton` |
| 2026-12-04 | Modo claro/oscuro (`themeToggle: true`, botón sol/luna con transición circular por View Transitions) | Pedido por Tecén. Respeta la preferencia del sistema y la guarda en `localStorage` (`theme`); los tintes coral usan `color-mix` con los tokens para valer en los dos temas |
| 2026-12-04 | Aparición progresiva en ~50 bloques con cascada | Pedido por Tecén: que la página no parezca un folio largo |
| 2026-12-04 | Coordenadas = centro de la calle (Nominatim/OSM), CP 38201 | Afinar con el portal 14 |
| 2026-12-04 | Icono del logo redibujado en SVG | El JPG mide 150 px; pedir a Claudia el logo vectorial |
| 2026-12-26 | Fotos de la consulta en «En mi consulta» (dos sillas) y en el paso 1 del método (láminas de anatomía) | Sustituyen el óvalo con la dirección y el retrato que se repetía en «Sobre mí». Recortadas para que no se vean papeles ni objetos personales; sin metadatos. Los originales no se suben |

## Datos de ejemplo pendientes (buscar `EJEMPLO` en `src/`)
- `src/site.ts`: dominio, titular completo, NIF, teléfono/WhatsApp, correo, horario, nota de sábados, Instagram, rango de precios, nº de colegiada, nº de registro sanitario, años de experiencia, municipios del domicilio.
- `src/data/content.ts`: precios y duración por modalidad, bono, desplazamiento, plan de ejercicios de la pizarra, 4 opiniones, respuestas de zona y pago en la FAQ.
- `src/components/About.astro`: formación.
- Páginas legales: revisar con Claudia (titulación, autorización sanitaria, conservación de historia clínica).
- Falta: otras técnicas invasivas además de la electropunción, logo vectorial, fotos en buena resolución, vídeos.

## Calidad
- 2026-12-04 · `check-site`: 0 problemas · Lighthouse 100/100/100/100 (móvil y escritorio) · `impeccable detect`: sin hallazgos.

## Mejoras pendientes
- **Opiniones con estrellas (2026-12-04, en espera).** Claudia no tiene ficha de Google Business Profile. Cuando la cree:
  1. Botón "Déjame tu opinión en Google" con el enlace directo `https://search.google.com/local/writereview?placeid=<PLACE_ID>`.
  2. En "Lo que dicen mis pacientes": nota media y total de Google + 5–6 opiniones reales elegidas, con permiso y sin promesas de curación (publicidad sanitaria), con enlace a todas.
  3. Sustituir los `EJEMPLO` de `reviews` en `src/data/content.ts` y poner `reviewsVerified = true`.
  4. Actualizarlas a mano de vez en cuando.
  - Descartado: formulario propio (web estática sin servidor, spam, las opiniones pueden contener datos de salud) y widgets tipo Elfsight/Trustindex (scripts y cookies de terceros, bajan Lighthouse, marca en el plan gratis).
  - Mientras tanto la sección se oculta sola fuera de la demo (`site.fictitious || reviewsVerified`).
  - Argumento para Claudia: la ficha es gratis y es lo que la hace salir en Google Maps y en "fisioterapeuta La Laguna", aunque no fuera por las opiniones.
