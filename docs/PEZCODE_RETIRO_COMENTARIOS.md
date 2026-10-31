# PEZCODE — INFORME TÉCNICO: RETIRO DE COMENTARIOS ANÓNIMOS Y REFUERZO DE SEGURIDAD

**Fecha de Ejecución:** 31 de octubre de 2026  
**Proyecto:** PezCode (`https://pezcode.me/`)  
**Stack Verificado:** Next.js `16.4.3` (App Router, `output: 'export'`), React `19.2.3`, TypeScript `5.x`, Supabase JS `2.97.0`, Vitest `4.1.12`  
**Alcance:** Retiro total de la funcionalidad pública de comentarios y experiencias anónimas de usuarios en la interfaz web, preservando intactos el catálogo de especies, calculadoras, artículos, buscador, SEO y los datos históricos en Supabase.

---

## 1. Funcionalidad Retirada

Por decisión de producto y seguridad (mitigación definitiva de superficie de ataque anónima asociada al hallazgo **SEC-02**), PezCode opera exclusivamente como plataforma informativa de especies de peces y herramientas educativas, sin formularios públicos de comentarios ni envío anónimo de experiencias.

Se retiró por completo:
1. **Sección pública de Experiencias de la Comunidad** al final de cada ficha del Atlas (`/atlas/[fishId]`).
2. **Formulario interactivo tipo wizard (`ExperienceForm`)** que solicitaba apodo (`user_nickname`), valoración de dificultad, litros del acuario, compañeros de tanque, comentario libre (`experience_text`) y campo honeypot (`website_url`).
3. **Visor público de comentarios aprobados (`getApprovedExperiences`)** que realizaba consultas `SELECT * FROM experiences` directamente desde el navegador del visitante hacia Supabase.
4. **Servicio de inserción anónima (`submitExperience`)** que ejecutaba `INSERT INTO experiences` usando la clave pública `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
5. **Componente prototipo de demostración (`ExperienceFormDemo`)** que contenía reseñas simuladas (`ALL_MOCK_REVIEWS`) sin uso en producción.

---

## 2. Archivos Examinados

Durante la inspección exhaustiva del repositorio (`app/`, `components/`, `lib/`, `scripts/`) se auditaron:
- `app/atlas/[fishId]/page.tsx` — Ficha individual de cada especie del Atlas (único consumidor de `ExperienceForm`).
- `components/ExperienceForm.tsx` — Formulario público y listado de experiencias por especie.
- `components/ExperienceFormDemo.tsx` — Prototipo no referenciado de formulario con datos mock.
- `lib/experienceService.ts` — Servicio cliente de lectura/escritura contra la tabla `public.experiences` de Supabase.
- `components/FishSuitabilityChecklist.tsx` — Verificado para confirmar que su clave de estado `experience` corresponde al autodiagnóstico educativo del acuarista y no tiene relación con comentarios.
- `lib/supabase.ts` y `lib/fishService.ts` — Verificados como servicios esenciales del catálogo `fish`.
- Páginas legales e informativas:
  - `app/privacidad/page.tsx`
  - `app/terminos/page.tsx`
  - `app/cookies/page.tsx`
  - `app/avisos/page.tsx`
  - `app/seguridad/page.tsx`
  - `app/contacto/page.tsx`
  - `app/sobre-nosotros/page.tsx`

---

## 3. Archivos Modificados

| Archivo | Cambios Realizados |
| :--- | :--- |
| `app/atlas/[fishId]/page.tsx` | 1. Eliminada la importación `import ExperienceForm from '@/components/ExperienceForm';`.<br>2. Eliminado el bloque JSX `{/* Sección de experiencias de la comunidad */}` que renderizaba `<ExperienceForm fishTitle={fish.title} fishId={fish.id} />`. |
| `app/privacidad/page.tsx` | Actualizado el apartado **Cookies y Web Beacons** para dejar constancia explícita de que PezCode es una plataforma exclusivamente informativa y educativa que no utiliza formularios de registro ni de comentarios públicos, ni solicita nombres, apodos o correos electrónicos directamente en sus páginas. |
| `app/terminos/page.tsx` | Ajustada la cláusula de uso aceptable (`No usar el sitio ni sus herramientas con fines ilegales o inapropiados`) para reflejar la naturaleza informativa y de herramientas de cálculo del portal, sin publicación de contenido por terceros. |

---

## 4. Archivos Eliminados

Se eliminaron únicamente los archivos exclusivos del subsistema de comentarios anónimos que quedaron con **cero consumidores** en todo el proyecto:

1. `components/ExperienceForm.tsx` (330 líneas)
2. `components/ExperienceFormDemo.tsx` (312 líneas)
3. `lib/experienceService.ts` (63 líneas)

---

## 5. Componentes y Módulos Conservados

Se conservaron íntegramente todos los módulos compartidos y funcionalidades principales de PezCode:
- **Catálogo y Base de Datos de Peces:** `lib/supabase.ts`, `lib/fishService.ts`, `app/atlas/fishData.ts`, `app/atlas/fishUniqueContent.ts`, `app/atlas/page.tsx`, `app/atlas/AtlasGrid.tsx`, `app/atlas/[fishId]/page.tsx`.
- **Herramientas Interactivas en Fichas de Peces:** `components/FishSuitabilityChecklist.tsx` (lista de autoevaluación para compra responsable), `components/CompatibilityTool.tsx`, `components/DynamicFishHero.tsx`, `components/BettaHero.tsx`, `components/GoldfishVarietyGallery.tsx`, `components/GuppyVarietyGallery.tsx`, `components/ScientificCitation.tsx`, `components/MoreArticles.tsx`, `components/FAQSection.tsx`.
- **Calculadoras, Diagnóstico, Glosario, Buscador y Guías:** `app/calculadoras/`, `app/compatibilidad/`, `app/diagnostico/`, `app/glosario/`, `app/buscador/`, `app/aprende/`, `app/trucos-y-ahorro/`, `app/faq/`.
- **SEO y Analítica:** `app/sitemap.ts`, `app/robots.ts`, `components/Breadcrumbs.tsx`, `components/GoogleAdSense.tsx`, `components/GoogleAd.tsx`, `components/GoogleAnalytics.tsx`.
- **Datos en Supabase:** No se ejecutó ninguna operación SQL ni se alteró ni eliminó la tabla `public.experiences` ni sus registros históricos en Supabase.

---

## 6. Comandos Ejecutados

1. **Búsqueda de referencias residuales en código fuente (`app`, `components`, `lib`, `scripts`):**
   ```powershell
   Get-ChildItem -Path app,components,lib,scripts -Recurse -File | Select-String -Pattern "ExperienceForm|ExperienceFormDemo|experienceService|getApprovedExperiences|submitExperience"
   ```
2. **Pruebas unitarias automatizadas (Vitest):**
   ```powershell
   npm.cmd run test -- --run
   ```
3. **Análisis estático de código (ESLint):**
   ```powershell
   npm.cmd run lint
   ```
4. **Verificación de tipos estáticos (TypeScript):**
   ```powershell
   npx.cmd --no-install tsc --noEmit
   ```
5. **Compilación y exportación estática de producción (Next.js 16.4.3):**
   ```powershell
   npm.cmd run build
   ```

---

## 7. Pruebas Aprobadas o Fallidas

| Verificación | Comando | Estado | Detalle del Resultado |
| :--- | :--- | :--- | :--- |
| **Referencias Residuales** | `Select-String` | **APROBADO** | `0` coincidencias en `app/`, `components/`, `lib/` y `scripts/`. |
| **Unit Tests (Vitest)** | `npm run test -- --run` | **APROBADO** | `1 passed (1)`, `10 passed (10)` en `lib/calculatorUtils.test.ts` (duración: `1.41s`). |
| **Linter (ESLint)** | `npm run lint` | **APROBADO** | `0 errors`, `16 warnings` preexistentes (se redujeron 4 advertencias que provenían de `ExperienceForm.tsx` y `ExperienceFormDemo.tsx`). |
| **Typecheck (TypeScript)** | `npx --no-install tsc --noEmit` | **APROBADO** | `0` errores de compilación o tipos (`exit code 0`). |
| **Build Estático (Next.js)** | `npm run build` | **APROBADO** | Compilación exitosa en `2.7s`, TypeScript en `3.3s` y `108/108` páginas estáticas generadas en `1896ms` (`exit code 0`). |

---

## 8. Posibles Regresiones

- **Ninguna regresión detectada.**
- Las 66 fichas de especies (`/atlas/[fishId]`) conservan su ficha técnica, galería de variedades, bloque de ingeniería acuícola, lista de verificación de idoneidad (`FishSuitabilityChecklist`), preguntas frecuentes con Schema JSON-LD y artículos relacionados (`MoreArticles`).
- No existían rutas dedicadas a comentarios en `app/` ni enlaces en `Navbar`, `Footer` o `sitemap.ts` hacia la sección retirada, por lo que no se generaron enlaces ni rutas rotas.

---

## 9. Referencias Todavía Pendientes

- **En código fuente (`app/`, `components/`, `lib/`, `scripts/`):** **Ninguna (`0` referencias).**
- **En documentación histórica de auditoría (`docs/`):** Los informes previos en `docs/` (`PEZCODE_AUDITORIA_TECNICA_COMPLETA.md`, `PEZCODE_SECURITY_AUDIT.md`, `PEZCODE_RLS_VERIFICACION_Y_PLAN.md`, etc.) conservan el registro histórico de los hallazgos auditados antes de esta intervención.

---

## 10. Estado Final del Repositorio

Salida de `git status --short` al concluir la intervención (sin commits ni pushes automáticos, conforme a las instrucciones):

```text
 M app/atlas/[fishId]/page.tsx
 M app/privacidad/page.tsx
 M app/terminos/page.tsx
 D components/ExperienceForm.tsx
 D components/ExperienceFormDemo.tsx
 D lib/experienceService.ts
?? docs/PEZCODE_RETIRO_COMENTARIOS.md
?? docs/PEZCODE_RLS_VERIFICACION_Y_PLAN.md
```

---

## 11. Cambios que Necesitarán Despliegue

Dado que PezCode utiliza exportación estática (`output: 'export'`), para que el retiro de comentarios surta efecto en `https://pezcode.me/` será necesario:
1. Revisar los cambios locales con `git status` y `git diff`.
2. Crear el commit correspondiente y hacer `git push` a la rama de despliegue (`main`) para que el proveedor de hosting (Vercel / Cloudflare Pages / GitHub Pages) publique la nueva compilación estática generada por `next build`.

---

## 12. Verificaciones y Endurecimiento Pendientes sobre Supabase

Aunque el frontend público ya no contiene código que consulte o inserte en `public.experiences`, la clave `NEXT_PUBLIC_SUPABASE_ANON_KEY` sigue siendo pública en el bundle estático para cualquier uso futuro del cliente Supabase en el navegador. Por lo tanto, para cerrar herméticamente el vector en el backend sin borrar datos históricos:

1. **Conservar la tabla `public.experiences` y sus filas históricas** (no ejecutar `DROP TABLE` ni `DELETE`).
2. **En el SQL Editor de Supabase**, habilitar RLS y revocar todos los permisos de los roles públicos `anon` y `authenticated` sobre `public.experiences`, de modo que la tabla quede accesible **únicamente** desde el panel de administración de Supabase (`postgres` / `service_role`):

```sql
-- Bloqueo completo de acceso público a public.experiences conservando los datos históricos
ALTER TABLE public.experiences ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE public.experiences FROM anon, authenticated;
```

Con este ajuste en Supabase y el retiro del código en el repositorio, la superficie de ataque por comentarios anónimos queda eliminada tanto en la interfaz de usuario como en la API REST (PostgREST) de Supabase.

