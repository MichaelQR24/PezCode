# PezCode — Estado Operativo Actual (`STATE.md`)

**Última actualización:** 2026-12-05
**Proyecto:** PezCode (`https://pezcode.me`)
**Objetivo comercial:** Consolidar una plataforma de referencia en acuariofilia de agua dulce, aumentar tráfico orgánico sostenible y monetizar mediante Google AdSense con cero costos adicionales de infraestructura/IA.

---

## 1. Estado Git y Fase Actual

- **Fase actual (local, bloqueo externo de originales):** Fase 24 — Recuperación de imágenes e independencia de Cloudinary (infraestructura estática local, manifiesto 66/66, pipeline `sharp`, diagnóstico `X-Cld-Error` y corrección de `ws@8.23.1` completados; migración de activos bloqueada por ausencia local de las 66 fotografías originales).
- **Cadena lineal pendiente de integración a `main`:** Fase 21 (`6051636`) → Fase 22 (`7cc002f`) → Fase 22.1 (`a2cc891`) → Fase 23 (`e09d6ec`) → Fase 24 (esta rama).
- **Rama activa local:** `perf/phase24-static-image-delivery`.
- **Estado de `main` local:** `d9f2700` (`Merge pull request #3 from MichaelQR24/perf/cloudinary-optimization`).

---

## 2. Capacidades Activas del Producto y Ecosistema (Verificadas)

- **Producto intacto:** Next.js `16.4.6` (`output: 'export'`, `--webpack`), React `19.2.1`, TypeScript `5.9.3`, Tailwind CSS `4`, Cloudflare Pages; 66 fichas del Atlas, 66 relatos «Detrás del Cristal», 6 fichas Editorial V2, 20 guías `/aprende`, 103 URLs en `sitemap.xml`, 108 páginas SSG.
- **Entrega de imágenes preparada para Cloudflare Pages Free:** resolución centralizada en `lib/imageUtils.ts` + manifiesto `lib/localImageManifest.ts` (66/66 mapeados con `available: false` actualmente) + optimizador `scripts/optimize-species-images.js` (`sharp` ya instalado, 3 niveles WebP: `hero` 800 px, `card` 440 px, `mini` 160 px → 198 archivos totales, < 1 % del límite de 20,000 archivos de Cloudflare Pages Free).
- **Seguridad de dependencias:** `next@16.4.6` (`0` vulns) y `ws@8.23.1` en lockfile → **`npm audit --omit=dev` = 0 vulnerabilidades en producción**.
- **Monetización y datos:** Supabase solo lectura (`SELECT`) + fallback, AdSense Auto Ads en `<head>` + `public/ads.txt`, GA4 (`G-F3C6E8XRP0`) y Consent Mode v2 + TCF/CMP intactos.

---

## 3. Validaciones Realmente Ejecutadas (Fase 24 — 2026-12-05)

- **Diagnóstico HTTP Cloudinary:** `HEAD` y `GET` verifican `HTTP 401 Unauthorized` con cabecera oficial **`X-Cld-Error: cloud_name duzblxx5e is disabled`** tanto en URLs transformadas como originales.
- **Colaboración Modalidad C (Antigravity + Codex en worktree aislado):** solapamiento UTC real (`Codex: 01:27:52Z–01:29:49Z`, `Antigravity: 01:28:02Z–01:28:24Z`); Codex implementó `lib/localImageManifest.ts`, `lib/imageUtils.ts` y 21 nuevas pruebas (`33/33` en `lib/imageUtils.test.ts`); Antigravity implementó `scripts/optimize-species-images.js` (`--self-test` OK en `os.tmpdir`) y actualizó `ws` a `8.23.1`.
- **Quality Gate (`node scripts/quality-gate.js`):** TS 0 errores, ESLint 0 errores (8 warnings preexistentes), Vitest **166/166** (9 suites), Next.js `16.4.6` SSG **108/108 páginas**, `audit-release.js` APROBADO.
- **Playwright E2E (referencia Fase 23 sobre `16.4.6`):** `180/204` aprobadas; las 24 restantes continúan bloqueadas por `HTTP 401` de Cloudinary hasta ingestar los 66 originales locales (no se maquillan ni ocultan pruebas).

---

## 4. Estado de Plataformas Externas (Verificado vs Pendiente)

| Plataforma | Estado en repositorio | Estado en vivo / verificación externa |
| :--- | :--- | :--- |
| **Cloudinary (`duzblxx5e`)** | Infraestructura de reemplazo local lista (`0/66` originales disponibles) | **DESHABILITADA (`HTTP 401`, `X-Cld-Error: cloud_name duzblxx5e is disabled`)** — requiere acción del propietario para exportar los 66 originales o aportarlos desde respaldo propio |
| **Google AdSense** | Script `<head>`, `ads.txt`, Consent Mode v2 + CMP listos | Pendiente de verificar aprobación y CMP Funding Choices en consola |
| **Google Search Console** | 103 URLs en `sitemap.xml`, canónicos y JSON-LD listos | Pendiente de verificar tras despliegue (dato histórico 2026-11-08: 19 indexadas, 29 sin indexar) |
| **Supabase** | 100 % `SELECT` + fallback offline | Pendiente de verificar disponibilidad Free tier, keep-alive y RLS |

---

## 5. Bloqueos y Siguiente Acción Recomendada

- **BLOQUEO REAL ÚNICO PARA MIGRACIÓN Y PR:** faltan los **66 archivos originales de fotografías de especies** (ausentes en repo, Git y discos locales; `duzblxx5e` deshabilitado en Cloudinary).
- **Siguiente acción del propietario (Michael):**
  1. Obtener los 66 originales (reactivando temporalmente Cloudinary `duzblxx5e` para descarga o reuniendo sus archivos fuente en una carpeta local).
  2. Ejecutar un solo comando: `node scripts/optimize-species-images.js --input "<carpeta-originales>"` (genera los 198 WebP en `public/images/species/` y activa `available: true` en `lib/localImageManifest.ts`).
  3. Conectar las 4 líneas de Open Graph/JSON-LD (`app/atlas/[fishId]/page.tsx` y `FishDetailV2.tsx`) a `getAbsoluteImageUrl(..., 'hero')`, correr `npm run quality:full` (objetivo **204/204** E2E con 0 peticiones a Cloudinary) y autorizar el PR hacia `main`.
