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

## Overview

**Creative North Star: "La consulta de listones y lino"**

El sistema reproduce la consulta física de Claudia: paredes de listones verticales claros, lino beige, el cartel negro azulado con el logo en coral y los dos uniformes (negro azulado y naranja pastel). La página es crema de lino con campos de melocotón que entran con un borde curvo, y se cierra con una única banda negro azulado donde el coral brilla. El tono es clínico y cálido a la vez: mucho aire, titulares grandes en Outfit 500 con tracking apretado, y texto de lectura en Atkinson Hyperlegible a 19 px para pacientes mayores o con prisa.

La elipse de dos arcos del logo es el grafismo del sistema entero. Enmarca las fotos (óvalos, arco de medio punto), marca cada especialidad y cada viñeta, separa las técnicas de la marquesina, gira en el sello y señala la zona activa en la silueta del cuerpo. No hay iconografía genérica que compita con ella: los pocos iconos funcionales son de trazo fino (1.6 px).

El movimiento es lento y sin rebote (curva `ease-out` 0.22,1,0.36,1): trazos que se dibujan, apariciones con desenfoque suave, la curva del dolor del método (línea en coral tinta que se dibuja con el scroll uniendo las lentes de los 4 pasos en escalera), marquesina a 48 s, sello a 24 s. Todo se detiene o desaparece con `prefers-reduced-motion`.

**Key Characteristics:**
- Crema de lino como lienzo; melocotón para campos y superficies; negro azulado para texto y estados seleccionados.
- Coral reservado a la acción (CTA de WhatsApp) y al grafismo de la elipse.
- Outfit 500 grande y aireado para titulares y cifras; Atkinson Hyperlegible para leer.
- Formas ovaladas y píldoras; tarjetas con esquina amplia de 28 px.
- Sombras cálidas tintadas de melocotón, nunca grises.
- Una sola banda oscura (el tema `dark`) para el cierre de contacto.

## Colors

Pasteles cálidos y apagados sobre crema, anclados por el negro azulado del uniforme y un coral medido del logo.

### Primary
- **Coral del logo** (`coral-logo`): relleno del botón principal (pedir cita por WhatsApp), selección de texto, anillos del mapa de domicilio y halos de la silueta. Nunca como fondo de sección.
- **Coral tinta** (`coral-tinta`): la versión legible del coral sobre fondos claros. Trazo de la elipse del logo, marcas de especialidad, viñetas, numerales 01–04, icono de ubicación y anillo de foco.

### Neutral
- **Crema de lino** (`crema-lino`): fondo de página, fondo de chips y de tarjetas de opinión.
- **Melocotón suave** (`melocoton-suave`): campos de sección alternos (especialidades, método), paneles y la caja de contacto.
- **Melocotón uniforme** (`melocoton-uniforme`): el uniforme 2 rebajado. Fondo de marcos de foto, del selector segmentado, de las etiquetas y de la textura de listones.
- **Negro azulado** (`negro-azulado`): todo el texto principal, contorno de la silueta, botón secundario y el relleno de cualquier estado seleccionado.
- **Pizarra** (`pizarra-muted`): entradillas, descripciones y metadatos.
- **Hilo** (`hilo-borde`): filetes de 1 px entre filas de lista, marquesina, chips y cabecera.

### Banda oscura (tema `dark`)
- **Banda uniforme** (`banda-uniforme`), **superficie** (`banda-superficie`), **texto crema** (`banda-texto`) y **coral sobre uniforme** (`banda-coral`): la sección de contacto se pinta con `data-theme="dark"`, igual que el cartel de la consulta.

### Named Rules
**The Coral Is Action Rule.** El coral solo aparece en la llamada a la acción y en el grafismo de la elipse. Un texto, un fondo o un borde decorativo en coral rompe la jerarquía del CTA.

**The Ink Pressed Rule.** El estado seleccionado es siempre negro azulado con texto crema: chip de zona pulsado, pestaña activa del selector, hover del botón secundario y de las flechas del carrusel.

## Typography

**Display Font:** Outfit Variable (con system-ui)
**Body Font:** Atkinson Hyperlegible Next Variable (con system-ui)
**Cifras:** Outfit, mediante la familia "Cifras" limitada a U+0030–0039 delante de Atkinson.

**Character:** Una geométrica redonda a peso 500, grande y con tracking negativo, que habla con calma; una hiperlegible pensada para baja visión que hace el trabajo de lectura.

### Hierarchy
- **Display** (500, clamp(2.6rem, 6.4vw, 5.4rem), 1.02, -0.035em, máx. 12–15ch): titular del hero y del cierre de contacto.
- **Headline** (500, clamp(step-2, 4vw, step-4), 1.1, -0.02em, `text-wrap: balance`): un h2 por sección, ancho limitado a 14–22ch.
- **Title** (500, clamp(1.75rem, 3.4vw, 2.6–2.75rem), 1.05, -0.03em): nombre de especialidad, paso del método, zona del cuerpo.
- **Figure** (500, clamp(3rem, 7vw, 5rem), 1, -0.04em, cifras tabulares): precios.
- **Lead** (400, step-1 ≈ 23 px, 1.5, color pizarra, 44–52ch): entradillas de sección y textos de paso.
- **Body** (400, 19 px, 1.65, medida 62ch): texto corrido.
- **Label** (400 o 700, step--1 ≈ 15.6 px): chips, etiquetas, pies, navegación. Los términos de definición (`dt`) van en 700 a tamaño de cuerpo.

La escala es modular: base 1.1875rem × 1.22 por paso (step--1 a step-6).

### Named Rules
**The Digits In Outfit Rule.** Los dígitos se componen siempre en Outfit (familia "Cifras"): el cero tachado de Atkinson parece texto tachado en horarios y precios.

**The Big And Airy Rule.** Los titulares no pasan de peso 500 ni se ponen en mayúsculas; la jerarquía sale del tamaño y del aire, no del grosor.

## Layout

Contenedor de 72rem con 1.25rem de margen lateral (`min(100% - 2.5rem, 72rem)`); separación vertical de sección `clamp(4rem, 8vw, 7rem)`. El ritmo base es 4 px. A partir de 900 px las secciones pasan a dos columnas asimétricas (1.15/0.85, 0.8/1.2, 0.9/1.1): nunca columnas iguales ni rejillas de tres tarjetas. Las listas de especialidades son filas a ancho completo separadas por filetes, con nombre a la izquierda y explicación a la derecha.

Los campos melocotón entran con un borde superior curvo (`border-radius: 50% 50% 0 0 / 100% 100% 0 0`, 28–72 px de alto) que se aplana al hacer scroll. En el método, la imagen queda fija (`sticky`, top 7rem) y los pasos ocupan 62vh cada uno, con opacidad 0.38 hasta activarse. En móvil todo pasa a una columna, el CTA del hero ocupa el ancho completo bajo 520 px y una barra fija inferior ofrece WhatsApp y Llamar. Puntos de corte observados: 520, 640, 768, 860, 900 px.

## Elevation & Depth

Sistema mayormente plano con profundidad tonal (crema → melocotón suave → melocotón uniforme) y sombras suaves tintadas de melocotón reservadas a lo que se ve como objeto: fotos enmarcadas, el sello y el panel de zona.

### Shadow Vocabulary
- **Reposo** (`box-shadow: 0 1px 2px oklch(0.27 0.022 280 / 0.05)`): tarjetas de opinión sobre melocotón.
- **Objeto** (`box-shadow: 0 8px 24px oklch(0.45 0.06 40 / 0.08)`): sello giratorio, panel de "¿Dónde te duele?".
- **Foto** (`box-shadow: 0 24px 48px oklch(0.45 0.06 40 / 0.12)`): marcos ovalados del hero y "Sobre mí", escenario del método, menú móvil.

### Named Rules
**The Warm Shadow Rule.** Las sombras se tiñen de melocotón (hue 40) y son difusas. Nada de sombras grises, duras o desplazadas.

## Shapes

La forma madre es la elipse. Las fotos van en óvalos completos (`border-radius: 50%`) o en arco de medio punto (`999px 999px 28px 28px`); la tarjeta de dirección de la consulta es una elipse 4:3; el mapa de domicilio son elipses concéntricas. Todo lo pulsable es píldora (`999px`). Paneles y cajas usan la esquina amplia de 28 px; los controles pequeños, 16 px. Bordes de 1 px en color hilo; la textura de listones es un `repeating-linear-gradient` vertical de 1 px cada 15 px sobre melocotón uniforme.

### Named Rules
**The Two Arc Rule.** La elipse de dos arcos del logo es el único grafismo: marco, viñeta, separador, sello e indicador. No se añaden iconos ilustrativos ni formas decorativas ajenas a ella.

## Components

### Buttons
- **Shape:** píldora (999px), alto mínimo 44/48/56 px según tamaño, peso 600.
- **Primary:** relleno coral con texto negro azulado; un solo CTA primario visible por bloque. Hover: `brightness(0.95)`, 140 ms.
- **Secondary:** borde de 1 px negro azulado, sin relleno; hover se rellena de negro azulado con texto crema.
- **Ghost:** enlace subrayado de 1 px (2 px en hover), sin relleno lateral para alinear con el texto.
- **Focus:** contorno de 2 px en coral tinta, desplazado 3 px.

### Chips
- **Zona del cuerpo:** píldora de 44 px, fondo crema, borde hilo, texto label. Hover: borde negro azulado. Pulsado (`aria-pressed`): negro azulado con texto crema.
- **Etiqueta:** píldora pequeña sobre melocotón uniforme (técnicas usadas) o crema con borde hilo ("También trato"). No interactiva.

### Cards / Containers
- **Corner Style:** 28px.
- **Background:** melocotón suave sobre crema, o crema sobre melocotón.
- **Shadow Strategy:** ver Elevation; el panel de zona usa la sombra de objeto.
- **Internal Padding:** clamp(1.5rem, 3vw, 2.5rem).

### Navigation
Cabecera fija de 72 px, crema al 90 % con desenfoque y filete inferior. Marca (elipse dibujada + nombre en Outfit + "Fisioterapeuta" en label pizarra) a la izquierda, enlaces en label pizarra que pasan a negro azulado, CTA primario pequeño. En móvil, menú en `<details>` con panel de 16 px de esquina.

### Selector segmentado
Pista píldora de melocotón uniforme con un pulgar negro azulado que se desliza (260 ms) bajo la pestaña activa, cuyo texto pasa a crema. Patrón de pestañas WAI-ARIA; sin JS se ven ambos paneles.

### Sello giratorio
Disco crema de 8.5rem con sombra de objeto, texto en mayúsculas de Outfit 500 alrededor (15 px, +0.06em) y la elipse del logo en coral tinta en el centro; gira en 24 s. Es el único lugar con texto en mayúsculas.

### ¿Dónde te duele?
Silueta de trazo negro azulado de 1.4 px rellena de melocotón suave; cada zona es un halo coral translúcido y la activa muestra la elipse del logo respirando (2.6 s). Los chips son el control accesible; el panel cambia con un fundido de 180 ms.

### Marquesina
Banda crema entre filetes con las técnicas en Outfit step-2, separadas por la elipse del logo en coral tinta; 48 s por ciclo, pausa al pasar el ratón.

## Do's and Don'ts

### Do:
- **Do** reservar el coral del logo para el botón de WhatsApp y el grafismo de la elipse; usa coral tinta para trazos sobre fondo claro.
- **Do** enmarcar las fotos en óvalo o arco de medio punto, con fondo melocotón uniforme y la sombra de foto.
- **Do** usar la elipse de dos arcos como viñeta, separador e indicador de estado.
- **Do** marcar la selección con negro azulado y texto crema.
- **Do** componer los dígitos en Outfit y los precios con cifras tabulares.
- **Do** mantener el texto de lectura a 19 px con interlineado 1.65 y medida de 62ch como máximo.
- **Do** dar a cada movimiento su versión quieta bajo `prefers-reduced-motion`.

### Don't:
- **Don't** usar el coral como fondo de sección, color de texto corrido o borde decorativo.
- **Don't** usar sombras grises, duras o desplazadas.
- **Don't** subir los titulares de peso 500 ni ponerlos en mayúsculas.
- **Don't** añadir antetítulos en mayúsculas sobre los titulares; la sección se abre con su h2.
- **Don't** montar rejillas de tres tarjetas iguales ni columnas simétricas a 50/50 para contenido principal.
- **Don't** introducir iconos ilustrativos o de relleno; los funcionales van a trazo fino de 1.6 px.
