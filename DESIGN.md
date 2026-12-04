---
name: Claudia Navarro · Fisioterapeuta
description: Consulta de fisioterapia en La Laguna y a domicilio; crema de lino, melocotón y coral sobre negro azulado.
colors:
  crema-lino: "oklch(0.978 0.010 70)"
  melocoton-suave: "oklch(0.952 0.024 55)"
  melocoton-uniforme: "oklch(0.918 0.038 45)"
  negro-azulado: "oklch(0.27 0.022 280)"
  pizarra-muted: "oklch(0.45 0.022 280)"
  hilo-borde: "oklch(0.27 0.025 280 / 0.14)"
  coral-logo: "oklch(0.70 0.100 25)"
  coral-tinta: "oklch(0.50 0.115 28)"
  tinta-sobre-coral: "oklch(0.24 0.022 280)"
  banda-uniforme: "oklch(0.255 0.022 280)"
  banda-superficie: "oklch(0.295 0.024 280)"
  banda-texto: "oklch(0.965 0.012 70)"
  banda-coral: "oklch(0.74 0.100 27)"
typography:
  display:
    fontFamily: "Outfit Variable, system-ui, sans-serif"
    fontSize: "clamp(2.6rem, 6.4vw, 5.4rem)"
    fontWeight: 500
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Outfit Variable, system-ui, sans-serif"
    fontSize: "clamp(1.767rem, 4vw, 2.63rem)"
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Outfit Variable, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 3.4vw, 2.75rem)"
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  lead:
    fontFamily: "Atkinson Hyperlegible Next Variable, system-ui, sans-serif"
    fontSize: "1.449rem"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Atkinson Hyperlegible Next Variable, system-ui, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Atkinson Hyperlegible Next Variable, system-ui, sans-serif"
    fontSize: "0.973rem"
    fontWeight: 400
    lineHeight: 1.4
  figure:
    fontFamily: "Outfit Variable, system-ui, sans-serif"
    fontSize: "clamp(3rem, 7vw, 5rem)"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "-0.04em"
    fontFeature: "tnum"
rounded:
  sm: "8px"
  md: "16px"
  lg: "28px"
  pill: "999px"
spacing:
  unit: "4px"
  section-y: "clamp(4rem, 8vw, 7rem)"
  container: "72rem"
  measure: "62ch"
components:
  button-primary:
    backgroundColor: "{colors.coral-logo}"
    textColor: "{colors.tinta-sobre-coral}"
    rounded: "{rounded.pill}"
    padding: "0 32px"
    height: "56px"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.negro-azulado}"
    rounded: "{rounded.pill}"
    padding: "0 32px"
    height: "56px"
  button-secondary-hover:
    backgroundColor: "{colors.negro-azulado}"
    textColor: "{colors.crema-lino}"
  chip:
    backgroundColor: "{colors.crema-lino}"
    textColor: "{colors.negro-azulado}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 17.6px"
    height: "44px"
  chip-pressed:
    backgroundColor: "{colors.negro-azulado}"
    textColor: "{colors.crema-lino}"
  tag:
    backgroundColor: "{colors.melocoton-uniforme}"
    textColor: "{colors.negro-azulado}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "4.8px 13.6px"
  segmented-tabs:
    backgroundColor: "{colors.melocoton-uniforme}"
    textColor: "{colors.negro-azulado}"
    rounded: "{rounded.pill}"
    padding: "5.6px"
    height: "48px"
  panel:
    backgroundColor: "{colors.melocoton-suave}"
    textColor: "{colors.negro-azulado}"
    rounded: "{rounded.lg}"
    padding: "clamp(1.5rem, 3vw, 2.5rem)"
---

# Design System: Claudia Navarro · Fisioterapeuta

<!-- impeccable:design-map -->
Name: Claudia Navarro · Fisioterapeuta
Colors: primary: coral-logo oklch(0.70 0.100 25); neutral: crema-lino oklch(0.978 0.010 70); primary: coral-tinta oklch(0.50 0.115 28); primary: banda-coral oklch(0.74 0.100 27) (+9 more in the sidecar)
Fonts: Outfit Variable (display, headline, title, figure); Atkinson Hyperlegible Next Variable (lead, body, label)
Spacing: unit 4px, section-y clamp(4rem, 8vw, 7rem), container 72rem, measure 62ch
Radius: sm 8px, md 16px, lg 28px, pill 999px
North Star: "La consulta de listones y lino"
Rules:
- The Coral Is Action Rule. El coral solo aparece en la llamada a la acción y en el grafismo de la elipse.
- The Ink Pressed Rule. El estado seleccionado es siempre negro azulado con texto crema: chip de zona pulsado, pestaña activa del selector, hover del botón secundario y de las flechas del carrusel.
- The Digits In Outfit Rule. Los dígitos se componen siempre en Outfit (familia "Cifras"): el cero tachado de Atkinson parece texto tachado en horarios y precios.
- The Big And Airy Rule. Los titulares no pasan de peso 500 ni se ponen en mayúsculas; la jerarquía sale del tamaño y del aire, no del grosor.
- The Warm Shadow Rule. Las sombras se tiñen de melocotón (hue 40) y son difusas.
- The Two Arc Rule. La elipse de dos arcos del logo es el único grafismo: marco, viñeta, separador, sello e indicador.
Elevation:
- Reposo: 0 1px 2px oklch(0.27 0.022 280 / 0.05)
- Objeto: 0 8px 24px oklch(0.45 0.06 40 / 0.08)
- Foto: 0 24px 48px oklch(0.45 0.06 40 / 0.12)
Don't:
- Don't usar el coral como fondo de sección, color de texto corrido o borde decorativo.
- Don't usar sombras grises, duras o desplazadas.
- Don't subir los titulares de peso 500 ni ponerlos en mayúsculas.
- Don't añadir antetítulos en mayúsculas sobre los titulares; la sección se abre con su h2.
- Don't montar rejillas de tres tarjetas iguales ni columnas simétricas a 50/50 para contenido principal.
- Don't introducir iconos ilustrativos o de relleno; los funcionales van a trazo fino de 1.6 px.
Do:
- Do reservar el coral del logo para el botón de WhatsApp y el grafismo de la elipse; usa coral tinta para trazos sobre fondo claro.
- Do enmarcar las fotos en óvalo o arco de medio punto, con fondo melocotón uniforme y la sombra de foto.
- (+5 more)
Full: .impeccable/design-full.md (read a section when you need its detail)
