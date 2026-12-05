# Arquitectura del Sistema — PezCode

Referencia técnica vigente de la arquitectura de **PezCode** (`https://pezcode.me/`). Para reglas operativas ver [`AGENTS.md`](../AGENTS.md); para estado actual y pendientes ver [`docs/STATE.md`](./STATE.md); para decisiones técnicas ver [`docs/DECISIONS.md`](./DECISIONS.md).

---

## 1. Patrón Arquitectónico

- **Modelo:** Sitio 100 % estático pre-renderizado (**SSG** con Next.js `16.4.3` App Router y `output: 'export'`) combinado con lectura defensiva **client-side** hacia Supabase PostgreSQL.
- **Sin backend propio:** No existen `app/api/`, Server Actions ni middleware de servidor.
- **Hosting:** Cloudflare Pages sirve la carpeta compilada `out/` junto con cabeceras de seguridad (y `X-Robots-Tag: noindex, nofollow` en previews) generadas en `postbuild` por `scripts/prepare-headers.js`.
- **Imágenes:** Cloudinary CDN (`res.cloudinary.com/duzblxx5e/...`) con `images: { unoptimized: true }` y 5 presets centralizados (`thumbnail`, `card`, `hero`, `heroMobile`, `mini`) en `lib/imageUtils.ts` (`f_auto,q_auto,c_limit`).

```mermaid
flowchart TB
    subgraph Build["Build SSG (npm run build -> out/)"]
        Next["Next.js 16.4.3 (--webpack, output: export)"]
        LocalData["Datos locales: fish-data-backup.json (66), stories (66), articlesData (20), V2 (6)"]
        Headers["postbuild: scripts/prepare-headers.js -> out/_headers"]
        Next --> Headers
        LocalData --> Next
    end

    subgraph Cloud["Servicios Externos (Capas Gratuitas / Ads)"]
        Supabase[("Supabase PostgreSQL\npublic.fish (solo SELECT)")]
        Cloudinary["Cloudinary CDN\n5 presets f_auto,q_auto"]
        Google["AdSense Auto Ads + GA4 + CMP/TCF"]
    end

    subgraph Client["Navegador (React 19.2.1)"]
        Pages["108 páginas SSG (103 URLs en sitemap.xml)"]
        Interactive["Widgets cliente: Buscador, Compatibilidad, Calculadoras, Diagnóstico, V2, CookieBanner"]
        Pages --> Interactive
    end

    Next -->|"SELECT con fallback determinista"| Supabase
    Next -->|"Genera HTML/CSS/JS estáticos"| Pages
    Interactive -->|"SELECT fish (fallback local si falla)"| Supabase
    Client -->|"Imágenes por preset"| Cloudinary
    Client -->|"Consent Mode v2 -> Ads/GA4"| Google
```

---

## 2. Capas del Repositorio

- **`app/` (Next.js App Router — 108 páginas SSG):**
  - `layout.tsx`: Root layout con Consent Mode v2 inline en `<head>`, `<meta>` y `<script async>` nativo de AdSense, `preconnect`, `GoogleAnalyticsScript`, `OrganizationSchema`, `WebSiteSchema`, `CookieBanner`, `Navbar` y footer legal.
  - `atlas/`: catálogo de 66 especies (`AtlasGrid.tsx`, `fishData.ts`, `fishUniqueContent.ts`), 10 módulos narrativos `stories/` (66 relatos «Detrás del Cristal») y router `[fishId]/page.tsx` que despacha entre **Editorial V2** (`[fishId]/v2/`, 6 especies: `betta`, `barbo-tigre`, `ancistrus`, `neon-tetra`, `guppy`, `cory`) y plantilla **Legacy** (60 especies).
  - `aprende/`: 20 guías educativas en `articlesData.ts` + `[articleId]/page.tsx` con JSON-LD `Article`.
  - Herramientas y utilidades: `buscador/`, `calculadoras/`, `compatibilidad/`, `diagnostico/`, `glosario/`, `faq/`, `trucos-y-ahorro/`.
  - Institucionales y legales: `sobre-nosotros/`, `contacto/` (informativo sin formulario), `privacidad/`, `terminos/`, `cookies/`, `avisos/`, `seguridad/`.
  - SEO dinámico estático: `robots.ts` y `sitemap.ts` (103 URLs canónicas: 17 estáticas + 66 fichas + 20 guías).
- **`components/`:** 24 componentes UI (incluye `BehindTheGlass`, `AtlasVarietyNav`, `CompatibilityTool`, `CookieBanner`, `DynamicFishHero`, `Breadcrumbs`, schemas JSON-LD; los componentes heredados no importados como `AdContainer.tsx` y `GoogleAdSense.tsx` permanecen inactivos por seguridad de hidratación).
- **`lib/`:**
  - `supabase.ts`: cliente singleton con `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
  - `fishService.ts`: consultas `SELECT` a `public.fish` reconciliadas campo por campo contra `scripts/fish-data-backup.json` (solo acepta los 66 IDs curados; nunca inventa parámetros).
  - `imageUtils.ts` y `cloudinaryLoader.ts`: normalización y presets de Cloudinary.
  - `consentValidator.ts`: lógica de Consent Mode v2 y mapeo TCF/CMP.
  - `calculatorUtils.ts` e `interlinking.tsx`: cálculos acuícolas y enlazado interno.
- **Calidad y Engineering OS:**
  - `tests/` (4 suites) + `app/` y `lib/` (5 suites) = 9 suites Vitest (`vitest.config.ts`).
  - `e2e/` (2 specs Playwright en Chromium sobre 6 viewports: `320px`, `375px`, `390px`, `768px`, `1024px`, `1440px`, sirviendo `out/` vía `scripts/serve-out.js`).
  - `.agents/`: `hooks.json`, `ORCHESTRATION.md` y 7 Skills en `.agents/skills/`.
  - `scripts/`: Quality Gate con firma SHA-256 (`quality-gate.js`, `code-state.js`, `quality-gate-validator.js`), hooks (`hook-post-tool.js`, `hook-stop.js`, `test-stop-hook.js`), auditorías (`audit-scientific.js`, `audit-seo.js`, `audit-seo-matrix.cjs`, `audit-security.js`, `audit-release.js`, `verify-supabase-rls.js`) y `prepare-headers.js`.
  - `.github/workflows/ci.yml`: CI en GitHub Actions con Node `22`.

---

## 3. Contratos de Datos y Seguridad

- **Tabla `public.fish` (Supabase):** lectura exclusivamente (`SELECT *`). Si la red o Supabase fallan, `getAllFish()` y `getFishById()` devuelven el respaldo determinista de 66 especies.
- **Sin comentarios ni escritura pública:** el módulo histórico de experiencias/comentarios anónimos fue retirado permanentemente (`docs/DECISIONS.md` ADR-04).
- **Variables de entorno requeridas:** únicamente `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY` (ver `docs/PEZCODE_ENV_TEMPLATE.md` y `docs/PEZCODE_ENV_SETUP.md`).
- **Cabeceras HTTP (`public/_headers` + `scripts/prepare-headers.js`):** `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`, más `X-Robots-Tag: noindex, nofollow` en ramas preview.
