# PezCode — Estado Operativo Actual (`STATE.md`)

**Última actualización:** 2026-12-05
**Proyecto:** PezCode (`https://pezcode.me`)
**Objetivo comercial:** Consolidar una plataforma de referencia en acuariofilia de agua dulce, aumentar tráfico orgánico sostenible y monetizar mediante Google AdSense con cero costos adicionales de infraestructura/IA.

---

## 1. Estado Git y Fase Actual

- **Fase completada actual (local):** Fase 22.1 — Integración operativa y colaboración autónoma Antigravity + Codex CLI (modalidades A/B/C, pruebas reales no interactivas y paralelas en worktree aislado, endurecimiento de TTL/bootstrap en hooks y actualización de memoria).
- **Fases previas pendientes de integración a `main`:** Fase 21 / 21.1 (`6051636`, crecimiento SEO técnico y diagnóstico GSC) y Fase 22 (`7cc002f`, optimización de hooks, memoria, archivo documental, Skills y CI).
- **Rama activa local:** `chore/phase22-agent-workflow-optimization`.
- **Estado de `main` local:** `d9f2700` (`Merge pull request #3 from MichaelQR24/perf/cloudinary-optimization`).

---

## 2. Capacidades Activas del Producto y Ecosistema (Verificadas)

- **Producto intacto:** Next.js `16.4.3` (`output: 'export'`), React `19.2.1`, TypeScript `5.9.3`, Tailwind CSS `4`, Cloudflare Pages; 66 fichas del Atlas, 66 relatos «Detrás del Cristal», 6 fichas Editorial V2 (`betta`, `barbo-tigre`, `ancistrus`, `neon-tetra`, `guppy`, `cory`), 20 guías `/aprende`, 103 URLs en `sitemap.xml`, 108 páginas SSG.
- **Datos, imágenes y monetización:** Supabase solo lectura (`SELECT`) con fallback (`scripts/fish-data-backup.json`), Cloudinary con 5 presets, AdSense Auto Ads en `<head>` + `public/ads.txt`, GA4 (`G-F3C6E8XRP0`) y Consent Mode v2 + TCF/CMP.
- **Ecosistema autónomo Antigravity + Codex:**
  - `AGENTS.md` compartido, memoria compacta (`docs/STATE.md`, `docs/DECISIONS.md`), 7 Skills en `.agents/skills/` y 3 modalidades automáticas (**A** individual, **B** delegación especializada, **C** paralelo coordinado en Git worktrees temporales) en `.agents/ORCHESTRATION.md`.
  - `codex-cli 0.174.0` validado operativamente en Windows vía `codex.cmd -a never` con autenticación oficial `Logged in using ChatGPT` (sin `OPENAI_API_KEY` ni `CODEX_API_KEY`).

---

## 3. Validaciones Realmente Ejecutadas

- **Fase 22.1 (2026-12-05 — ejecutadas en esta rama):**
  - **Prueba A (delegación real solo lectura):** `codex.cmd -a never exec -s read-only --ephemeral` (`EXIT_CODE: 0`, 20 s, `0` modificaciones); recuperó `AGENTS.md` + `docs/STATE.md` y detectó el caso borde de TTL en `scripts/quality-gate-validator.js:161`.
  - **Prueba B (escritura aislada + solapamiento paralelo real en worktree):** `codex.cmd -a never exec -s workspace-write` en worktree temporal (`EXIT_CODE: 0`, `CODEX_PROBE_OK 6/6`, solapamiento UTC real con ediciones de Antigravity en el repo principal, recuperación local validada y limpieza completa del worktree).
  - **Endurecimiento focalizado de hooks:** suite `node scripts/test-stop-hook.js` ampliada a 11 bloques (**46/46 aserciones** incluyendo TTL de sesión larga >2 h, primera mutación por terminal/Codex de 30 s sin baseline y primera eliminación sin baseline).
  - **Preservación:** `0` archivos tocados en `app/`, `components/`, `lib/`, `public/`, `package.json`, `package-lock.json` ni `next.config.ts`.
- **Fase 22 (2026-12-05, commit `7cc002f`):** `node scripts/quality-gate.js` aprobado (TS 0 errores, ESLint 0 errores, Vitest 145/145, Build SSG 108/108 páginas).
- **Fase 21 (histórica — 2026-11-08/09, `6051636`):** Playwright E2E 204/204 en 6 viewports (sin cambios UI desde entonces).

---

## 4. Estado de Plataformas Externas (Verificado vs Pendiente)

| Plataforma | Estado en repositorio (verificado) | Estado en vivo (pendiente de verificar externamente) |
| :--- | :--- | :--- |
| **Google AdSense** | Script nativo en `<head>`, `public/ads.txt`, Consent Mode v2 + CMP listos | Aprobación, anuncios activos y CMP Funding Choices en consola AdSense |
| **Google Search Console** | 103 URLs en `sitemap.xml`, canónicos y JSON-LD listos en rama Fase 21 | Indexación real tras despliegue (dato histórico 2026-11-08: 19 indexadas, 29 sin indexar de abril–junio 2026) |
| **Supabase** | Consumo 100 % `SELECT` + fallback offline operativo | Disponibilidad/pausa Free tier y confirmación RLS en dashboard |
| **Cloudinary** | 5 presets implementados en `main` (PR #3) | Consumo real de créditos en `duzblxx5e` (dato histórico 2026-11-08: 32.29/25 antes del fix) |

---

## 5. Pendientes Comerciales y Técnicos (Fuera de Alcance de Fase 22.1)

1. Integración mediante PR hacia `main` de Fases 21, 22 y 22.1 previa autorización del usuario y despliegue en Cloudflare Pages.
2. Evaluación focalizada del aviso de seguridad de Next.js `16.4.3` antes del próximo despliegue (identificar el CVE/advisory concreto aplicable en lugar de asumir la URL genérica de advisories).
3. Verificación en vivo de Search Console, estado de aprobación de AdSense, disponibilidad de Supabase (y evaluación de keep-alive compatible con su plan) y consumo de Cloudinary.
4. Crecimiento editorial y SEO (migración progresiva de más especies a Editorial V2 y nuevo contenido).
5. Desfase de entorno Node local (`v26.13.0`) respecto a Node `22` en `.nvmrc`/CI.

---

## 6. Bloqueos y Limitaciones Conocidas

- **PowerShell local (`ExecutionPolicy`):** bloquea shims `.ps1`; usar `codex.cmd`, `cmd /c npm ...` o `node scripts/...`.
- **Hooks exclusivos de Antigravity:** Codex no ejecuta `.agents/hooks.json`; Antigravity valida siempre los cambios tras integrar resultados de Codex.
- **CI `concurrency` (`push` + `pull_request`):** ambos eventos comparten clave `ci-<rama>` en PRs del mismo repo y cancelan duplicados, con el matiz de que si `push` entra tras `pull_request` puede cancelar el check del PR.
- **Sin acceso en vivo** desde agentes a paneles privados externos.

---

## 7. Siguiente Acción Recomendada

Evaluar el CVE concreto del aviso de seguridad de Next.js `16.4.3` y preparar el PR autorizado hacia `main` integrando Fases 21, 22 y 22.1 para desplegar en Cloudflare Pages y reactivar la indexación en Google Search Console.
