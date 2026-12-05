# Auditoría de Seguridad Aplicativa y de Datos — PezCode

Este documento presenta los hallazgos de seguridad, privacidad y control de acceso identificados mediante inspección estática exhaustiva del repositorio de **PezCode**. No se incluye ningún secreto, token ni clave privada en este documento.

---

## 1. Resumen Ejecutivo de Seguridad

- **Exposición de secretos en el repositorio:** **NINGUNA (CONFIRMADO)**. No existen archivos `.env` ni claves de Supabase hardcodeadas en el código fuente, y [`.gitignore`](file:///c:/Users/USER/Desktop/PezCode/.gitignore#L34-L35) excluye correctamente `.env` y `.env*.local`.
- **Riesgo Crítico Principal (`SEC-01`):** Los scripts de carga y actualización de datos ([`scripts/seed-fish.ts:28-30,58-60`](file:///c:/Users/USER/Desktop/PezCode/scripts/seed-fish.ts#L28-L30) y [`scripts/seed-varieties.ts:9,32-34`](file:///c:/Users/USER/Desktop/PezCode/scripts/seed-varieties.ts#L9)) ejecutan operaciones `upsert` (`INSERT` / `UPDATE`) sobre la tabla maestra `fish` utilizando `NEXT_PUBLIC_SUPABASE_ANON_KEY`. Dado que esta misma clave `anon` se envía públicamente al navegador de todos los visitantes, **si la política RLS en Supabase mantiene habilitado el permiso de escritura para `anon` en la tabla `fish`, cualquier usuario puede modificar o destruir todo el catálogo de peces desde la consola del navegador**.

---

## 2. Tabla Maestra de Hallazgos de Seguridad

| ID | Severidad | Problema | Evidencia Exacta en Código | Impacto | Solución Recomendada | Prioridad |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **SEC-01** | **CRÍTICA** | Uso de `NEXT_PUBLIC_SUPABASE_ANON_KEY` para escritura (`upsert`) en la tabla `fish`, lo que implica permisos RLS de escritura abiertos para el rol público `anon` (**CONFIRMADO** en código de scripts; estado en servidor Supabase **INFERIDO**). | [`scripts/seed-fish.ts:28-30,58-60`](file:///c:/Users/USER/Desktop/PezCode/scripts/seed-fish.ts#L28-L30)<br>[`scripts/seed-varieties.ts:9,32-34`](file:///c:/Users/USER/Desktop/PezCode/scripts/seed-varieties.ts#L9) | Un atacante puede extraer `NEXT_PUBLIC_SUPABASE_ANON_KEY` del bundle JS público en `https://pezcode.me` y ejecutar `supabase.from('fish').upsert(...)` o `.delete()` para vandalizar las 67 especies, inyectar enlaces maliciosos o borrar el catálogo. | 1. En Supabase RLS, restringir la tabla `fish` estrictamente a `SELECT` para el rol `anon`.<br>2. Cambiar `seed-fish.ts` y `seed-varieties.ts` para usar `process.env.SUPABASE_SERVICE_ROLE_KEY` (sin prefijo `NEXT_PUBLIC_`). | **P0 (Inmediata)** |
| **SEC-02** | **ALTA** | Ausencia de control antispam en servidor y rate-limiting puramente en memoria de React (`useState`) para el envío de experiencias a la tabla `experiences` (**CONFIRMADO**). | [`components/ExperienceForm.tsx:48,55,63`](file:///c:/Users/USER/Desktop/PezCode/components/ExperienceForm.tsx#L48)<br>[`lib/experienceService.ts:44-63`](file:///c:/Users/USER/Desktop/PezCode/lib/experienceService.ts#L44-L63) | El contador `submitCount` (máx. 2 envíos) y el honeypot `website` solo existen en el cliente. Un atacante puede recargar la página o llamar directamente al endpoint REST de Supabase (`POST /rest/v1/experiences`) con un script automatizado para insertar millones de filas y agotar la cuota de disco de Supabase. | 1. Asegurar que la política RLS `FOR INSERT` en `experiences` incluya `WITH CHECK (approved = false AND char_length(content) <= 400 AND char_length(nickname) <= 40)`.<br>2. Implementar Cloudflare Turnstile / hCaptcha mediante una Supabase Edge Function o limitar inserciones por IP en PostgreSQL (`pg_net` / cabeceras PostgREST). | **P0 (Inmediata)** |
| **SEC-03** | **ALTA** | Riesgo de bypass de moderación si la política RLS `FOR INSERT` en `experiences` no fuerza `approved = false` en la base de datos (**INFERIDO**). | [`lib/experienceService.ts:52`](file:///c:/Users/USER/Desktop/PezCode/lib/experienceService.ts#L52) | Aunque el cliente envía `approved: false` en la línea 52, un usuario malintencionado puede enviar `approved: true` directamente a la API REST de Supabase. Si la política RLS es `WITH CHECK (true)` en lugar de `WITH CHECK (approved = false)`, publicará contenido sin moderación en vivo. | Verificar en Supabase SQL Editor que la política `INSERT` en `public.experiences` tenga explícitamente `WITH CHECK (approved = false)` y que la política `SELECT` tenga `USING (approved = true)`. | **P0 (Inmediata)** |
| **SEC-04** | **MEDIA** | Uso de `dangerouslySetInnerHTML` sin sanitización (DOMPurify) al renderizar el cuerpo de los artículos educativos (**CONFIRMADO**). | [`app/aprende/[articleId]/page.tsx:127`](file:///c:/Users/USER/Desktop/PezCode/app/aprende/%5BarticleId%5D/page.tsx#L127)<br>[`components/LearnSystem.tsx:314`](file:///c:/Users/USER/Desktop/PezCode/components/LearnSystem.tsx#L314) | Actualmente el riesgo está **mitigado** porque `article.content` proviene del archivo estático local [`app/aprende/articlesData.ts`](file:///c:/Users/USER/Desktop/PezCode/app/aprende/articlesData.ts). Sin embargo, si en el futuro se migran los artículos a Supabase (igual que se hizo con `fish`), cualquier inyección en la base de datos producirá **Stored XSS** inmediato. | Sanitizar el HTML con `isomorphic-dompurify` antes de pasarlo a `dangerouslySetInnerHTML`, o migrar el contenido de artículos a MDX. | **P1 (Corto Plazo)** |
| **SEC-05** | **MEDIA** | Banner de consentimiento de cookies no cumple con GDPR / Google Consent Mode v2 ni bloquea la ejecución previa de scripts de rastreo (**CONFIRMADO**). | [`components/CookieBanner.tsx:18-21,51-57`](file:///c:/Users/USER/Desktop/PezCode/components/CookieBanner.tsx#L18-L21)<br>[`components/GoogleAnalyticsScript.tsx:10-25`](file:///c:/Users/USER/Desktop/PezCode/components/GoogleAnalyticsScript.tsx#L10-L25)<br>[`app/layout.tsx:74-78,88`](file:///c:/Users/USER/Desktop/PezCode/app/layout.tsx#L74-L78) | 1. `GoogleAnalyticsScript` y `GoogleAdSense` se cargan inmediatamente al abrir la página sin esperar a que el usuario acepte el `CookieBanner`.<br>2. El banner solo ofrece el botón `"Aceptar todo"` sin opción de rechazo/configuración.<br>3. Google AdSense exige una CMP certificada con Google Consent Mode v2 para tráfico de la UE/EEE y Reino Unido, bajo riesgo de suspensión o limitación de anuncios. | Integrar la CMP oficial gratuita desde el panel de **Google AdSense (Privacidad y mensajes -> RGPD)** o implementar Google Consent Mode v2 vinculado al estado del banner. | **P1 (Corto Plazo)** |
| **SEC-06** | **MEDIA** | Imposibilidad de definir cabeceras HTTP de seguridad (`CSP`, `HSTS`, `X-Frame-Options`, `X-Content-Type-Options`) desde `next.config.ts` debido a `output: 'export'` (**CONFIRMADO**). | [`next.config.ts:4`](file:///c:/Users/USER/Desktop/PezCode/next.config.ts#L4) | En modo de exportación estática, Next.js no ejecuta un servidor Node.js en producción y no procesa la función `headers()` de `next.config.ts`. Si el proveedor de hosting estático (Vercel, Netlify, Cloudflare Pages, GitHub Pages) no tiene un archivo de cabeceras específico (`_headers` o `vercel.json`), el sitio carece de protección contra Clickjacking (`frame-ancestors`) y MIME sniffing. | Crear un archivo `public/_headers` (para Cloudflare Pages / Netlify) o `vercel.json` (para Vercel) definiendo `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin` y `Strict-Transport-Security`. | **P1 (Corto Plazo)** |
| **SEC-07** | **BAJA** | Contradicción en la Política de Privacidad respecto a la recolección de datos de usuarios en el formulario de experiencias (**CONFIRMADO**). | [`app/privacidad/page.tsx:50`](file:///c:/Users/USER/Desktop/PezCode/app/privacidad/page.tsx#L50)<br>[`components/ExperienceForm.tsx:167-180`](file:///c:/Users/USER/Desktop/PezCode/components/ExperienceForm.tsx#L167-L180) | La página `/privacidad` afirma: *"Actualmente, Pezcode no utiliza formularios de registro ni solicita nombres o correos electrónicos directamente"*. Aunque no pide correo electrónico, `ExperienceForm.tsx` sí solicita un nombre/apodo (`nickname`) y almacena comentarios públicos en Supabase. | Actualizar [`app/privacidad/page.tsx`](file:///c:/Users/USER/Desktop/PezCode/app/privacidad/page.tsx#L50) para declarar el tratamiento de los datos enviados voluntariamente en la sección de experiencias comunitarias (almacenados en Supabase). | **P2 (Medio Plazo)** |
| **SEC-08** | **BAJA** | Carga duplicada del script de Google AdSense y etiquetas `<ins>` con `data-ad-slot="auto"` inválido (**CONFIRMADO**). | [`app/layout.tsx:74-78,88`](file:///c:/Users/USER/Desktop/PezCode/app/layout.tsx#L74-L78)<br>[`components/GoogleAdSense.tsx:14-20`](file:///c:/Users/USER/Desktop/PezCode/components/GoogleAdSense.tsx#L14-L20)<br>[`app/atlas/[fishId]/page.tsx:262`](file:///c:/Users/USER/Desktop/PezCode/app/atlas/%5BfishId%5D/page.tsx#L262)<br>[`app/aprende/[articleId]/page.tsx:143`](file:///c:/Users/USER/Desktop/PezCode/app/aprende/%5BarticleId%5D/page.tsx#L143) | El script `adsbygoogle.js` se inyecta dos veces en [`app/layout.tsx`](file:///c:/Users/USER/Desktop/PezCode/app/layout.tsx): una manualmente en `<head>` (línea 75) y otra mediante `<GoogleAdSense />` (línea 88), lo que genera errores `TagError: adsbygoogle.push() error` en consola. | Eliminar el componente redundante `<GoogleAdSense />` (o el `<script>` manual de `<head>`) para dejar una única carga del script. | **P1 (Corto Plazo)** |

---

## 3. Evaluación Frente a OWASP Top 10 (2021)

| Categoría OWASP | Estado en PezCode | Análisis Basado en Evidencia |
| :--- | :--- | :--- |
| **A01:2021 – Broken Access Control** | **RIESGO ALTO (`SEC-01`, `SEC-03`)** | Al ser una arquitectura BaaS sin backend intermedio, todo el control de acceso depende al 100% de las políticas **Row Level Security (RLS)** en PostgreSQL/Supabase. El hallazgo `SEC-01` evidencia que los scripts administrativos usaban la clave `anon` para hacer `upsert` en `fish`. |
| **A02:2021 – Cryptographic Failures** | **SEGURO** | Todas las URLs externas (`supabase.co`, `res.cloudinary.com`, `googletagmanager.com`, `googlesyndication.com`, `pezcode.me`) utilizan estrictamente `https://`. No se almacenan contraseñas ni datos financieros. |
| **A03:2021 – Injection (SQLi / XSS)** | **RIESGO MEDIO (`SEC-04`)** | **SQLi:** Mitigado porque todas las consultas usan el query builder parametrizado de `@supabase/supabase-js` (`.eq('id', id)`, `.eq('fish_id', fishId)`).<br>**XSS:** Los comentarios de usuarios en `ExperienceForm.tsx` se renderizan como texto escapado por React (`{exp.content}`, `{exp.nickname}`), lo cual es seguro contra XSS. Solo `app/aprende/[articleId]/page.tsx:127` usa `dangerouslySetInnerHTML` con datos locales. |
| **A04:2021 – Insecure Design** | **RIESGO MEDIO (`SEC-02`)** | La validación antispam y el límite de envíos de `ExperienceForm.tsx` se diseñaron únicamente en el estado del cliente (`useState`), lo cual es trivialmente eludible invocando la API REST de Supabase directamente. |
| **A05:2021 – Security Misconfiguration** | **RIESGO MEDIO (`SEC-06`)** | Falta de archivo declarativo de cabeceras de seguridad (`_headers` o `vercel.json`) para el despliegue estático, y conflicto entre `public/robots.txt` y `app/robots.ts`. |
| **A06:2021 – Vulnerable and Outdated Components** | **NO VERIFICADO EN EJECUCIÓN** | Las versiones en [`package.json`](file:///c:/Users/USER/Desktop/PezCode/package.json) son modernas (`next@16.1.6`, `react@19.2.1`, `@supabase/supabase-js@^2.90.1`). No se pudo ejecutar `npm audit` en el entorno sandbox por ausencia de binario `npm` y red. Se recomienda ejecutar `npm audit` localmente tras `npm ci`. |
| **A07:2021 – Identification and Authentication Failures** | **N/A** | La aplicación no implementa registro ni inicio de sesión de usuarios (`supabase.auth` no se utiliza en ningún archivo). |
| **A08:2021 – Software and Data Integrity Failures** | **SEGURO** | Existe [`package-lock.json`](file:///c:/Users/USER/Desktop/PezCode/package-lock.json) con hashes `integrity` (`sha512-...`) y el pipeline CI ([`.github/workflows/ci.yml:24`](file:///c:/Users/USER/Desktop/PezCode/.github/workflows/ci.yml#L24)) utiliza `npm ci` para garantizar builds reproducibles. |
| **A09:2021 – Security Logging and Monitoring Failures** | **BÁSICO** | Los errores de cliente y servicio se registran únicamente con `console.error` en el navegador (`lib/fishService.ts`, `lib/experienceService.ts`, `app/error.tsx`). No hay integración con Sentry o similar. |
| **A10:2021 – Server-Side Request Forgery (SSRF)** | **N/A (SEGURO)** | Al compilarse con `output: 'export'`, no existe servidor de aplicación en tiempo de ejecución que realice peticiones HTTP en nombre del usuario. |

---

## 4. Auditoría de Políticas RLS en Supabase y Script de Endurecimiento

Dado que `NEXT_PUBLIC_SUPABASE_ANON_KEY` es pública por diseño en cualquier aplicación que consuma Supabase desde el navegador, **la seguridad de tu base de datos depende exclusivamente de Row Level Security (RLS)**.

Ejecuta las siguientes consultas de diagnóstico y corrección en el **SQL Editor** de tu proyecto de Supabase:

### 4.1. Consulta de Diagnóstico (Ver qué políticas existen hoy)
```sql
SELECT schemaname, tablename, policyname, permissive, roles, cmd, qual, with_check
FROM pg_policies
WHERE schemaname = 'public';
```

### 4.2. Script de Endurecimiento (Hardening SQL Recomendado)
```sql
-- 1. Asegurar que RLS está activo en ambas tablas
ALTER TABLE public.fish ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.experiences ENABLE ROW LEVEL SECURITY;

-- 2. Eliminar cualquier política de escritura que haya quedado abierta en 'fish'
-- (Reemplaza el nombre si la consulta 4.1 muestra alguna política FOR INSERT/UPDATE/ALL en fish)
DROP POLICY IF EXISTS "Enable insert for anon" ON public.fish;
DROP POLICY IF EXISTS "Enable update for anon" ON public.fish;
DROP POLICY IF EXISTS "Allow public write" ON public.fish;

-- 3. Garantizar que 'fish' sea de SOLO LECTURA para usuarios públicos
DROP POLICY IF EXISTS "Permitir lectura publica de peces" ON public.fish;
CREATE POLICY "Permitir lectura publica de peces"
ON public.fish
FOR SELECT
TO anon, authenticated
USING (true);

-- 4. Garantizar moderación obligatoria y validación de longitud en 'experiences'
DROP POLICY IF EXISTS "Permitir lectura publica solo de experiencias aprobadas" ON public.experiences;
CREATE POLICY "Permitir lectura publica solo de experiencias aprobadas"
ON public.experiences
FOR SELECT
TO anon, authenticated
USING (approved = true);

DROP POLICY IF EXISTS "Permitir envio publico de experiencias pendientes de moderacion" ON public.experiences;
CREATE POLICY "Permitir envio publico de experiencias pendientes de moderacion"
ON public.experiences
FOR INSERT
TO anon, authenticated
WITH CHECK (
    approved = false
    AND char_length(trim(nickname)) BETWEEN 1 AND 40
    AND char_length(trim(content)) BETWEEN 10 AND 400
    AND rating BETWEEN 1 AND 5
    AND liters BETWEEN 1 AND 50000
);
```
