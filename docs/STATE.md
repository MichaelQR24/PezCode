# PezCode — Estado Operativo Actual (`STATE.md`)

**Última actualización:** 2026-12-05
**Proyecto:** PezCode (`https://pezcode.me`)
**Objetivo comercial:** Consolidar una plataforma de referencia en acuariofilia de agua dulce, aumentar tráfico orgánico sostenible y monetizar mediante Google AdSense con cero costos adicionales de infraestructura/IA.

---

## 1. Estado Git y Fase Actual

- **Fase completada actual (local):** Fase 23 — Estabilización y preparación para producción (`next@16.4.6` + `eslint-config-next@16.4.6`, corrección de `concurrency` en CI y batería de validación de release).
- **Cadena lineal pendiente de integración a `main`:** Fase 21 (`6051636`) → Fase 22 (`7cc002f`) → Fase 22.1 (`a2cc891`) → Fase 23 (esta rama, sin duplicar commits).
- **Rama candidata local:** `release/phase23-production-readiness`.
- **Estado de `main` local:** `d9f2700` (`Merge pull request #3 from MichaelQR24/perf/cloudinary-optimization`).

---

## 2. Capacidades Activas del Producto y Ecosistema (Verificadas)

- **Producto intacto:** Next.js `16.4.6` (`output: 'export'`, `--webpack`), React `19.2.1`, TypeScript `5.9.3`, Tailwind CSS `4`, Cloudflare Pages; 66 fichas del Atlas, 66 relatos «Detrás del Cristal», 6 fichas Editorial V2 (`betta`, `barbo-tigre`, `ancistrus`, `neon-tetra`, `guppy`, `cory`), 20 guías `/aprende`, 103 URLs en `sitemap.xml`, 108 páginas SSG.
- **Datos, imágenes y monetización:** Supabase solo lectura (`SELECT`) con fallback (`scripts/fish-data-backup.json`), Cloudinary con 5 presets, AdSense Auto Ads en `<head>` + `public/ads.txt`, GA4 (`G-F3C6E8XRP0`) y Consent Mode v2 + TCF/CMP.
- **Ecosistema autónomo Antigravity + Codex:** `AGENTS.md`, memoria (`docs/STATE.md`, `docs/DECISIONS.md`), 7 Skills, modalidades A/B/C en `.agents/ORCHESTRATION.md`, hooks endurecidos (`46/46` aserciones) y `codex-cli 0.174.0` (`Logged in using ChatGPT`).

---

## 3. Validaciones Realmente Ejecutadas (Fase 23 — 2026-12-05)

- **Evaluación de seguridad `next` (Antigravity + Codex Modalidad B):**
  - Identificados 7 GHSAs `moderate` en `16.4.3` (`<= 16.4.4`): `GHSA-mfr8-8qww-v76h`, `GHSA-vc7v-qv4w-wrv8`, `GHSA-7qx7-33qx-rqx2`, `GHSA-f3mh-rxg3-f5g2`, `GHSA-pc58-hwjq-p385`, `GHSA-rhh4-g77r-r9qj`, `GHSA-vvgp-ww4w-46vf`. No explotables en runtime estático `out/`, pero `16.4.3` dispara `SecurityFatalError` en builds limpios (CI/Cloudflare Pages).
  - Parche aplicado (`16.4.6`): **`npm audit` → 0 vulnerabilidades en `next`**. Única vulnerabilidad prod restante: transitiva `ws` (`GHSA-37g9-w4hg-h9qr`, vía Supabase realtime), no aplicable al cliente estático REST.
- **Quality Gate estándar (`node scripts/quality-gate.js` sobre `16.4.6`):** **APROBADO (4/4)** — TypeScript 0 errores, ESLint 0 errores (8 warnings preexistentes), Vitest **145/145** (9 suites), Next.js SSG **108/108 páginas** sin `SecurityFatalError`.
- **Auditorías de release:** `audit-seo.js` **APROBADO (8/8)**, `audit-security.js` **APROBADO** (nota RLS cloud pendiente), `test-stop-hook.js` **46/46**, `audit-release.js` **APROBADO**.
- **Playwright E2E (6 viewports sobre build `16.4.6`):** **180/204 aprobadas** (100 % layout, 0 overflow, 0 hidratación, todos los widgets V2 y «Detrás del Cristal» OK); **24 fallos externos** únicamente en carga de imagen hero (`naturalWidth: 0`) por **`HTTP 401 Unauthorized` en Cloudinary (`duzblxx5e`)**.
- **Preservación:** `0` archivos modificados en `app/`, `components/`, `lib/`, `public/`, `e2e/` ni `tests/`.

---

## 4. Estado de Plataformas Externas (Verificado vs Pendiente)

| Plataforma | Estado en repositorio | Estado en vivo / verificación externa |
| :--- | :--- | :--- |
| **Cloudinary (`duzblxx5e`)** | 5 presets activos en `main` (PR #3) | **BLOQUEO EN VIVO VERIFICADO (2026-12-05):** `res.cloudinary.com/duzblxx5e/...` responde **`HTTP 401 Unauthorized`** (rompe imágenes y 24 tests E2E de CI) |
| **Google AdSense** | `<head>` script nativo, `ads.txt`, Consent Mode v2 + CMP listos | **Pendiente de verificar** en consola AdSense (aprobación, anuncios activos y CMP Funding Choices) |
| **Google Search Console** | 103 URLs en `sitemap.xml`, canónicos y JSON-LD listos | **Pendiente de verificar tras despliegue** (dato histórico 2026-11-08: 19 indexadas, 29 sin indexar) |
| **Supabase** | Consumo 100 % `SELECT` + fallback offline operativo | **Pendiente de verificar** en dashboard (disponibilidad Free tier, keep-alive y RLS en vivo) |

---

## 5. Bloqueos y Limitaciones Conocidas

- **BLOQUEO EXTERNO CRÍTICO — Cloudinary `HTTP 401 Unauthorized`:** impide que pasen las 24 aserciones de carga de imagen hero en Playwright (tanto local como en GitHub Actions CI) y afecta la visualización real de imágenes del catálogo. Requiere acción manual del propietario en el dashboard de Cloudinary (`duzblxx5e`) antes de fusionar/desplegar (o planificar migración de activos estáticos).
- **Node local (`v26.13.0`) vs CI (`22`):** Node 22 no está instalado localmente (`nvm`/`fnm`/`volta` ausentes); `.nvmrc`, `.node-version` y CI mantienen Node `22`.
- **PowerShell local (`ExecutionPolicy`):** bloquea `.ps1`; usar `codex.cmd`, `cmd /c npm ...` o `node scripts/...`.
- **CI `concurrency` resuelto:** `.github/workflows/ci.yml` ahora agrupa por `ci-${{ github.event_name }}-${{ github.event.pull_request.number || github.ref_name }}` evitando que `push` cancele checks requeridos de `pull_request`.

---

## 6. Siguiente Acción Recomendada

1. **Desbloquear Cloudinary (`duzblxx5e`)** para restablecer respuestas `HTTP 200` en las imágenes (o aprobar migración de los 66 activos optimizados a Cloudflare/estático).
2. Re-ejecutar `cmd /c npm run test:e2e` para confirmar **204/204** y autorizar `push`/PR de `release/phase23-production-readiness` hacia `main` integrando Fases 21 + 22 + 22.1 + 23.
3. Tras el despliegue en Cloudflare Pages, verificar Search Console, AdSense y Supabase en vivo.
