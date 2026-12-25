# PezCode Original — Etapa 01 (Inicio): Inventario de Rutas Retiradas y Estrategia SEO

> **Histórico (2026-12-25):** las rutas de este inventario se recuperaron con sus direcciones originales. Estado vigente en `docs/STATE.md` §23 y ADR-32.

**Fecha:** 2026-12-06  
**Rama:** `feat/pezcode-inicio` (basada en `restore/pezcode-original` @ `28d6a0f`)  
**Estado:** Etapa de desarrollo local (sin cambios en producción ni en Google Search Console).

---

## 1. Mecanismo Reversible de Retirada

Para excluir las secciones no pertenecientes a Inicio de la exportación pública (`out/`) y de `sitemap.xml` **sin eliminar ningún archivo, dato, componente, fotografía ni prueba**, se renombraron exclusivamente los puntos de entrada de ruta Next.js App Router mediante `git mv`:

`app/<seccion>/page.tsx` → `app/<seccion>/_staged.page.tsx`

- Next.js App Router ignora los archivos que no se llaman `page.tsx`, por lo que las rutas no se compilan ni se exportan en `out/`.
- TypeScript (`tsc --noEmit`) y las suites unitarias preservadas (`fishService`, `behind-the-glass`, `atlasEditorial`, `hydration`, `calculatorUtils`, `imageUtils`) continúan compilando y verificando todo el código preservado.
- **Recuperación en 1 paso:** basta con restaurar el nombre `page.tsx` (o mover `app/atlas` a `app/peces` cuando se autorice la etapa correspondiente).

---

## 2. Rutas Activas en Etapa 01 (8 URLs canónicas en `sitemap.xml`)

| Ruta activa | Tipo | Propósito |
| :--- | :--- | :--- |
| `/` | Principal | Portada original con calculadora interactiva de litraje integrada (`#calculadora-litraje`) |
| `/sobre-nosotros` | Institucional | Presentación editorial y equipo |
| `/contacto` | Institucional | Canal de contacto (sin formularios de escritura a Supabase) |
| `/seguridad` | Institucional | Compromiso de seguridad y calidad |
| `/privacidad` | Legal | Política de privacidad |
| `/terminos` | Legal | Términos de servicio |
| `/cookies` | Legal | Política de cookies + Consent Mode v2 / CMP |
| `/avisos` | Legal | Avisos legales |

*(Adicionalmente se exportan `robots.txt`, `sitemap.xml` y `404.html` / `_not-found.html` con `noindex`.)*

---

## 3. Inventario de Rutas Funcionales Retiradas Temporalmente (95 URLs preservadas)

| Sección retirada | URLs retiradas | Archivo preservado | Destino previsto en futuras etapas |
| :--- | :---: | :--- | :--- |
| **Atlas (índice)** | 1 (`/atlas`) | `app/atlas/_staged.page.tsx` | **Etapa Peces:** renombrado definitivo a **Peces** (`/peces`) |
| **Fichas de especies** | 66 (`/atlas/[fishId]`) | `app/atlas/[fishId]/_staged.page.tsx` + `scripts/fish-data-backup.json` + `app/atlas/stories/` + `app/atlas/[fishId]/v2/` | **Etapa Peces:** migración controlada hacia `/peces/[fishId]` (con 12 fotos reales verificadas + licencias preservadas en `feat/pezcode-v2-aqua-lab`) |
| **Aprende (índice)** | 1 (`/aprende`) | `app/aprende/_staged.page.tsx` | Reincorporación progresiva tras revisión editorial |
| **Guías prácticas** | 20 (`/aprende/[articleId]`) | `app/aprende/[articleId]/_staged.page.tsx` + `app/aprende/articlesData.ts` | Reincorporación progresiva |
| **Calculadoras** | 1 (`/calculadoras`) | `app/calculadoras/_staged.page.tsx` | Reincorporación en etapa de calculadoras adicionales |
| **Compatibilidad** | 1 (`/compatibilidad`) | `app/compatibilidad/_staged.page.tsx` + `components/CompatibilityTool.tsx` | Reincorporación tras Etapa Peces |
| **Buscador** | 1 (`/buscador`) | `app/buscador/_staged.page.tsx` | Reincorporación tras ampliar catálogo publicado |
| **Diagnóstico** | 1 (`/diagnostico`) | `app/diagnostico/_staged.page.tsx` | Reincorporación tras revisión editorial veterinaria |
| **FAQ** | 1 (`/faq`) | `app/faq/_staged.page.tsx` | Reincorporación progresiva |
| **Glosario** | 1 (`/glosario`) | `app/glosario/_staged.page.tsx` | Reincorporación progresiva |
| **Trucos y Ahorro** | 1 (`/trucos-y-ahorro`) | `app/trucos-y-ahorro/_staged.page.tsx` | Reincorporación progresiva |

---

## 4. Evaluación SEO y Comportamiento HTTP Antes de Publicar

1. **Sin impacto actual en producción:** esta etapa se mantiene estrictamente en local (`feat/pezcode-inicio`). La web en producción (`main`) no se modifica y **no se solicitan eliminaciones en Google Search Console**.
2. **Comportamiento HTTP previsto si se publicara una versión parcial:**
   - Las URLs retiradas devolverían **`404 Not Found`** (servido con `404.html` + `noindex`), **NO** redirecciones masivas `301/302` hacia `/` (Google trata las redirecciones masivas a la portada como *soft 404* y degradan la señal canónica de la home).
   - Recomendación SEO: completar al menos las secciones clave antes de sustituir producción, o aplicar redirecciones `301` uno-a-uno **solo** cuando exista destino equivalente (p. ej., `/atlas` → `/peces` y `/atlas/[fishId]` → `/peces/[fishId]` en la futura Etapa Peces mediante `public/_redirects`).
3. **Estrategia de migración `/atlas` → `/peces` (Etapa futura):**
   - Cuando se habilite **Peces** (`/peces`), configurar redirección `301` exacta `/atlas` → `/peces` y `/atlas/:slug` → `/peces/:slug` en `public/_redirects` para transferir autoridad histórica y enlaces indexados sin pérdida de posicionamiento.
   - Conservar las 66 fichas de `scripts/fish-data-backup.json` y reutilizar las 12 fotografías reales verificadas + 36 WebP + manifiesto de licencias preservados en la rama `feat/pezcode-v2-aqua-lab` (`1d89054` / `4e9b2f7`).
