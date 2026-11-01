---
name: seo-review
description: >-
  Audits technical SEO, structured data schemas (JSON-LD), canonical URLs, dynamic sitemaps,
  robots rules, internal link integrity, and anti-exaggeration quality guidelines.
  Use when editing page metadata, layout schemas, routing, or adding new content pages.
---

# SEO Review Skill — PezCode

## Propósito y Cuándo Usar
Debe activarse cuando se modifiquen metadatos en páginas (`metadata` o `generateMetadata`), componentes de Schema.org (`Taxon`, `Article`, `BreadcrumbList`, `FAQPage`), archivos dinámicos de indexación (`app/sitemap.ts`, `app/robots.ts`) o la estructura de enlaces internos.

## Puntos de Control Obligatorios

### 1. Metadatos y Estructura Semántica
- **`title`**: Formato `Nombre Común (Nombre Científico) - Ficha Técnica / Guía | Pezcode` (longitud óptima: 50–65 caracteres).
- **`description`**: Resumen original con parámetros clave (pH, temperatura, litraje mínimo) entre 120 y 160 caracteres.
- **`canonical`**: URL canónica absoluta coherente apuntando a `https://pezcode.me/...`.
- **Open Graph y Twitter Cards**: `og:image`, `og:title`, `og:description` y `twitter:card: summary_large_image`.

### 2. Datos Estructurados (Schema JSON-LD)
- **Fichas de Peces (`Taxon`)**:
  - Propiedad `name`: Nombre científico aceptado (ej. *Betta splendens*).
  - Propiedad `alternateName`: Nombre común (ej. Pez Betta).
  - Propiedad `sameAs`: Enlace canónico a Wikidata, GBIF o FishBase.
  - No usar propiedades inventadas ni no estándar en `Taxon`.
- **BreadcrumbList**: Jerarquía semántica clara (`Inicio > Atlas de Peces > [Nombre de Especie]`).
- **FAQPage**: En guías y fichas con acordeones de preguntas frecuentes.

### 3. Rastreo e Indexación
- **`app/sitemap.ts`**: Genera dinámicamente las 66 URLs del Atlas, 20 artículos y páginas raíz con `priority` y `changeFrequency`.
- **`app/robots.ts`**: Permite el rastreo de páginas públicas e incluye la referencia al sitemap.
- **Entorno Preview**: Debe devolver la cabecera `X-Robots-Tag: noindex` en todos los despliegues de ramas no productivas (`*.pages.dev`).

### 4. Detección de Afirmaciones Exageradas
- Comprobación contra frases de autoridad falsa ("avalado por científicos mundiales", "el único tratamiento 100% infalible"). Reemplazar por formulaciones prudentes basadas en evidencia.

## Herramienta de Auditoría
```bash
node scripts/audit-seo.js
```
Analiza las páginas generadas en `out/`, valida que los enlaces internos no contengan URLs rotas (código 404) y comprueba la presencia de metadatos requeridos.
