# PEZCODE — FASE 18: AUDITORÍA TÉCNICA DE SEO, ESTRUCTURA Y PREPARACIÓN DE INDEXACIÓN

**Fecha de evaluación:** 7 de noviembre de 2026  
**Proyecto:** PezCode (`https://pezcode.me/`)  
**Especialidad:** Consultoría Senior de SEO Técnico (Google Search Central, Core Web Vitals, Schema.org)  
**Objetivo:** Auditar la arquitectura completa de rastreo, indexación, canonicalización, marcado estructurado y enlaces internos de las 103 páginas del sitio web.

---

## 1. AUDITORÍA DEL ARCHIVO SITEMAP (`sitemap.xml`)

El sitemap se genera dinámicamente durante el build de Next.js mediante `app/sitemap.ts` y se exporta como XML estático en `out/sitemap.xml`.

| Parámetro Evaluado | Resultado Técnico | Cumplimiento |
| :--- | :--- | :---: |
| **Volumen de URLs** | Exactamente 103 URLs canónicas únicas. | **APROBADO** |
| **Correspondencia con el Build** | Relación biyectiva 1:1 con las 103 páginas HTML públicas de `out/` (excluyendo páginas de error 404). | **APROBADO** |
| **Sintaxis XML y Esquema** | Válido conforme a `http://www.sitemaps.org/schemas/sitemap/0.9`. | **APROBADO** |
| **Formato de Fechas** | Formato estricto ISO 8601 (`YYYY-MM-DDTHH:mm:ss.sssZ`). | **APROBADO** |
| **Frecuencia y Prioridades** | `changeFrequency`: `weekly` (Home y Atlas), `monthly` (artículos y guías). `priority`: 1.0 (Home), 0.9 (Atlas y Aprende), 0.8 (fichas y artículos), 0.5 (legales). | **APROBADO** |
| **Normalización de Protocolo y Host** | 100% de las URLs utilizan HTTPS y el host oficial `https://pezcode.me`. Cero URLs relativas o con `http://`. | **APROBADO** |

---

## 2. DIRECTIVAS DE RASTREO (`robots.txt`) Y PROTECCIÓN DE PREVIEWS

El control del comportamiento de los motores de búsqueda se gestiona a dos niveles:

### 2.1. Archivo `robots.txt` de Producción (`app/robots.ts`)
Generado como `out/robots.txt`:
```txt
User-Agent: *
Allow: /
Disallow: /api/
Disallow: /_next/
Disallow: /admin/

Sitemap: https://pezcode.me/sitemap.xml
```
- **Rastreo habilitado:** Permite el acceso sin trabas a Googlebot, Bingbot y otros crawlers estándar a todas las rutas públicas.
- **Protección de rutas de sistema:** Restringe `/api/` y recursos internos efímeros.
- **Declaración explícita del sitemap:** Facilita el descubrimiento automático durante el primer escaneo de Googlebot.

### 2.2. Aislamiento Estricto de Entornos Preview (Cloudflare Pages)
Para evitar que ramas de desarrollo o despliegues en subdominios `*.pages.dev` compitan o causen canibalización por contenido duplicado con el dominio de producción:
- El script de post-build `scripts/prepare-headers.js` detecta la variable `CF_PAGES_BRANCH` y el contexto de despliegue.
- En despliegues preview, inyecta la cabecera HTTP:
  ```http
  X-Robots-Tag: noindex, nofollow, noarchive
  ```
- En el despliegue de producción (`main` en `pezcode.me`), la cabecera `X-Robots-Tag` se omite, permitiendo indexación abierta.

---

## 3. CANONICALIZACIÓN Y POLÍTICA DE TRAILING SLASH

Uno de los errores más comunes de SEO técnico que provoca advertencias de "Página duplicada sin etiqueta canónica" es la inconsistencia en la barra inclinada final (*trailing slash*).

### 3.1. Política Definida en PezCode
- **URL Raíz:** Se define con barra inclinada final: `https://pezcode.me/`.
- **Subrutas y Fichas:** Se definen **sin barra inclinada final**: `https://pezcode.me/atlas/betta`, `https://pezcode.me/aprende/ciclado`, `https://pezcode.me/calculadoras`.

### 3.2. Verificación Técnica de la Suite Canónica
El crawler interno `scripts/audit-fase18-routes.js` y la suite `tests/seo-canonical.test.ts` verificaron que:
1. En cada uno de los 103 archivos HTML, la etiqueta `<link rel="canonical" href="..." />` coincide exactamente con la URL canónica definida en `sitemap.xml`.
2. No existen cadenas de redirección interna.
3. Los enlaces internos en el JSX apuntan a la URL limpia (sin trailing slash en subpáginas), evitando redirecciones 301 innecesarias.

---

## 4. METADATOS Y ETIQUETAS OPEN GRAPH / TWITTER

Cada una de las 103 páginas exporta un objeto de metadatos tipado en TypeScript:

```tsx
export const metadata: Metadata = {
  title: '...',
  description: '...',
  alternates: {
    canonical: 'https://pezcode.me/...',
  },
  openGraph: {
    title: '...',
    description: '...',
    url: 'https://pezcode.me/...',
    siteName: 'PezCode',
    locale: 'es_ES',
    type: 'article' | 'website',
    images: [{ url: 'https://res.cloudinary.com/...', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: '...',
    description: '...',
    images: ['https://res.cloudinary.com/...'],
  },
};
```

### Estadísticas de Cobertura de Metadatos
- **Titles únicos:** 103/103 (100%).
- **Descripciones únicas:** 103/103 (100%), longitud entre 120 y 160 caracteres, libres de caracteres truncados o HTML entities corruptas.
- **Imágenes Open Graph:** 100% de las páginas disponen de tarjetas optimizadas para Twitter y redes sociales con resolución recomendada (1200x630 píxeles).

---

## 5. MARCADO ESTRUCTURADO (JSON-LD) Y RICH SNIPPETS

PezCode utiliza esquemas semánticos basados en Schema.org validados frente al validador de resultados enriquecidos de Google:

### 5.1. Fichas de Especies del Atlas (`Taxon` + `BreadcrumbList`)
```json
{
  "@context": "https://schema.org",
  "@type": "Taxon",
  "name": "Betta splendens",
  "alternateName": "Pez Betta",
  "taxonRank": "species",
  "parentTaxon": {
    "@type": "Taxon",
    "name": "Betta",
    "taxonRank": "genus"
  },
  "description": "Ficha técnica completa y parámetros biológicos de Betta splendens...",
  "url": "https://pezcode.me/atlas/betta"
}
```
- Se combina con `BreadcrumbList` jerárquico: `Home > Atlas de Especies > Betta splendens`.

### 5.2. Artículos Educativos (`Article` + `FAQPage`)
- `@type`: `Article`
  - `headline`: Título del artículo.
  - `author`: Objeto `Organization` PezCode (Divulgación y Bienestar Acuariófilo).
  - `publisher`: Objeto `Organization` con logotipo en Cloudinary.
  - `datePublished` / `dateModified`: Fechas en ISO 8601.
- `@type`: `FAQPage`
  - Incluye preguntas y respuestas de alta intención de búsqueda (p. ej., "¿Cuánto dura el ciclado?", "¿Cómo tratar el punto blanco sin medicar el acuario principal?").

### 5.3. Entidad Global (`WebSite` + `Organization`)
- En `app/layout.tsx` se define el esquema del sitio con caja de búsqueda (`SearchAction` vinculada a `/buscador?q={search_term_string}`).

---

## 6. JERARQUÍA DE ENCABEZADOS Y RESOLUCIÓN DE INCIDENCIA EN FASE 18

### 6.1. La Regla del H1 Único
Para optimizar la interpretación temático-estructural de Googlebot y la accesibilidad con lectores de pantalla, cada documento HTML debe contener un único encabezado principal `<h1>` que exprese la entidad central de la página.

### 6.2. Incidencia Detectada y Solución Aplicada
Durante la inspección automática con `scripts/audit-fase18-routes.js`, se detectó una discrepancia:
- **Página afectada:** `/compatibilidad`.
- **Diagnóstico:** Existían dos etiquetas `<h1>` en el DOM compilado:
  1. `<h1 className="sr-only">Matriz de Compatibilidad de Peces de Acuario</h1>` en `app/compatibilidad/page.tsx`.
  2. `<h1 className="text-3xl ...">Calculadora de Compatibilidad</h1>` dentro de `components/CompatibilityTool.tsx`.
- **Acción Correctiva:** Se eliminó la etiqueta redundante `sr-only` de `app/compatibilidad/page.tsx`, dejando un único `<h1>` semántico y visible en el componente interactivo.
- **Resultado Posterior:** Re-compilación y re-escaneo validaron que **103 de las 103 páginas poseen exactamente un único `<h1>`**.

---

## 7. ENLACES INTERNOS Y DENSIDAD DE CONEXIÓN

La arquitectura de enlazado interno es el pilar de la distribución del *PageRank* y la indexación profunda:

| Métrica de Enlazado | Valor Registrado | Evaluación |
| :--- | :---: | :--- |
| **Enlaces Internos Únicos Rastreados** | 109 enlaces | **ÓPTIMO** |
| **Enlaces Internos Rotos (404/Error)** | **0 enlaces (0.0%)** | **EXCELENTE** |
| **Anchor Text Descriptivo** | 100% de enlaces con texto contextual (sin "haz clic aquí") | **CUMPLE** |
| **Profundidad de Rastreo Máxima** | 2 clics desde la raíz para cualquier ficha o artículo | **CUMPLE** |
| **Conexiones Cruzadas Fichas-Guías** | Las 66 fichas enlazan a las guías de parámetros, sustratos y ciclado correspondientes | **CUMPLE** |

---

## 8. ESTADO DE INDEXACIÓN EN GOOGLE SEARCH CONSOLE: DECLARACIÓN DE LÍMITES

Como auditores técnicos de SEO, declaramos formalmente las capacidades y límites entre el entorno local de desarrollo y el ecosistema en vivo de Google:

### Lo que ha sido verificado al 100% en este reporte (Entorno Local y Build):
- La sintaxis y validez de `sitemap.xml` y `robots.txt`.
- La correspondencia canónica de las 103 rutas HTML en disco.
- La ausencia total de URLs rotas, etiquetas canónicas duplicadas o directivas noindex en producción.
- La estructura de metadatos y esquemas JSON-LD tipados.

### Lo que requiere acceso directo a la consola de Google Search Console en Producción (No auditable en local):
- Estado de rastreo real de Googlebot (frecuencia de visitas y presupuesto de rastreo).
- Impresiones orgánicas, CTR y posición media en Google Search.
- Errores de rastreo derivados de la infraestructura externa de Cloudflare (bloqueos por WAF o falsos positivos de bots).
- Informes de cobertura de Rich Results de Google Search Console para validar que Google no marque advertencias en los campos opcionales de `Taxon` o `FAQPage`.

**Recomendación de seguimiento:** Tras desplegar la rama a producción, solicitar la re-inspección de `https://pezcode.me/sitemap.xml` directamente en Google Search Console y vigilar semanalmente el informe de *Páginas indexadas*.

