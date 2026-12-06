# PezCode — Estado Operativo Actual (`STATE.md`)

**Última actualización:** 2026-12-06
**Proyecto:** PezCode (`https://pezcode.me`)
**Objetivo comercial:** Consolidar el PezCode original como plataforma de referencia en acuariofilia de agua dulce, aumentar tráfico orgánico sostenible y monetizar mediante Google AdSense con cero costos adicionales de infraestructura/IA (`S/ 0`).

---

## 1. Estado Git y Fase Actual

- **Decisión definitiva del propietario (2026-12-06):** Michael abandonó los rediseños **Aqua Lab** (Fases 25–28A) y **Aqua Studio** (Fase 28A.1) y ordenó restaurar el **diseño original de PezCode** sin modificaciones visuales ni funcionales sobre su interfaz pública.
- **Rama activa de restauración:** `restore/pezcode-original` (worktree aislado `C:\Users\USER\Desktop\PezCode-original`), creada desde el commit verificado **`b26fed3`** (`perf/phase24-static-image-delivery`).
- **Verificación de fidelidad visual:** `git diff d9f2700..b26fed3 -- app/ components/` es idéntico a `d9f2700..e09d6ec`, garantizando el **100 % del diseño visual y funcionalidades del PezCode original** (barra promocional naranja-rosa, logotipo original, navbar con botones redondeados, hero azul océano `#020617` con fondo animado, Especie Destacada del Día, Atlas de 66 especies, 66 relatos «Detrás del Cristal», 6 fichas V2 + 60 legacy, 20 guías `/aprende`, Buscador, Laboratorio de Compatibilidad, Calculadoras Técnicas, Diagnóstico, Trucos y Ahorro, Glosario y FAQ).
- **Respaldo histórico preservado intacto:**
  - `feat/pezcode-v2-aqua-lab` en `80ebba0` (worktree `C:\Users\USER\Desktop\PezCode`): preserva Fases 25–28A (`1d89054`, incluyendo Editorial Studio, 12 fotografías reales verificadas + 36 WebP + licencias y `scripts/sync-supabase-storage.js`) y WIP de Aqua Studio (`80ebba0`).
  - `main` intacto en `d9f2700` (sin `push`, sin `merge`, sin despliegues).

---

## 2. Capacidades Activas del Producto y Mejoras Preservadas

- **PezCode original completo:** Next.js `16.4.6` (`output: 'export'`, `--webpack`), React `19.2.1`, TypeScript `5.9.3`, Tailwind CSS `4`, Cloudflare Pages; **66 especies** en Atlas, **66 relatos** «Detrás del Cristal», **6 fichas Editorial V2**, **20 guías** `/aprende`, **103 URLs canónicas** en `sitemap.xml` y **108 páginas SSG** en `out/`.
- **Mejoras técnicas preservadas sin alterar la UI:**
  - Ecosistema autónomo completo de Fases 22 / 22.1 (`AGENTS.md`, `docs/STATE.md`, `docs/DECISIONS.md`, `.agents/ORCHESTRATION.md`, 7 Agent Skills, hooks proporcionales y protocolo Antigravity + Codex).
  - Mejoras SEO de Fase 21 (`6051636`), parches de seguridad de Fases 23–24 (`next@16.4.6`, `ws@8.23.1`, Node 22 en CI).
  - Infraestructura local de imágenes WebP de Fase 24 (`lib/localImageManifest.ts`, `lib/imageUtils.ts`, `scripts/optimize-species-images.js`).
  - Workflow de salud solo lectura de Supabase trasladado de forma selectiva: `.github/workflows/supabase-health.yml` (pendiente de activación tras futura integración autorizada en `main`).
- **Monetización y datos:** Supabase solo lectura (`SELECT`) + fallback `scripts/fish-data-backup.json`, AdSense Auto Ads en `<head>` + `public/ads.txt`, GA4 (`G-F3C6E8XRP0`) y Consent Mode v2 + TCF/CMP intactos.

---

## 3. Validaciones Realmente Ejecutadas (Restauración — 2026-12-06)

- **Compilación y pruebas sobre `restore/pezcode-original` (`C:\Users\USER\Desktop\PezCode-original`):**
  - `tsc --noEmit`: **0 errores**.
  - `vitest run`: **166/166 pruebas aprobadas** (9 suites).
  - `npm run build`: **108/108 páginas estáticas generadas** en `out/` + `out/_headers` generado (`X-Robots-Tag: noindex, nofollow` en ramas no-`main`).
  - `node scripts/audit-seo.js`: **APROBADO** (sitemap, robots, canónicos bidireccionales, 66 fichas Atlas, cero `<ins>` de AdSense, `_headers`).
  - `node scripts/audit-security.js`: **APROBADO** (sin secretos, solo `anon` + `SELECT`).
- **Verificación real en navegador con Playwright (`scripts/serve-out.js`):**
  - Capturas visuales reales inspeccionadas en escritorio (`1440×900`) y móvil (`390×844`): `/`, `/atlas`, `/atlas/betta`, `/calculadoras`, `/compatibilidad`.
  - Navegación interactiva (`/` → `/atlas` con 67 enlaces de especies), cálculo en vivo en `/calculadoras` (`80×40×45` → `144` litros visible), carga de `/compatibilidad`: **OK**.
  - Errores de ejecución (`pageerror`): **0**. Errores de hidratación React 19: **0**. Desbordamiento horizontal (`1440px` y `390px` en 5 rutas): **0**.
  - Imágenes verificadas: logotipo local (`public/images/iconopezcode.svg`), favicons y banners OG cargan con `HTTP 200`; fotografías de especies en Cloudinary (`res.cloudinary.com/duzblxx5e`) devuelven **`HTTP 401`** (esperado por cuenta externa deshabilitada).

---

## 4. Estado de Imágenes y Plataformas Externas

| Recurso / Plataforma | Estado en `restore/pezcode-original` | Nota operativa |
| :--- | :--- | :--- |
| **Imágenes locales de marca** | `iconopezcode.svg`, favicons, `pezcode_banner.png`, `calculadora_litraje_og_image.png` | **Cargan OK (`HTTP 200`)** |
| **Fotografías de las 66 especies** | URLs históricas en `res.cloudinary.com/duzblxx5e` | **No disponibles (`HTTP 401`, cuenta Cloudinary deshabilitada)** — no se re-adopta Cloudinary |
| **12 fotos reales verificadas (Fase 27)** | Preservadas en rama `feat/pezcode-v2-aqua-lab` (`1d89054` / `80ebba0`) | Listas con 36 WebP + manifiesto de licencias para futura integración en Supabase Storage / WebP locales |
| **Supabase** | 100 % `SELECT` + fallback offline + `.github/workflows/supabase-health.yml` | Políticas RLS en consola web pendientes de inspección directa |
| **Google AdSense / GSC** | Script `<head>`, `ads.txt`, Consent Mode v2 + CMP y 103 URLs en `sitemap.xml` | Sin despliegues ni cambios remotos realizados |

---

## 5. Siguiente Acción Recomendada (Sujeta a Autorización de Michael)

1. Revisar visualmente la versión restaurada en local (`C:\Users\USER\Desktop\PezCode-original`) con `npm run dev` o `node scripts/serve-out.js`.
2. Definir en la siguiente fase la estrategia de reemplazo progresivo de las **66 fotografías de especies** sin Cloudinary (reutilizando las 12 fotografías reales verificadas de Fase 27 + Supabase Storage o WebP locales en Cloudflare Pages mediante `scripts/optimize-species-images.js`).
3. No ejecutar `git push`, `git merge` hacia `main` ni despliegues hasta recibir aprobación expresa del propietario.
