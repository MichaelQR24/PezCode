# PezCode — Estado Operativo Actual (`STATE.md`)

**Última actualización:** 2026-12-05
**Proyecto:** PezCode (`https://pezcode.me`)
**Objetivo comercial:** Consolidar una plataforma de referencia en acuariofilia de agua dulce, aumentar tráfico orgánico sostenible y monetizar mediante Google AdSense con cero costos adicionales de infraestructura/IA.

---

## 1. Estado Git y Fase Actual

- **Fase completada actual (local):** Fase 22 — Optimización del ecosistema de desarrollo autónomo (hooks, memoria persistente, organización documental, Skills, protocolo Antigravity + Codex y cobertura CI).
- **Fase funcional previa (pendiente de integración a `main`):** Fase 21 / 21.1 — Crecimiento SEO técnico, consolidación de `robots.ts`, calibración de títulos y diagnóstico de Google Search Console.
- **Rama activa local:** `chore/phase22-agent-workflow-optimization` (creada desde `seo/pezcode-search-console-growth` en `6051636`).
- **Estado de `main` local:** `d9f2700` (`Merge pull request #3 from MichaelQR24/perf/cloudinary-optimization`).
- **Pendiente de integración:** los 3 commits de Fase 21 (`5397ea3`, `5103c0f`, `6051636`) y el trabajo de Fase 22 aún no se han fusionado ni desplegado a `main`.

---

## 2. Capacidades Activas del Producto (Verificadas en Código)

- **Arquitectura:** Next.js `16.4.3` (`output: 'export'`), React `19.2.1`, TypeScript `5.9.3`, Tailwind CSS `4`, Cloudflare Pages.
- **Catálogo:** 66 fichas del Atlas (`/atlas/[fishId]`), 66 relatos «Detrás del Cristal» (`app/atlas/stories/`), 6 fichas Editorial V2 (`betta`, `barbo-tigre`, `ancistrus`, `neon-tetra`, `guppy`, `cory`), 20 guías (`/aprende`), buscador, calculadoras, compatibilidad, diagnóstico, glosario y páginas legales.
- **Exportación SSG y SEO:** 108 páginas estáticas, 103 URLs canónicas en `sitemap.xml`, JSON-LD (`Taxon`, `Article`, `FAQPage`, `SoftwareApplication`, `BreadcrumbList`, `Organization`, `WebSite`) y `X-Robots-Tag: noindex, nofollow` automático en previews.
- **Datos e imágenes:** Supabase en modo solo lectura (`SELECT`) con fallback determinista (`scripts/fish-data-backup.json`) y Cloudinary centralizado con 5 presets (`f_auto,q_auto,c_limit`).
- **Monetización y privacidad:** AdSense Auto Ads en `<head>` + `public/ads.txt`, GA4 (`G-F3C6E8XRP0`), Google Consent Mode v2 (denegado por defecto) y coexistencia TCF/CMP (`components/CookieBanner.tsx`).
- **Ecosistema IA:** `AGENTS.md` unificado, memoria (`docs/STATE.md`, `docs/DECISIONS.md`), 7 Skills en `.agents/skills/`, hooks corregidos (`hook-post-tool.js` + `hook-stop.js`) y protocolo bajo demanda para `codex-cli 0.174.0` (auth `chatgpt`).

---

## 3. Validaciones Realmente Ejecutadas

- **Fase 22 (2026-12-05 — ejecutadas en esta rama):**
  - Suite integral de hooks (`node scripts/test-stop-hook.js` sobre fixture Git temporal): **43/43 aserciones aprobadas** (cubre las 10 pruebas obligatorias: lectura, edición, terminal/commit/renombrado/borrado, docs/Skills sin Playwright, QA inválido, reportes expirados, límite de 3 ciclos sin `executionNum`, aislamiento de sesiones, cambios previos del usuario y guardas de seguridad).
  - Validación de sintaxis JS (`node --check` en los 6 scripts modificados), JSON de `.agents/hooks.json`, frontmatter YAML de las 7 Skills, estructura de `.github/workflows/ci.yml` y `git diff --check`.
  - Verificación de referencias tras archivado (`node scripts/verify-fase18-closure.js`): 6/6 reportes resueltos en `docs/archive/reports/`, 66/66 relatos verificados.
  - Preservación del producto: 0 archivos modificados en `app/`, `components/`, `lib/`, `public/`, `package.json` y `package-lock.json`.
  - Quality Gate proporcional (`node scripts/quality-gate.js`, sin Playwright): TypeScript estricto (0 errores), ESLint (0 errores, 8 warnings preexistentes), Vitest **145/145 aprobadas** (9 suites) y Next.js SSG (108/108 páginas).
- **Fase 21 (histórica — 2026-11-08/09, commit `6051636`):**
  - Playwright E2E registrado: 204/204 pruebas aprobadas en 6 viewports (no re-ejecutado en Fase 22 al no modificarse UI).

---

## 4. Estado de Plataformas Externas (Verificado vs Pendiente)

| Plataforma | Estado en repositorio (verificado) | Estado en vivo (requiere verificación externa) |
| :--- | :--- | :--- |
| **Google AdSense** | Script nativo en `<head>`, `public/ads.txt`, Consent Mode v2 + CMP listos | **Pendiente de verificar** en consola AdSense (aprobación, anuncios activos y CMP Funding Choices) |
| **Google Search Console** | 103 URLs en `sitemap.xml`, canónicos y JSON-LD listos en rama Fase 21 | **Pendiente de verificar tras despliegue** (dato histórico del 2026-11-08: 19 indexadas, 29 sin indexar con último rastreo abril–junio 2026) |
| **Supabase** | Consumo 100 % `SELECT` + fallback offline operativo | **Pendiente de verificar** en dashboard (disponibilidad/pausa Free tier y confirmación en vivo de RLS) |
| **Cloudinary** | 5 presets implementados en `main` (PR #3) | **Pendiente de verificar** en dashboard `duzblxx5e` el descenso real de créditos (dato histórico 2026-11-08: 32.29/25 antes del fix) |

---

## 5. Pendientes Inmediatos y Fuera de Alcance de Fase 22

1. Revisar e integrar mediante PR hacia `main` los cambios de Fase 21 (`seo/pezcode-search-console-growth`) y Fase 22 (`chore/phase22-agent-workflow-optimization`) previa autorización del usuario.
2. Verificar despliegue en Cloudflare Pages y confirmar en vivo: Search Console (envío de sitemap e inspección selectiva), estado de aprobación de AdSense, consumo mensual de Cloudinary y estado/disponibilidad de Supabase (evaluar keep-alive compatible con plan gratuito).
3. Planificar futuras olas editoriales (migración gradual de más especies a Editorial V2 y nuevo contenido SEO).

---

## 6. Bloqueos y Limitaciones Conocidas

- **Desfase de Node local vs CI:** la máquina local usa Node `v26.13.0` mientras `.nvmrc`, `.node-version` y GitHub Actions fijan Node `22`.
- **Política de PowerShell local:** `npm.ps1` está bloqueado por `ExecutionPolicy`; usar `cmd /c npm ...` o `node scripts/quality-gate.js` en PowerShell.
- **Aviso de seguridad de Next.js `16.4.3`:** detectado durante `next build` (recomienda actualización de seguridad; no ejecutada en Fase 22 por restricción de no alterar dependencias — planificar en una rama dedicada posterior).
- **Hooks exclusivos de Antigravity:** `.agents/hooks.json` protege sesiones de Antigravity; cualquier edición futura con Codex CLI exige correr manualmente el comando de validación correspondiente antes de cerrar.
- **Sin acceso en vivo desde el agente** a paneles privados de AdSense, Search Console, Cloudflare Pages, Supabase ni Cloudinary.

---

## 7. Siguiente Acción Recomendada

Revisar el diff de `chore/phase22-agent-workflow-optimization`, autorizar el `push`/PR hacia `main` (integrando Fase 21 + Fase 22) y validar en vivo Search Console, AdSense, Cloudinary y Supabase tras el despliegue en producción.
