# PezCode — Reglas Permanentes y Contrato Compartido para Agentes

**Proyecto:** PezCode (`https://pezcode.me`) — Plataforma educativa y científica de acuariofilia de agua dulce orientada a tráfico orgánico y monetización con Google AdSense.
**Ámbito:** Contrato único compartido por **ChatGPT Web y Gemini Web** (desarrollo principal y revisión según permisos efectivos), **Antigravity y Codex CLI** (especialistas bajo demanda). No crear archivos de reglas duplicados (`GEMINI.md`, `CLAUDE.md`, `CODEX.md`, `.ai/`).

---

## 1. Inicio y Cierre Obligatorio de Sesión

### Al iniciar una sesión nueva
1. Leer únicamente este archivo (`AGENTS.md`) y `docs/STATE.md`.
2. Consultar `docs/DECISIONS.md` y `docs/PEZCODE_ARQUITECTURA.md` **solo** si la tarea afecta arquitectura, integraciones o decisiones previas.
3. Cargar Agent Skills en `.agents/skills/` **bajo demanda**, únicamente cuando el alcance lo requiera.
4. **Prohibido leer `docs/archive/` o informes históricos** salvo petición expresa del usuario.

### Al finalizar cualquier tarea significativa (obligatorio)
1. Actualizar `docs/STATE.md` con estado real, rama/HEAD verificados, validaciones ejecutadas, pendientes y bloqueos (nunca inventar hashes futuros ni presentar estados externos históricos como actuales).
2. Registrar toda decisión técnica nueva o cambio de restricción en `docs/DECISIONS.md`.
3. Entregar un resumen breve y verificable sin generar informes extensos redundantes (prohibido crear reportes de 50–150 KB en la raíz).
4. Esta actualización de memoria es obligatoria por regla permanente, independientemente de si se invoca la Skill `session-handoff`.

---

## 2. Stack Real y Funcionalidades que Deben Preservarse

- **Stack verificado:** Next.js `16.4.6` (App Router, `output: 'export'`, `--webpack`), React `19.2.1`, TypeScript `5.9.3` (`strict: true`), Tailwind CSS `4`, Cloudflare Pages, Supabase JS `^2.90.1`, Vitest `^4.0.16`, Playwright `^1.64.1`. Node de referencia/CI: **22** (`.nvmrc` / `.node-version`).
- **Catálogo histórico preservado (no equivale a rutas activas):** 66 especies del Atlas (`/atlas/[fishId]`), 66 relatos «Detrás del Cristal» (`app/atlas/stories/`), 6 fichas Editorial V2 (`betta`, `barbo-tigre`, `ancistrus`, `neon-tetra`, `guppy`, `cory`), 20 guías educativas (`/aprende`), 103 URLs canónicas en `sitemap.xml` y 108 páginas SSG. Preservar el código histórico y respetar la retirada reversible y redirecciones selectivas registradas en `docs/STATE.md`; no restaurar rutas sin autorización.
- **Supabase solo lectura + fallback:** exclusivamente `SELECT` con `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY`, respaldado por `scripts/fish-data-backup.json` en `lib/fishService.ts`. Prohibido usar `SUPABASE_SERVICE_ROLE_KEY` en frontend o reintroducir comentarios anónimos.
- **Imágenes estáticas locales y compatibilidad Cloudinary:** `images: { unoptimized: true }` con resolución centralizada en `lib/imageUtils.ts` + manifiesto `lib/localImageManifest.ts` (prioriza WebP locales en `public/images/species/` en 3 niveles: `hero` 800 px, `card` 440 px, `mini` 160 px servidos por Cloudflare Pages; mantiene normalización Cloudinary por presets como respaldo mientras existan especies pendientes). Optimizar nuevos originales con `node scripts/optimize-species-images.js`. Prohibido usar URLs crudas sin pasar por `lib/imageUtils.ts`. Por decisión del propietario (ADR-33), las especies pueden usar imágenes creadas con IA (Gemini) si se importan con `--ai`, se rotulan siempre como tales y nunca se presentan como fotografías.
- **Monetización y Privacidad:** Google AdSense Auto Ads vía `<script async>` nativo y `<meta name="google-adsense-account">` en `<head>` de `app/layout.tsx` + `public/ads.txt`. Prohibido incrustar `<ins className="adsbygoogle">` en JSX (rompe hidratación React 19). Preservar Google Consent Mode v2 (denegado por defecto) y coexistencia TCF/CMP (`components/CookieBanner.tsx`, `lib/consentValidator.ts`).
- **Responsividad y SEO:** cero scroll horizontal en 6 viewports (`320px`, `375px`, `390px`, `768px`, `1024px`, `1440px`), badges dentro del marco hero sin márgenes negativos, `X-Robots-Tag: noindex, nofollow` en previews Cloudflare (`scripts/prepare-headers.js`) y JSON-LD intacto.

---

## 3. Reglas Inviolables

1. **Cero supresores hack:** prohibido usar `any`, `@ts-ignore`, `@ts-nocheck` o `suppressHydrationWarning`.
2. **Rigor biológico:** no inventar taxonomía, parámetros de agua ni tratamientos veterinarios no verificados.
3. **Hidratación determinista:** el HTML pre-renderizado debe coincidir exactamente con React 19 en cliente.
4. **Aislamiento Git:** trabajar siempre en ramas dedicadas (`feat/*`, `fix/*`, `chore/*`, `seo/*`, `perf/*`). Prohibido editar, hacer merge o push directo en `main`.
5. **Transparencia:** jamás reportar tareas fallidas como aprobadas, falsificar reportes QA ni reutilizar resultados expirados como vigentes.
6. **Compatibilidad multiplataforma:** todo script debe ejecutarse en Windows (PowerShell/CMD) y Linux (GitHub Actions).
7. **Presupuesto adicional S/ 0:** no contratar APIs, no usar claves API facturables, no instalar servidores MCP adicionales, no usar Ollama ni crear un AI Development Center.

---

## 4. Política Permanente de Autonomía

- **Autorizado autónomamente (Antigravity y Codex dentro de su alcance, sin pedir confirmaciones técnicas rutinarias):** interpretar requisitos, planificar, seleccionar Skills, analizar archivos pertinentes, elegir estrategia de implementación, delegar subtareas, crear ramas locales y worktrees temporales, editar archivos dentro del alcance, ejecutar comandos locales seguros y pruebas pertinentes, corregir errores (máx. 3 ciclos), integrar cambios locales, actualizar `docs/STATE.md`/`docs/DECISIONS.md` (solo Antigravity en tareas paralelas) y crear commits locales selectivos tras superar validaciones.
- **Ante ambigüedades menores:** elegir una solución razonable, reversible y coherente con `AGENTS.md` y registrarla en el resumen final.
- **Requiere autorización explícita del usuario:** `git push`, `git merge` hacia `main`, despliegues, cambios en producción, operaciones destructivas, cambios globales del equipo (`~/.codex`, Node global, `ExecutionPolicy`), migraciones remotas en Supabase/RLS, cambios sensibles de seguridad, instalación de dependencias/MCP y cualquier gasto.

---

## 5. Política de Validación Proporcional (Quality Gate y Hooks)

Los hooks `.agents/hooks.json` (`hook-post-tool.js` y `hook-stop.js`) evalúan cambios reales mediante snapshots Git/SHA-256 y aplican el criterio **más estricto** en cambios mixtos:

| Alcance detectado | Validación exigida | Comando |
| :--- | :--- | :--- |
| Solo lectura (`NONE`) | Ninguna | — |
| Documentación y memoria (`DOCS`) | Integridad documental, ausencia de conflictos y secretos | Automática en hook |
| Skills, reglas y CI (`SKILLS_CONFIG`) | JSON válido, frontmatter YAML de Skills, estructura CI | Automática en hook |
| Hooks y scripts QA (`HOOKS`) | Suite reproducible de hooks + firma SHA-256 | `node scripts/test-stop-hook.js` |
| Código funcional (`CODE`) | TS estricto + ESLint + Vitest + Build SSG | `npm run quality` |
| UI / páginas / CSS / E2E (`UI`) | Quality Gate completo + Playwright 6 viewports | `npm run quality:full` |
| Pre-release / integración | Auditoría completa y frescura criptográfica | `npm run audit:release` |

- **Límite de autocorrección:** máximo **3 ciclos** automáticos por sesión; si persiste el fallo, detener y reportar estado **`BLOQUEADO`** (nunca `APROBADO`).

---

## 6. Desarrollo web prioritario y colaboración local de respaldo

- Flujo preferido: leer la rama `feat/pezcode-peces` y su memoria en GitHub, implementar cambios pequeños dentro del alcance autorizado, validar con CI y consultar resultados reales; entregar preview de Cloudflare si existe. No asumir acceso a terminal, `node_modules`, capturas ni permisos de escritura desde un chat web. Usar documentación versionada o documentación oficial pertinente y CI cuando no exista entorno local.
- El propietario conserva la aprobación explícita para escrituras remotas (puede autorizar una misión delimitada), merge a `main`, producción, gastos y cambios de seguridad. No ejecutar agentes locales de rutina. Gemini puede proponer parches si su conector es de solo lectura. No usar cuentas empresariales para proyectos personales sin permiso de la organización.
- Las modalidades locales siguientes son respaldo, no flujo principal. Sus reglas y límites continúan aplicando cuando se utilicen.


- **Antigravity** es el coordinador cuando se elige la modalidad local (integración, validación final y consolidación exclusiva de memoria). **Codex CLI** (`codex-cli 0.174.0`, shim `codex.cmd` en Windows, autenticación verificada `Logged in using ChatGPT`) actúa como especialista, colaborador paralelo y revisor independiente bajo demanda.
- **Selección automática de modalidad (sin preguntar al usuario):**
  - **Modalidad A (Individual):** tareas sencillas, rutinarias o indivisibles → ejecuta solo Antigravity (sin invocar Codex).
  - **Modalidad B (Delegación especializada):** arquitectura compleja, algoritmos, TypeScript avanzado, errores difíciles, rendimiento, regresiones, pruebas especializadas o revisión independiente → Antigravity delega en no interactivo (`codex.cmd -a never exec -s read-only --ephemeral` o `codex review`) desde la planificación o cuando aporte valor, sin esperar a fallar.
  - **Modalidad C (Paralelo coordinado):** subtareas independientes con beneficio real → Antigravity asigna archivos exclusivos y usa un **Git worktree temporal** para Codex (`-s workspace-write`), continúa su subtarea en paralelo, integra localmente, valida y consolida `docs/STATE.md`/`docs/DECISIONS.md`.
- **Límites operativos:** máx. **2 invocaciones reales a Codex por tarea**, sin recursión hacia Antigravity, sin `danger-full-access` ni bypass de sandbox, sin editar los mismos archivos simultáneamente y **nunca** usando API keys facturables. Detalle operativo completo en `.agents/ORCHESTRATION.md`.

---

## 7. Eficiencia de Contexto y Tokens

- Usar búsquedas selectivas y leer solo fragmentos pertinentes; nunca escanear todo el repositorio ni leer JSONs voluminosos (`scripts/*-raw.json`, `fish-data-backup.json`) sin necesidad directa.
- No repetir comandos que ya aportaron evidencia suficiente ni ejecutar auditorías generales por rutina.
- Resumir salidas extensas de terminal y no reenviar historiales completos a subagentes ni a Codex.
- Detener la ejecución ante bloqueos reales sin bucles especulativos.

---

## 8. Mapa de Referencia

- **Estado operativo vivo:** `docs/STATE.md`
- **Decisiones técnicas (ADR):** `docs/DECISIONS.md`
- **Arquitectura del sistema:** `docs/PEZCODE_ARQUITECTURA.md`
- **Orquestación y protocolo Codex:** `.agents/ORCHESTRATION.md`
- **Agent Skills (`.agents/skills/`):** `quality-gate`, `frontend-qa`, `scientific-editorial-audit`, `seo-review`, `security-review`, `release-review`, `session-handoff`
- **Histórico archivado (solo consulta bajo demanda):** `docs/archive/INDEX.md`

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
