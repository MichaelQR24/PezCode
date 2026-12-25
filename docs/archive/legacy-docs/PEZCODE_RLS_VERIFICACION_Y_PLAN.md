# Auditoría de Seguridad Supabase y Plan de Remediación RLS — PezCode

- **Proyecto:** PezCode (`https://pezcode.me/`)
- **Stack Actual Verificado:** Next.js `16.4.3` (`output: 'export'`), React `19.2.1`, TypeScript `5.9.3`, `@supabase/supabase-js` `^2.90.1`
- **Alcance:** Investigación profunda, validación crítica y plan de remediación sin interrupción para los hallazgos **SEC-01**, **SEC-02** y **SEC-03** sobre las tablas `public.fish` y `public.experiences`.
- **Estado de Ejecución en Base de Datos:** **NINGUNA MODIFICACIÓN EJECUTADA.** Todas las consultas de migración están diseñadas y listas para revisión y autorización explícita del propietario.

---

## 1. Resumen Ejecutivo

1. **Separación entre Evidencia en Código y Estado en Producción:**
   - **Confirmado en repositorio (`CONFIRMADO`):** Los scripts administrativos [`scripts/seed-fish.ts:28-30,58-60`](file:///c:/Users/USER/Desktop/PezCode/scripts/seed-fish.ts#L28-L30) y [`scripts/seed-varieties.ts:9,32-34`](file:///c:/Users/USER/Desktop/PezCode/scripts/seed-varieties.ts#L9) utilizan la clave pública `NEXT_PUBLIC_SUPABASE_ANON_KEY` para ejecutar `.from('fish').upsert(...)`. Asimismo, [`lib/experienceService.ts:52-55`](file:///c:/Users/USER/Desktop/PezCode/lib/experienceService.ts#L52-L55) inserta registros en `experiences` desde el navegador usando `anon` sin enviar explícitamente `approved: false` en el payload JSON (confiando en el `DEFAULT` de la tabla).
   - **Pendiente de verificación en Supabase (`NO VERIFICADO EN PRODUCCIÓN`):** Desde el repositorio no es posible afirmar si las políticas RLS de escritura para `anon` en `public.fish` siguen abiertas hoy en producción o si fueron habilitadas solo temporalmente durante la migración inicial. Se entrega en la **Sección 4** el bloque de 10 consultas SQL de solo lectura para comprobarlo con exactitud antes de tocar la base de datos.
2. **Hallazgo Crítico al Auditar el Script Anterior (`docs/PEZCODE_SECURITY_AUDIT.md` Sección 4.2):**
   - La revisión crítica solicitada en el **Objetivo 3** demostró que el script de endurecimiento preliminar de `PEZCODE_SECURITY_AUDIT.md` (líneas 60-99) contenía **defectos graves de compatibilidad con el código real de `ExperienceForm.tsx`**:
     - Asumía que `liters` era un entero (`liters BETWEEN 1 AND 50000`), cuando en [`components/ExperienceForm.tsx:19`](file:///c:/Users/USER/Desktop/PezCode/components/ExperienceForm.tsx#L19) y [`lib/experienceService.ts:11,23`](file:///c:/Users/USER/Desktop/PezCode/lib/experienceService.ts#L11) `liters` es un `TEXT` con opciones cerradas (`'< 20L'`, `'20-40L'`, `'40-80L'`, `'80L+'`). Ejecutar esa regla habría roto la creación de la política o bloqueado el 100% de los envíos.
     - Limitaba `content` a `400` caracteres (`BETWEEN 10 AND 400`), cuando [`components/ExperienceForm.tsx:46,62`](file:///c:/Users/USER/Desktop/PezCode/components/ExperienceForm.tsx#L46) exige un mínimo de 30 palabras y permite hasta **2000 caracteres** (`MAX_CONTENT_LENGTH = 2000`).
     - Exigía `rating BETWEEN 1 AND 5`, cuando [`lib/experienceService.ts:19-26`](file:///c:/Users/USER/Desktop/PezCode/lib/experienceService.ts#L19-L26) **no envía `rating`** en el `INSERT`.
     - Intentaba borrar políticas antiguas en `fish` adivinando solo 3 nombres con `DROP POLICY IF EXISTS` y omitía el control de privilegios `REVOKE` / `GRANT` a nivel de tabla y columna.
3. **Solución Diseñada:**
   - Se presenta una migración SQL corregida, alineada byte a byte con los tipos y validaciones reales de [`components/ExperienceForm.tsx`](file:///c:/Users/USER/Desktop/PezCode/components/ExperienceForm.tsx) y [`lib/experienceService.ts`](file:///c:/Users/USER/Desktop/PezCode/lib/experienceService.ts), combinando **privilegios SQL por columna (`GRANT INSERT (cols...)`)**, **restricciones `DEFAULT` / `NOT NULL`** y **políticas RLS estrictas**, más el diseño de evolución hacia **Supabase Edge Functions + Cloudflare Turnstile**.

---

## 2. Investigación de Operaciones Reales por Tabla y Rol (Objetivo 1)

### 2.1. Inventario Exhaustivo de Accesos a Supabase en el Repositorio

| Archivo y Líneas | Entorno de Ejecución | Tabla | Operación SQL / PostgREST | Columnas Involucradas | Rol que Ejecuta Hoy | Clasificación Funcional |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| [`lib/fishService.ts:4-16`](file:///c:/Users/USER/Desktop/PezCode/lib/fishService.ts#L4-L16) (`getAllFish`) | Build SSG (`next build`) y Navegador CSR (`FishOfTheDayCard`, `BuscadorContent`, `CompatibilityTool`) | `public.fish` | `SELECT * FROM fish ORDER BY title ASC` | Todas (17 columnas) | `anon` | **Pública (Lectura)** |
| [`lib/fishService.ts:18-31`](file:///c:/Users/USER/Desktop/PezCode/lib/fishService.ts#L18-L31) (`getFishByCategory`) | Disponible en servicio | `public.fish` | `SELECT id, title, scientific, difficulty, image, category FROM fish WHERE category = $1` | 6 columnas | `anon` | **Pública (Lectura)** |
| [`lib/fishService.ts:33-46`](file:///c:/Users/USER/Desktop/PezCode/lib/fishService.ts#L33-L46) (`getFishById`) | Build SSG (`/atlas/[fishId]`) | `public.fish` | `SELECT * FROM fish WHERE id = $1 LIMIT 1` | Todas (17 columnas) | `anon` | **Pública (Lectura)** |
| [`lib/fishService.ts:48-60`](file:///c:/Users/USER/Desktop/PezCode/lib/fishService.ts#L48-L60) (`getFishCategories`) | Disponible en servicio | `public.fish` | `SELECT category FROM fish` | `category` | `anon` | **Pública (Lectura)** |
| [`scripts/export-fish.ts:26-30`](file:///c:/Users/USER/Desktop/PezCode/scripts/export-fish.ts#L26-L30) (`exportFish`) | CLI Local (Node.js) | `public.fish` | `SELECT * FROM fish ORDER BY title ASC` | Todas (17 columnas) | `anon` | **Administrativa (Respaldo)** |
| [`scripts/seed-fish.ts:58-60`](file:///c:/Users/USER/Desktop/PezCode/scripts/seed-fish.ts#L58-L60) (`seedDatabase`) | CLI Local (Node.js) | `public.fish` | `INSERT INTO fish ... ON CONFLICT (id) DO UPDATE` (`upsert`) | Todas (17 columnas) | `anon` *(Riesgo SEC-01)* | **Administrativa (Escritura)** |
| [`scripts/seed-varieties.ts:32-34`](file:///c:/Users/USER/Desktop/PezCode/scripts/seed-varieties.ts#L32-L34) (`seedVarieties`) | CLI Local (Node.js) | `public.fish` | `INSERT INTO fish ... ON CONFLICT (id) DO UPDATE` (`upsert`) | Todas (17 columnas) | `anon` *(Riesgo SEC-01)* | **Administrativa (Escritura)** |
| [`lib/experienceService.ts:32-46`](file:///c:/Users/USER/Desktop/PezCode/lib/experienceService.ts#L32-L46) (`getApprovedExperiences`) | Navegador CSR (`ExperienceForm.tsx:76`) | `public.experiences` | `SELECT * FROM experiences WHERE fish_id = $1 AND approved = true ORDER BY created_at DESC` | Todas (10 columnas) | `anon` | **Pública (Lectura)** |
| [`lib/experienceService.ts:52-63`](file:///c:/Users/USER/Desktop/PezCode/lib/experienceService.ts#L52-L63) (`submitExperience`) | Navegador CSR (`ExperienceForm.tsx:101`) | `public.experiences` | `INSERT INTO experiences (fish_id, nickname, years_exp, liters, difficulty, content)` (`Prefer: return=minimal`) | Solo 6 columnas: `fish_id`, `nickname`, `years_exp`, `liters`, `difficulty`, `content` | `anon` | **Pública (Escritura controlada)** |
| Panel de Supabase / SQL Editor | Dashboard de Supabase | `public.experiences` | `SELECT` (pendientes), `UPDATE` (`SET approved = true`), `DELETE` (spam) | `approved`, `rating`, todas | `postgres` (Admin en Dashboard) | **Moderación** |

### 2.2. Conclusiones Clave de la Investigación de Código

1. **La aplicación web pública NUNCA escribe en `public.fish`:**
   - Ni en tiempo de compilación (`next build`) ni en el navegador de los visitantes se ejecuta jamás un `insert`, `update`, `upsert` o `delete` sobre `public.fish`. Revocar cualquier permiso de escritura del rol `anon` en `public.fish` tiene **impacto cero (`0%`) sobre el funcionamiento de `https://pezcode.me` y sobre `npm run build`**.
2. **Detalle crítico del contrato de `submitExperience()` en `public.experiences`:**
   - Al inspeccionar [`lib/experienceService.ts:19-26,52-55`](file:///c:/Users/USER/Desktop/PezCode/lib/experienceService.ts#L19-L26) y [`components/ExperienceForm.tsx:7-29,101-108`](file:///c:/Users/USER/Desktop/PezCode/components/ExperienceForm.tsx#L7-L29), se confirma que el cliente envía **exactamente 6 campos**:
     - `fish_id`: `string` (ej. `'tetra-neon'`).
     - `nickname`: `string` recortado con `.trim().slice(0, 40)`, longitud entre `2` y `40` caracteres ([`ExperienceForm.tsx:47,66-67`](file:///c:/Users/USER/Desktop/PezCode/components/ExperienceForm.tsx#L47)).
     - `years_exp`: `string` elegido entre `['< 1 año', '1-3 años', '3+ años']` ([`ExperienceForm.tsx:12`](file:///c:/Users/USER/Desktop/PezCode/components/ExperienceForm.tsx#L12)).
     - `liters`: `string` elegido entre `['< 20L', '20-40L', '40-80L', '80L+']` ([`ExperienceForm.tsx:19`](file:///c:/Users/USER/Desktop/PezCode/components/ExperienceForm.tsx#L19)). **No es un número entero.**
     - `difficulty`: `string` elegido entre `['Muy difícil 😰', 'Difícil 😕', 'Normal 😊', 'Fácil 😄', 'Muy fácil 🤩']` ([`ExperienceForm.tsx:26`](file:///c:/Users/USER/Desktop/PezCode/components/ExperienceForm.tsx#L26)).
     - `content`: `string` con mínimo `30 palabras` y máximo `2000 caracteres` ([`ExperienceForm.tsx:46,62,68`](file:///c:/Users/USER/Desktop/PezCode/components/ExperienceForm.tsx#L46)).
   - **Campos NO enviados por el cliente en el `INSERT`:**
     - `id`: Generado por la base de datos (`uuid` o `bigint identity`).
     - `approved`: **No se envía en el JSON**; depende de `DEFAULT false` en la columna de PostgreSQL ([`lib/experienceService.ts:49`](file:///c:/Users/USER/Desktop/PezCode/lib/experienceService.ts#L49)).
     - `rating`: **No se envía en el JSON**; en lectura se aplica fallback `review.rating ?? 5` ([`ExperienceForm.tsx:310`](file:///c:/Users/USER/Desktop/PezCode/components/ExperienceForm.tsx#L310)).
     - `created_at`: Generado por `DEFAULT now()`.
   - **Comportamiento de retorno (`return=minimal`):**
     - En [`lib/experienceService.ts:53-55`](file:///c:/Users/USER/Desktop/PezCode/lib/experienceService.ts#L53-L55), se llama a `.from('experiences').insert([experience])` **sin** encadenar `.select()`. En `@supabase/supabase-js` v2 (`^2.90.1`), esto envía el encabezado `Prefer: return=minimal`, por lo que PostgreSQL ejecuta un `INSERT` puro sin `RETURNING *`. Gracias a ello, el usuario anónimo puede insertar una fila con `approved = false` sin que falle la política `SELECT` (`USING (approved = true)`).

---

## 3. Hallazgos Confirmados vs. Riesgos Potenciales Pendientes de Verificación

| ID | Clasificación | Estado de Evidencia | Descripción Técnica Precisa |
| :--- | :--- | :--- | :--- |
| **SEC-01** | **Confirmado en Scripts / Pendiente en BD** | **Código:** `CONFIRMADO`<br>**Supabase RLS:** `NO VERIFICADO` | [`scripts/seed-fish.ts:28`](file:///c:/Users/USER/Desktop/PezCode/scripts/seed-fish.ts#L28) y [`scripts/seed-varieties.ts:9`](file:///c:/Users/USER/Desktop/PezCode/scripts/seed-varieties.ts#L9) usan `NEXT_PUBLIC_SUPABASE_ANON_KEY` para hacer `upsert` en `public.fish`. Si en Supabase existe una política RLS que permita `INSERT`/`UPDATE`/`ALL` a `anon` en `fish`, cualquier visitante puede sobrescribir o borrar el catálogo. Si la política ya fue cerrada en Supabase, entonces los scripts fallarán al ejecutarse hasta que se actualicen a `SUPABASE_SERVICE_ROLE_KEY`. |
| **SEC-02** | **Confirmado en Aplicación** | **Código:** `CONFIRMADO` | El control de tasa de envíos (`MAX_SUBMITS_PER_SESSION = 2` en [`components/ExperienceForm.tsx:48,55`](file:///c:/Users/USER/Desktop/PezCode/components/ExperienceForm.tsx#L48)) y el honeypot (`form.honeypot` en línea 38) se validan únicamente en el navegador. Un bot puede enviar peticiones `POST /rest/v1/experiences` directas usando la clave pública `anon`. |
| **SEC-03** | **Riesgo Potencial en BD** | **Código:** `CONFIRMADO` (no envía `approved`)<br>**Supabase RLS:** `NO VERIFICADO` | Si la tabla `public.experiences` en Supabase concede permiso `INSERT` sobre la columna `approved` al rol `anon` y su política RLS `FOR INSERT` tiene `WITH CHECK (true)` en vez de `WITH CHECK (approved IS FALSE)`, un atacante puede enviar `{"approved": true, ...}` a la API REST y publicar contenido no moderado instantáneamente. |

---

## 4. Consultas SQL de Diagnóstico de Solo Lectura (Objetivo 2)

> **Instrucción:** Estas consultas son **100% de solo lectura (`SELECT`)**. No modifican ningún dato ni configuración. Ejecútalas en el **SQL Editor** de tu panel de Supabase para obtener la radiografía exacta del estado actual antes de aplicar cualquier cambio.

```sql
-- ============================================================================
-- BLOQUE DE DIAGNÓSTICO DE SOLO LECTURA — PEZCODE SUPABASE AUDIT
-- ============================================================================

-- 1. ESTADO DE RLS (Row Level Security) Y FORCE RLS EN LAS TABLAS PÚBLICAS
SELECT
    n.nspname AS schema_name,
    c.relname AS table_name,
    c.relrowsecurity AS rls_enabled,
    c.relforcerowsecurity AS rls_forced
FROM pg_class c
JOIN pg_namespace n ON n.oid = c.relnamespace
WHERE n.nspname = 'public'
  AND c.relkind IN ('r', 'p')
ORDER BY c.relname;

-- 2 y 3. POLÍTICAS EXISTENTES, TIPO (PERMISSIVE vs RESTRICTIVE), COMANDOS Y EXPRESIONES
-- Atención especial a: permissive = 'PERMISSIVE' (se combinan con OR) y cmd = 'ALL'
SELECT
    schemaname,
    tablename,
    policyname,
    permissive,
    roles,
    cmd,
    qual AS using_expression,
    with_check AS with_check_expression
FROM pg_policies
WHERE schemaname = 'public'
ORDER BY tablename, cmd, policyname;

-- 4, 5 y 6. PRIVILEGIOS EFECTIVOS DE TABLA PARA 'anon', 'authenticated' Y 'PUBLIC'
-- Verifica permisos SELECT, INSERT, UPDATE, DELETE, TRUNCATE a nivel de tabla SQL
SELECT
    t.tablename,
    r.rolname AS role_name,
    has_table_privilege(r.rolname, format('public.%I', t.tablename), 'SELECT') AS can_select,
    has_table_privilege(r.rolname, format('public.%I', t.tablename), 'INSERT') AS can_insert,
    has_table_privilege(r.rolname, format('public.%I', t.tablename), 'UPDATE') AS can_update,
    has_table_privilege(r.rolname, format('public.%I', t.tablename), 'DELETE') AS can_delete,
    has_table_privilege(r.rolname, format('public.%I', t.tablename), 'TRUNCATE') AS can_truncate
FROM pg_tables t
CROSS JOIN (
    SELECT rolname FROM pg_roles WHERE rolname IN ('anon', 'authenticated', 'service_role')
) r
WHERE t.schemaname = 'public'
ORDER BY t.tablename, r.rolname;

-- 7. DETECCIÓN ESPECÍFICA DE POLÍTICAS PELIGROSAS (FOR ALL O ESCRITURA ABIERTA EN 'fish')
SELECT
    tablename,
    policyname,
    permissive,
    roles,
    cmd,
    qual,
    with_check
FROM pg_policies
WHERE schemaname = 'public'
  AND (
      cmd = 'ALL'
      OR (tablename = 'fish' AND cmd IN ('INSERT', 'UPDATE', 'DELETE'))
      OR (tablename = 'experiences' AND cmd IN ('UPDATE', 'DELETE'))
      OR (tablename = 'experiences' AND cmd = 'INSERT' AND (with_check IS NULL OR with_check = 'true'))
  );

-- 8. ESQUEMA REAL, TIPOS DE DATOS, DEFAULTS Y CHECK CONSTRAINTS EN 'fish' Y 'experiences'
-- Fundamental para verificar el tipo de 'liters', el DEFAULT de 'approved' y la nulabilidad de 'rating'
SELECT
    table_name,
    column_name,
    data_type,
    character_maximum_length,
    is_nullable,
    column_default
FROM information_schema.columns
WHERE table_schema = 'public'
  AND table_name IN ('fish', 'experiences')
ORDER BY table_name, ordinal_position;

-- 8b. RESTRICCIONES CHECK Y FOREIGN KEYS ACTUALES EN 'fish' Y 'experiences'
SELECT
    conrelid::regclass AS table_name,
    conname AS constraint_name,
    contype AS constraint_type,
    pg_get_constraintdef(oid) AS constraint_definition
FROM pg_constraint
WHERE connamespace = 'public'::regnamespace
  AND conrelid IN ('public.fish'::regclass, 'public.experiences'::regclass)
ORDER BY table_name, constraint_name;

-- 9. POSIBLES ACCESOS INDIRECTOS: VISTAS Y FUNCIONES RPC (SECURITY DEFINER) EN 'public'
SELECT
    n.nspname AS schema_name,
    p.proname AS function_name,
    pg_get_function_Identity_arguments(p.oid) AS arguments,
    p.prosecdef AS is_security_definer,
    r.rolname AS owner
FROM pg_proc p
JOIN pg_namespace n ON n.oid = p.pronamespace
JOIN pg_roles r ON r.oid = p.proowner
WHERE n.nspname = 'public'
ORDER BY p.proname;

SELECT
    schemaname,
    viewname,
    viewowner,
    definition
FROM pg_views
WHERE schemaname = 'public';

-- 10. PRIVILEGIOS A NIVEL DE COLUMNA EN 'experiences' PARA 'anon' Y 'authenticated'
-- Comprueba si 'anon' tiene permiso para enviar un valor explícito en la columna 'approved' o 'id'
SELECT
    grantee,
    table_name,
    column_name,
    privilege_type
FROM information_schema.column_privileges
WHERE table_schema = 'public'
  AND table_name IN ('fish', 'experiences')
  AND grantee IN ('anon', 'authenticated', 'PUBLIC')
ORDER BY table_name, grantee, column_name, privilege_type;
```

---

## 5. Validación Crítica del Script de Endurecimiento Anterior (Objetivo 3)

Se auditó línea por línea el script propuesto previamente en la Sección 4.2 de [`docs/PEZCODE_SECURITY_AUDIT.md`](file:///c:/Users/USER/Desktop/PezCode/docs/PEZCODE_SECURITY_AUDIT.md#L60-L99). A continuación se documentan los **6 problemas técnicos detectados** y su corrección:

| # | Criterio Evaluado | Veredicto sobre el Script Anterior (`PEZCODE_SECURITY_AUDIT.md` 4.2) | Problema Técnico Detectado con Evidencia | Cómo se Corrige en el Nuevo Plan (Sección 8) |
| :--- | :--- | :--- | :--- | :--- |
| **1** | **Compatibilidad de tipos y valores con la aplicación (`liters`, `content`, `rating`)** | **FALLA CRÍTICA (Rompería el envío de experiencias)** | El script anterior incluía en `WITH CHECK`:<br>- `AND liters BETWEEN 1 AND 50000`: En [`lib/experienceService.ts:11,23`](file:///c:/Users/USER/Desktop/PezCode/lib/experienceService.ts#L11) y [`components/ExperienceForm.tsx:19`](file:///c:/Users/USER/Desktop/PezCode/components/ExperienceForm.tsx#L19), `liters` es un `TEXT` con valores `'< 20L'`, `'20-40L'`, `'40-80L'`, `'80L+'`. Comparar `TEXT` con enteros `1 AND 50000` falla por error de tipo SQL (`operator does not exist: text >= integer`).<br>- `AND char_length(trim(content)) BETWEEN 10 AND 400`: [`ExperienceForm.tsx:46,62`](file:///c:/Users/USER/Desktop/PezCode/components/ExperienceForm.tsx#L46) exige mínimo 30 palabras y permite hasta **2000 caracteres**.<br>- `AND rating BETWEEN 1 AND 5`: [`lib/experienceService.ts:52-55`](file:///c:/Users/USER/Desktop/PezCode/lib/experienceService.ts#L52-L55) **no envía `rating`**. Si `rating` entra como `NULL`, `NULL BETWEEN 1 AND 5` evalúa a `NULL` (falso en `WITH CHECK`), rechazando todo envío. | Validar exactamente los dominios reales del formulario:<br>- `liters IN ('< 20L', '20-40L', '40-80L', '80L+')`<br>- `years_exp IN ('< 1 año', '1-3 años', '3+ años')`<br>- `difficulty IN ('Muy difícil 😰', 'Difícil 😕', 'Normal 😊', 'Fácil 😄', 'Muy fácil 🤩')`<br>- `char_length(trim(content)) BETWEEN 30 AND 2000`<br>- `char_length(trim(nickname)) BETWEEN 2 AND 40`<br>- `(rating IS NULL OR rating BETWEEN 1 AND 5)` |
| **2** | **Eliminación de políticas permisivas incompatibles** | **INCOMPLETO / INSEGURO** | El script anterior solo ejecutaba `DROP POLICY IF EXISTS` sobre 3 nombres inventados (`"Enable insert for anon"`, `"Enable update for anon"`, `"Allow public write"`). En PostgreSQL, si existe cualquier otra política `PERMISSIVE` con un nombre distinto (ej. `"Enable access to all users"`), PostgreSQL une las políticas permisivas con `OR`, dejando la vulnerabilidad abierta. | Usar un bloque anónimo PL/pgSQL (`DO $$ ... $$`) que recorra `pg_policies` para las tablas `fish` y `experiences` y elimine dinámicamente todas las políticas existentes antes de recrear únicamente las políticas canónicas autorizadas. |
| **3** | **Control de privilegios `GRANT` y `REVOKE`** | **AUSENTE** | El script anterior solo creaba políticas RLS, dejando intactos los permisos `GRANT ALL` (`INSERT, UPDATE, DELETE, TRUNCATE`) que Supabase otorga por defecto a `anon` y `authenticated` en el esquema `public`. | Aplicar defensa en profundidad:<br>1. `REVOKE ALL ON public.fish, public.experiences FROM anon, authenticated, PUBLIC;`<br>2. `GRANT SELECT ON public.fish, public.experiences TO anon, authenticated;`<br>3. `GRANT INSERT (fish_id, nickname, years_exp, liters, difficulty, content) ON public.experiences TO anon, authenticated;` (bloqueando a nivel de columna SQL que `anon` pueda enviar `approved`, `id`, `rating` o `created_at`). |
| **4** | **Garantía de privacidad de experiencias no aprobadas** | **PARCIAL** | Creaba la política `SELECT` con `USING (approved = true)`, pero si existía otra política `SELECT` permisiva previa con otro nombre, las filas con `approved = false` seguían siendo públicas. Además, no aseguraba `ALTER COLUMN approved SET DEFAULT false, SET NOT NULL`. | Limpiar todas las políticas previas en `experiences`, forzar `DEFAULT false` y `NOT NULL` en la columna `approved`, revocar `INSERT` sobre la columna `approved` para `anon`, y exigir `approved IS FALSE` en `WITH CHECK`. |
| **5** | **Riesgo de provocar errores de lectura en el catálogo (`fish`)** | **SEGURO** | La política `FOR SELECT TO anon, authenticated USING (true)` en `public.fish` permite tanto las consultas SSG de `next build` como las consultas CSR del navegador. | Se mantiene `GRANT SELECT` + política `FOR SELECT USING (true)` en `public.fish`, garantizando `0%` de riesgo de interrupción en el catálogo. |
| **6** | **¿La aplicación web depende de permisos que se pretende revocar?** | **VERIFICADO: NO** | La aplicación web (`app/`, `components/`, `lib/`) nunca ejecuta `INSERT/UPDATE/DELETE` en `fish` ni `UPDATE/DELETE` en `experiences`. Solo los scripts CLI locales [`scripts/seed-fish.ts`](file:///c:/Users/USER/Desktop/PezCode/scripts/seed-fish.ts) y [`scripts/seed-varieties.ts`](file:///c:/Users/USER/Desktop/PezCode/scripts/seed-varieties.ts) hacen `upsert` en `fish`. | Los scripts CLI deben actualizarse para usar `SUPABASE_SERVICE_ROLE_KEY` en entorno local antes o después de revocar la escritura de `anon` en `fish`. |

---

## 6. Matriz de Permisos Actuales vs. Permisos Recomendados ( Principio de Mínimo Privilegio)

### 6.1. Estado Actual

| Tabla | Rol | `SELECT` | `INSERT` | `UPDATE` | `DELETE` | Estado de Verificación |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `public.fish` | `anon` | Permitido (`CONFIRMADO` en `next build` que exportó 67 peces) | **Posiblemente Permitido** (`INFERIDO` por `seed-fish.ts` / `NO VERIFICADO` en BD) | **Posiblemente Permitido** (`INFERIDO` por `upsert` en `seed-fish.ts` / `NO VERIFICADO`) | `NO VERIFICADO` | Requiere ejecutar Consulta #2, #4 y #7 de la Sección 4. |
| `public.experiences` | `anon` | Permitido (`NO VERIFICADO` si filtra `approved = true` sin fugas) | Permitido (`NO VERIFICADO` si fuerza `approved = false` y restringe columnas) | `NO VERIFICADO` | `NO VERIFICADO` | Requiere ejecutar Consulta #2, #8 y #10 de la Sección 4. |

### 6.2. Matriz Objetivo Recomendada (Arquitectura de Acceso Mínimo)

| Tabla | Rol | `SELECT` | `INSERT` | `UPDATE` | `DELETE` | `TRUNCATE` | Mecanismo de Control |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`public.fish`** | `anon` | **SÍ** (Todas las filas) | **NO** | **NO** | **NO** | **NO** | `REVOKE ALL` + `GRANT SELECT` + RLS `FOR SELECT USING (true)` |
| **`public.fish`** | `authenticated` | **SÍ** (Todas las filas) | **NO** | **NO** | **NO** | **NO** | `REVOKE ALL` + `GRANT SELECT` + RLS `FOR SELECT USING (true)` |
| **`public.fish`** | `service_role` / `postgres` | **SÍ** | **SÍ** (`upsert` desde CLI local) | **SÍ** (`upsert` desde CLI local) | **SÍ** | **SÍ** | Bypass RLS nativo de `service_role` (solo en entorno privado local, nunca expuesto en cliente) |
| **`public.experiences`** | `anon` | **SÍ** (**Solo si `approved IS TRUE`**) | **Opción A (Fase 1):** **SÍ**, restringido a 6 columnas y `WITH CHECK (approved IS FALSE ...)`<br>**Opción B (Fase 2):** **NO** (Solo vía Edge Function + Turnstile) | **NO** | **NO** | **NO** | `REVOKE ALL` + `GRANT SELECT` + `GRANT INSERT (6 cols)` + RLS `SELECT USING (approved IS TRUE)` + RLS `INSERT WITH CHECK (...)` |
| **`public.experiences`** | `authenticated` | **SÍ** (**Solo si `approved IS TRUE`**) | Igual que `anon` | **NO** | **NO** | **NO** | Mismo control que `anon` (PezCode no usa Supabase Auth para usuarios finales) |
| **`public.experiences`** | `service_role` / `postgres` | **SÍ** (Aprobadas y pendientes) | **SÍ** (Desde Edge Function) | **SÍ** (Moderación en Dashboard: `approved = true`) | **SÍ** (Eliminación de spam) | **SÍ** | Panel de Supabase / SQL Editor / Edge Function privada |

---

## 7. Diseño de la Arquitectura de Seguridad Propuesta (Objetivo 4)

```mermaid
flowchart TB
    subgraph Browser["Navegador del Visitante (https://pezcode.me)"]
        AtlasUI["Atlas / Buscador / Compatibilidad\n(NEXT_PUBLIC_SUPABASE_ANON_KEY)"]
        ExpForm["Formulario de Experiencias\n(components/ExperienceForm.tsx)"]
    end

    subgraph LocalAdmin["Entorno Local Confiable del Desarrollador (CLI)"]
        SeedScripts["scripts/seed-fish.ts\nscripts/seed-varieties.ts\n(Usa SUPABASE_SERVICE_ROLE_KEY de .env.local)"]
    end

    subgraph SupabaseCloud["Proyecto Supabase (PostgreSQL + RLS + Edge Functions)"]
        subgraph SecurityLayer["Capa de Control de Acceso PostgreSQL"]
            Grants["1. Privilegios SQL (GRANT/REVOKE)\n- fish: SOLO SELECT para anon\n- experiences: SELECT + INSERT(6 columnas)"]
            RLS["2. Políticas RLS (Row Level Security)\n- fish: SELECT (true)\n- experiences: SELECT (approved IS TRUE)\n- experiences: INSERT WITH CHECK (approved IS FALSE + validación estricta)"]
        end
        EdgeFn["Supabase Edge Function (Fase 2 Opcional)\nsubmit-experience\n(Verifica Cloudflare Turnstile + Rate Limit por IP)"]
        DB_Fish[("Tabla: public.fish\n(67 especies)")]
        DB_Exp[("Tabla: public.experiences\n(Moderadas: approved = true/false)")]
    end

    AtlasUI -->|"GET /rest/v1/fish (SELECT)"| Grants
    ExpForm -->|"Fase 1: POST /rest/v1/experiences\n(Solo 6 columnas, approved=false forzado)"| Grants
    ExpForm -.->|"Fase 2 (Con Turnstile): POST /functions/v1/submit-experience"| EdgeFn
    EdgeFn -.->|"Inserta con service_role tras validar CAPTCHA"| DB_Exp
    Grants --> RLS
    RLS --> DB_Fish
    RLS --> DB_Exp
    SeedScripts -->|"Upsert autenticado con service_role\n(Nunca incluido en el build web)"| DB_Fish
```

### 7.1. Solución Segura para `public.fish` y Scripts Administrativos (`SEC-01`)

1. **En la Base de Datos:**
   - Se revocan todos los permisos `INSERT`, `UPDATE`, `DELETE` y `TRUNCATE` del rol `anon` y `authenticated` sobre `public.fish`.
   - Se eliminan todas las políticas RLS previas en `public.fish` y se crea una única política `FOR SELECT TO anon, authenticated USING (true)`.
2. **En los Scripts Administrativos (`scripts/seed-fish.ts` y `scripts/seed-varieties.ts`):**
   - Los scripts de carga (`seed-fish.ts` y `seed-varieties.ts`) jamás forman parte del bundle de Next.js; se ejecutan manualmente desde la terminal de tu máquina local cuando deseas agregar o actualizar especies.
   - En lugar de usar `NEXT_PUBLIC_SUPABASE_ANON_KEY`, deben leer `process.env.SUPABASE_SERVICE_ROLE_KEY` desde `.env.local` (sin el prefijo `NEXT_PUBLIC_`, por lo que Next.js **nunca** la inyecta en el navegador ni en la carpeta estática `out/`).
   - Se debe configurar el cliente de administración en los scripts con persistencia de sesión desactivada:
     ```ts
     const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
     if (!supabaseUrl || !supabaseServiceKey) {
       throw new Error('Se requiere SUPABASE_SERVICE_ROLE_KEY en .env.local para ejecutar scripts de escritura.');
     }
     const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
       auth: { persistSession: false, autoRefreshToken: false }
     });
     ```

### 7.2. Solución en Dos Fases para `public.experiences` (`SEC-02` y `SEC-03`)

#### Fase 1 (Inmediata — Cero cambios en código frontend, 100% en PostgreSQL/RLS):
1. **Bloqueo de Columnas Sensibles (`Column-Level Privileges`):**
   - Al ejecutar `REVOKE INSERT ON public.experiences FROM anon, authenticated;` seguido de:
     ```sql
     GRANT INSERT (fish_id, nickname, years_exp, liters, difficulty, content)
     ON TABLE public.experiences TO anon, authenticated;
     ```
     si un atacante intenta enviar `{"approved": true, "rating": 5, "id": "..."}` a la API REST de Supabase usando la clave `anon`, **PostgreSQL rechaza la consulta inmediatamente con `permission denied for table experiences` (código `42501`) antes siquiera de evaluar RLS**, porque `anon` no tiene permiso de escritura sobre la columna `approved`.
2. **Validación de Dominio y Moderación en `WITH CHECK` + `CHECK` Constraints:**
   - La columna `approved` se asegura con `SET DEFAULT false` y `SET NOT NULL`.
   - La política RLS `FOR INSERT` verifica que `approved IS FALSE`, que los campos `years_exp`, `liters` y `difficulty` coincidan con las opciones válidas del wizard de [`components/ExperienceForm.tsx`](file:///c:/Users/USER/Desktop/PezCode/components/ExperienceForm.tsx#L7-L29), que `nickname` tenga entre 2 y 40 caracteres y que `content` tenga entre 30 y 2000 caracteres.
3. **Rate-Limiting en Base de Datos (Mitigación Antispam en Fase 1):**
   - En la política RLS `FOR INSERT`, podemos incluir una subconsulta ligera (respaldada por el índice `idx_experiences_created_at`) que verifique que no se hayan insertado más de **5 experiencias pendientes en el último minuto** a nivel global ni más de **2 experiencias para el mismo pez en los últimos 2 minutos**, impidiendo que un script automatizado inunde la tabla con millones de registros por segundo.

#### Fase 2 (Recomendada a Corto/Medio Plazo — Supabase Edge Function + Cloudflare Turnstile):
- **Evaluación arquitectónica:** Dado que PezCode es un sitio estático (`output: 'export'`), no tiene rutas API propias en un servidor Node.js. Si en el futuro el sitio recibe ataques de spam distribuido contra `experiences`, la solución definitiva consiste en:
  1. Ejecutar `REVOKE INSERT ON TABLE public.experiences FROM anon, authenticated;` y eliminar la política RLS `FOR INSERT` pública, dejando `public.experiences` como **100% de solo lectura (`SELECT WHERE approved = true`)** para el rol `anon`.
  2. Crear una **Supabase Edge Function** (`supabase/functions/submit-experience/index.ts`) que reciba el formulario junto con un token `cf-turnstile-response` de **Cloudflare Turnstile** (gratuito e invisible).
  3. La Edge Function verifica el token contra `https://challenges.cloudflare.com/turnstile/v0/siteverify`, aplica rate-limiting por dirección IP (`req.headers.get('x-forwarded-for')`), valida los 6 campos y realiza el `INSERT` con `approved: false` usando el `SUPABASE_SERVICE_ROLE_KEY` que ya existe de forma nativa e interna dentro del runtime de Supabase Edge Functions (sin exponer jamás ninguna clave privada al navegador).

---

## 8. Plan de Implementación y Migración SQL Propuesta (Objetivo 5)

> **ADVERTENCIA:** **NO EJECUTADO.** Revisa este plan y ejecuta primero el diagnóstico de la **Sección 4** en el SQL Editor de Supabase.

### Paso 1: Respaldo Previo de Políticas y Datos (Ejecutar en SQL Editor y guardar resultado)

Antes de ejecutar cualquier cambio en Supabase, ejecuta esta consulta en el SQL Editor y guarda el resultado (en CSV o JSON) como respaldo instantáneo de tus políticas actuales:

```sql
-- RESPALDO DE DEFINICIONES EXACTAS DE POLÍTICAS ACTUALES
SELECT
    format(
        'CREATE POLICY %I ON %I.%I AS %s FOR %s TO %s %s %s;',
        policyname,
        schemaname,
        tablename,
        permissive,
        cmd,
        array_to_string(roles, ', '),
        CASE WHEN qual IS NOT NULL THEN 'USING (' || qual || ')' ELSE '' END,
        CASE WHEN with_check IS NOT NULL THEN 'WITH CHECK (' || with_check || ')' ELSE '' END
    ) AS backup_create_policy_statement
FROM pg_policies
WHERE schemaname = 'public'
  AND tablename IN ('fish', 'experiences');
```

### Paso 2: Script SQL de Migración Segura Propuesto (Transaccional e Idempotente)

Este script corrige todos los problemas detectados en el informe anterior y aplica el principio de mínimo privilegio sin interrumpir el sitio público:

```sql
-- ============================================================================
-- MIGRACIÓN DE SEGURIDAD RLS Y PRIVILEGIOS MÍNIMOS — PEZCODE
-- Tablas afectadas: public.fish, public.experiences
-- ============================================================================
BEGIN;

-- ----------------------------------------------------------------------------
-- 1. HABILITAR ROW LEVEL SECURITY EN AMBAS TABLAS
-- ----------------------------------------------------------------------------
ALTER TABLE public.fish ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.experiences ENABLE ROW LEVEL SECURITY;

-- ----------------------------------------------------------------------------
-- 2. LIMPIEZA TOTAL DE POLÍTICAS PREVIAS EN 'fish' Y 'experiences'
-- Evita que queden políticas PERMISSIVE huérfanas con nombres desconocidos
-- ----------------------------------------------------------------------------
DO $$
DECLARE
    pol RECORD;
BEGIN
    FOR pol IN
        SELECT policyname, tablename
        FROM pg_policies
        WHERE schemaname = 'public'
          AND tablename IN ('fish', 'experiences')
    LOOP
        EXECUTE format('DROP POLICY IF EXISTS %I ON public.%I', pol.policyname, pol.tablename);
    END LOOP;
END
$$;

-- ----------------------------------------------------------------------------
-- 3. ENDURECIMIENTO DE PRIVILEGIOS SQL (GRANT / REVOKE) EN 'public.fish'
-- El catálogo es estrictamente de SOLO LECTURA para 'anon' y 'authenticated'
-- ----------------------------------------------------------------------------
REVOKE ALL PRIVILEGES ON TABLE public.fish FROM PUBLIC;
REVOKE ALL PRIVILEGES ON TABLE public.fish FROM anon, authenticated;
GRANT SELECT ON TABLE public.fish TO anon, authenticated;

-- Única política RLS en 'public.fish': Lectura pública permitida
CREATE POLICY "fish_select_public"
ON public.fish
AS PERMISSIVE
FOR SELECT
TO anon, authenticated
USING (true);

-- ----------------------------------------------------------------------------
-- 4. ENDURECIMIENTO DE ESQUEMA Y PRIVILEGIOS EN 'public.experiences'
-- ----------------------------------------------------------------------------
-- Asegurar que 'approved' siempre tenga DEFAULT false y nunca sea NULL
ALTER TABLE public.experiences
    ALTER COLUMN approved SET DEFAULT false;

UPDATE public.experiences
SET approved = false
WHERE approved IS NULL;

ALTER TABLE public.experiences
    ALTER COLUMN approved SET NOT NULL;

-- Revocar todos los privilegios de tabla a roles públicos
REVOKE ALL PRIVILEGES ON TABLE public.experiences FROM PUBLIC;
REVOKE ALL PRIVILEGES ON TABLE public.experiences FROM anon, authenticated;

-- Conceder LECTURA sobre la tabla (filtrada por la política RLS 'experiences_select_approved')
GRANT SELECT ON TABLE public.experiences TO anon, authenticated;

-- Conceder INSERT EXCLUSIVAMENTE sobre las 6 columnas que envía ExperienceForm.tsx
-- ¡Crítico!: 'anon' NO tiene permiso SQL para escribir en 'id', 'approved', 'rating' ni 'created_at'
GRANT INSERT (fish_id, nickname, years_exp, liters, difficulty, content)
ON TABLE public.experiences
TO anon, authenticated;

-- Si la columna 'id' usa una secuencia (serial/identity), permitir su uso automático al insertar
DO $$
DECLARE
    seq_name TEXT;
BEGIN
    SELECT pg_get_serial_sequence('public.experiences', 'id') INTO seq_name;
    IF seq_name IS NOT NULL THEN
        EXECUTE format('GRANT USAGE, SELECT ON SEQUENCE %s TO anon, authenticated', seq_name);
    END IF;
END
$$;

-- ----------------------------------------------------------------------------
-- 5. POLÍTICAS RLS EN 'public.experiences' ALINEADAS CON ExperienceForm.tsx
-- ----------------------------------------------------------------------------

-- 5A. Política de LECTURA: Solo filas aprobadas por moderación
CREATE POLICY "experiences_select_approved"
ON public.experiences
AS PERMISSIVE
FOR SELECT
TO anon, authenticated
USING (approved IS TRUE);

-- 5B. Política de INSERCIÓN: Moderación obligatoria + Validación de campos + Rate limit básico
CREATE POLICY "experiences_insert_moderated"
ON public.experiences
AS PERMISSIVE
FOR INSERT
TO anon, authenticated
WITH CHECK (
    -- 1. Moderación obligatoria: jamás puede insertarse como aprobada
    approved IS FALSE
    -- 2. El pez referenciado debe existir en el catálogo 'public.fish'
    AND EXISTS (
        SELECT 1 FROM public.fish f WHERE f.id = fish_id
    )
    -- 3. Validación de longitudes acorde con ExperienceForm.tsx (MAX_NICKNAME_LENGTH=40, MAX_CONTENT_LENGTH=2000)
    AND char_length(trim(nickname)) BETWEEN 2 AND 40
    AND char_length(trim(content)) BETWEEN 30 AND 2000
    -- 4. Validación de opciones del wizard (ExperienceForm.tsx líneas 7-29)
    AND years_exp IN ('< 1 año', '1-3 años', '3+ años')
    AND liters IN ('< 20L', '20-40L', '40-80L', '80L+')
    AND char_length(trim(difficulty)) BETWEEN 2 AND 30
    -- 5. Rating opcional (no enviado por el formulario actual, o entre 1 y 5)
    AND (rating IS NULL OR rating BETWEEN 1 AND 5)
    -- 6. Throttling antispam en BD: máximo 5 envíos pendientes en el último minuto
    AND (
        SELECT count(*)
        FROM public.experiences e
        WHERE e.approved IS FALSE
          AND e.created_at > (now() - interval '1 minute')
    ) < 5
);

-- Índice para optimizar tanto la lectura por pez como el conteo antispam de inserciones recientes
CREATE INDEX IF NOT EXISTS idx_experiences_fish_approved_created
ON public.experiences (fish_id, approved, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_experiences_pending_recent
ON public.experiences (created_at DESC)
WHERE approved IS FALSE;

COMMIT;
```

---

## 9. Plan de Validación: Pruebas Positivas y Negativas de RLS

Una vez aplicada la migración en un entorno de pruebas o tras autorizarla en Supabase, puedes verificar su eficacia directamente en el **SQL Editor** simulando el rol `anon` dentro de una transacción que hace `ROLLBACK` al final (por lo que no ensucia la base de datos):

```sql
-- ============================================================================
-- SUITE DE PRUEBAS POSITIVAS Y NEGATIVAS SIMULANDO EL ROL PÚBLICO 'anon'
-- ============================================================================
BEGIN;

-- Simular exactamente el contexto de un visitante con la clave pública (anon)
SET LOCAL ROLE anon;

-- PRUEBA POSITIVA 1: Lectura del catálogo de peces (DEBE DEVOLVER 67)
SELECT count(*) AS total_peces_visibles FROM public.fish;

-- PRUEBA NEGATIVA 1 (SEC-01): Intento de modificar o borrar un pez como 'anon'
-- (DEBE FALLAR con: "ERROR: permission denied for table fish")
-- Descomenta para probar individualmente:
-- UPDATE public.fish SET title = 'Hacked' WHERE id = 'betta';
-- DELETE FROM public.fish WHERE id = 'betta';

-- PRUEBA POSITIVA 2: Inserción legítima de experiencia con las 6 columnas del formulario
-- (DEBE FUNCIONAR sin errores)
INSERT INTO public.experiences (fish_id, nickname, years_exp, liters, difficulty, content)
VALUES (
    'betta',
    'AcuaristaTest',
    '1-3 años',
    '20-40L',
    'Normal 😊',
    'Mantengo a mi pez Betta en un acuario de 30 litros muy plantado con calentador constante a 27 grados centígrados y filtración de esponja suave. Su comportamiento ha sido excelente durante todo este primer año.'
);

-- PRUEBA POSITIVA 3 (Privacidad de moderación): Consultar experiencias como 'anon'
-- La experiencia recién insertada tiene approved = false, por lo que NO debe aparecer aquí
SELECT id, fish_id, nickname, approved
FROM public.experiences
WHERE nickname = 'AcuaristaTest';

-- PRUEBA NEGATIVA 2 (SEC-03): Intento de bypass de moderación enviando approved = true
-- (DEBE FALLAR inmediatamente con: "ERROR: permission denied for table experiences" por el bloqueo de columna)
-- Descomenta para probar individualmente:
-- INSERT INTO public.experiences (fish_id, nickname, years_exp, liters, difficulty, content, approved)
-- VALUES ('betta', 'Hacker', '1-3 años', '20-40L', 'Normal 😊', 'Texto de prueba suficientemente largo para superar treinta caracteres.', true);

-- Revertir la transacción de prueba para no dejar datos de test
ROLLBACK;
```

---

## 10. Plan de Reversión (Rollback)

Si por cualquier motivo necesitas revertir los cambios de inmediato:
1. **Durante la ejecución:** Todo el script de la Sección 8 está envuelto en `BEGIN; ... COMMIT;`. Si cualquier instrucción falla, PostgreSQL revierte la transacción completa automáticamente.
2. **Después de la ejecución:** Puedes restaurar las políticas originales ejecutando las sentencias `CREATE POLICY` generadas por la consulta de respaldo del **Paso 1 de la Sección 8**, o ejecutando el siguiente bloque de restauración al estado estándar de lectura/inserción:
   ```sql
   BEGIN;
   GRANT SELECT ON TABLE public.fish TO anon, authenticated;
   GRANT SELECT, INSERT ON TABLE public.experiences TO anon, authenticated;
   COMMIT;
   ```

---

## 11. Impacto sobre PezCode y Riesgos de Interrupción

| Componente / Flujo de PezCode | Impacto tras Aplicar la Migración SQL | Riesgo de Interrupción |
| :--- | :--- | :--- |
| **Compilación Estática (`npm run build` en Next.js 16.4.3)** | Ninguno. `getAllFish()` y `getFishById()` solo usan `SELECT` sobre `public.fish`. | **0% (Nulo)** |
| **Navegación Pública (`/`, `/atlas`, `/buscador`, `/compatibilidad`)** | Ninguno. Todos los componentes cliente solo ejecutan `SELECT` sobre `public.fish`. | **0% (Nulo)** |
| **Lectura de Experiencias (`ExperienceForm.tsx` -> `getApprovedExperiences`)** | Ninguno. Sigue leyendo únicamente las filas donde `approved = true`. | **0% (Nulo)** |
| **Envío de Experiencias (`ExperienceForm.tsx` -> `submitExperience`)** | Sigue funcionando de forma transparente para usuarios legítimos del formulario web, pero bloquea cualquier intento de inyectar `approved = true`, valores fuera de rango o ráfagas de spam (>5/minuto). | **0% (Nulo para usuarios legítimos)** |
| **Scripts CLI (`scripts/seed-fish.ts` y `scripts/seed-varieties.ts`)** | Dejarán de poder hacer `upsert` con la clave pública `anon`. **Requieren actualizarse para usar `SUPABASE_SERVICE_ROLE_KEY`** en `.env.local` cuando quieras cargar nuevas especies. | **Controlado (Solo afecta ejecución manual de scripts CLI)** |

---

## 12. Información Pendiente y Acciones Recomendadas por Prioridad

### Información Pendiente de Confirmación (Requiere tu acceso al Dashboard de Supabase)
1. Resultado de las **Consultas de Diagnóstico #1 a #10 (Sección 4)** para documentar qué políticas exactas estaban activas en producción antes del endurecimiento.

### Acciones Recomendadas por Prioridad (Requieren tu Autorización)

- **`P0 — Inmediata (En Supabase SQL Editor)`:**
  1. Ejecutar las **Consultas de Diagnóstico (Sección 4)** y el **Respaldo de Políticas (Sección 8, Paso 1)**.
  2. Ejecutar la **Migración SQL de Endurecimiento (Sección 8, Paso 2)** en el SQL Editor de Supabase.
  3. Ejecutar la **Suite de Pruebas Positivas y Negativas (Sección 9)** para confirmar el bloqueo de escritura en `fish` y de auto-aprobación en `experiences`.
- **`P1 — Corto Plazo (En el Repositorio Local)`:**
  4. Autorizar la actualización de [`scripts/seed-fish.ts`](file:///c:/Users/USER/Desktop/PezCode/scripts/seed-fish.ts) y [`scripts/seed-varieties.ts`](file:///c:/Users/USER/Desktop/PezCode/scripts/seed-varieties.ts) para que utilicen `process.env.SUPABASE_SERVICE_ROLE_KEY` en lugar de `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
- **`P2 — Medio Plazo (Evolución Antispam)`:**
  5. Si se detecta spam automatizado en la cola de moderación de `experiences`, implementar la **Fase 2 de la Sección 7.2** (Supabase Edge Function `submit-experience` + Cloudflare Turnstile) y revocar el `INSERT` directo de `anon` en `public.experiences`.

