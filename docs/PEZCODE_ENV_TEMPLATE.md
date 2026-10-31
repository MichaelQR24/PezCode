# Plantilla de Variables de Entorno — PezCode (`.env.local`)

> **ADVERTENCIA DE SEGURIDAD:**
> - **NUNCA** subas el archivo `.env.local` ni `.env` al repositorio Git (ya están excluidos en [`.gitignore`](file:///c:/Users/USER/Desktop/PezCode/.gitignore#L34-L35)).
> - **NUNCA** expongas claves con privilegios administrativos (`service_role`) usando el prefijo `NEXT_PUBLIC_`, ya que Next.js incrusta todas las variables `NEXT_PUBLIC_*` en el bundle JavaScript público enviado al navegador.
> - **NO** se ha creado ningún archivo `.env.local` automáticamente durante esta auditoría. Debes crearlo manualmente en la raíz del proyecto (`c:\Users\USER\Desktop\PezCode\.env.local`) copiando el bloque correspondiente.

---

## 1. Plantilla `.env.local` Mínima Obligatoria (Verificada en Código Real)

Estas son las **únicas variables de entorno** que el código actual de PezCode lee mediante `process.env` para compilar (`npm run build`), ejecutar el servidor de desarrollo (`npm run dev`) y ejecutar los scripts de base de datos (`scripts/*.ts`).

Crea el archivo `c:\Users\USER\Desktop\PezCode\.env.local` con el siguiente contenido:

```env
# ==============================================================================
# PEZCODE — CONFIGURACIÓN DE VARIABLES DE ENTORNO (.env.local)
# ==============================================================================

# ------------------------------------------------------------------------------
# 1. SUPABASE (OBLIGATORIO — CRÍTICO PARA BUILD, CLIENTE Y SCRIPTS)
# ------------------------------------------------------------------------------
# Evidencia en código:
# - lib/supabase.ts (líneas 3-8): Lanza Error si faltan estas dos variables.
# - scripts/export-fish.ts (líneas 21-22)
# - scripts/seed-fish.ts (líneas 27-28)
# - scripts/seed-varieties.ts (líneas 8-9)
# - .github/workflows/ci.yml (líneas 36-37)

# URL pública de tu proyecto en Supabase (Formato: https://<project_ref>.supabase.co)
# Clasificación: Pública (segura en cliente siempre que RLS esté activo en todas las tablas)
NEXT_PUBLIC_SUPABASE_URL=REEMPLAZAR_CON_TU_VALOR

# Clave pública anónima (anon / public key) de Supabase (Formato JWT: eyJhbGciOi...)
# Clasificación: Pública (segura en cliente ÚNICAMENTE con políticas RLS estrictas)
NEXT_PUBLIC_SUPABASE_ANON_KEY=REEMPLAZAR_CON_TU_VALOR
```

---

## 2. Plantilla `.env.local` Extendida Recomendada (Para Evolución y Endurecimiento de Seguridad)

> **NOTA IMPORTANTE:** Las variables de las secciones **2A** y **2B** a continuación **NO son leídas todavía por el código actual** (actualmente los scripts usan la clave `anon` y los IDs de terceros están hardcodeados en el código fuente). Se incluyen aquí como plantilla preparada para cuando apliques las correcciones recomendadas en [`PEZCODE_SECURITY_AUDIT.md`](file:///c:/Users/USER/Desktop/PezCode/docs/PEZCODE_SECURITY_AUDIT.md) y [`PEZCODE_ROADMAP.md`](file:///c:/Users/USER/Desktop/PezCode/docs/PEZCODE_ROADMAP.md).

```env
# ==============================================================================
# PEZCODE — PLANTILLA EXTENDIDA RECOMENDADA (FUTURA REFACTORIZACIÓN)
# ==============================================================================

# ------------------------------------------------------------------------------
# 1. SUPABASE — CLIENTE PÚBLICO Y SSG (OBLIGATORIO HOY)
# ------------------------------------------------------------------------------
NEXT_PUBLIC_SUPABASE_URL=REEMPLAZAR_CON_TU_VALOR
NEXT_PUBLIC_SUPABASE_ANON_KEY=REEMPLAZAR_CON_TU_VALOR

# ------------------------------------------------------------------------------
# 2A. SUPABASE — ADMINISTRACIÓN Y SCRIPTS DE SEEDING (RECOMENDADO P0)
# ------------------------------------------------------------------------------
# ¡PELIGRO! NUNCA agregues el prefijo NEXT_PUBLIC_ a esta variable.
# Propósito: Reemplazar NEXT_PUBLIC_SUPABASE_ANON_KEY en scripts/seed-fish.ts
# y scripts/seed-varieties.ts para poder cerrar los permisos de escritura (INSERT/UPDATE)
# del rol 'anon' en la tabla 'fish'.
# Clasificación: SECRETO PRIVADO DE SERVIDOR / CLI LOCAL.
SUPABASE_SERVICE_ROLE_KEY=REEMPLAZAR_CON_TU_VALOR

# ------------------------------------------------------------------------------
# 2B. SERVICIOS EXTERNOS ACTUALMENTE HARDCODEADOS EN EL CÓDIGO (OPCIONAL P2)
# ------------------------------------------------------------------------------
# Actualmente estos valores están fijos en el código fuente. Si decides
# parametrizarlos en el futuro, utiliza estas variables:

# Google AdSense Publisher ID
# Actualmente hardcodeado como "ca-pub-3749149522926362" en:
# - app/layout.tsx (líneas 59, 72, 76)
# - components/GoogleAdSense.tsx (línea 17)
# - components/AdContainer.tsx (línea 50)
# - app/atlas/[fishId]/page.tsx (línea 261)
# - app/aprende/[articleId]/page.tsx (línea 142)
# - public/ads.txt (línea 1)
NEXT_PUBLIC_ADSENSE_CLIENT_ID=REEMPLAZAR_CON_TU_VALOR

# Google Analytics 4 (GA4) Measurement ID
# Actualmente hardcodeado como "G-F3C6E8XRP0" en:
# - components/GoogleAnalyticsScript.tsx (líneas 11, 22)
NEXT_PUBLIC_GA_MEASUREMENT_ID=REEMPLAZAR_CON_TU_VALOR

# Cloudinary Cloud Name (CDN de imágenes de especies)
# Actualmente hardcodeado como "duzblxx5e" en:
# - lib/cloudinaryLoader.ts (línea 16)
# - components/DynamicFishHero.tsx (línea 28)
# - components/BettaHero.tsx (línea 6)
# - scripts/fish-data-backup.json (67 URLs de imágenes)
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=REEMPLAZAR_CON_TU_VALOR

# URL Canónica Base del Sitio
# Actualmente hardcodeada como "https://pezcode.me" en:
# - app/layout.tsx (línea 16)
# - app/sitemap.ts (línea 5)
# - app/robots.ts (línea 4)
# - páginas individuales y componentes de Schema JSON-LD
NEXT_PUBLIC_SITE_URL=REEMPLAZAR_CON_TU_VALOR
```

---

## 3. Matriz de Variables de Entorno Detectadas en el Repositorio

| Variable | Estado en el Código | Archivos y Líneas Exactas | ¿Pública o Privada? | ¿Obligatoria para `npm run build`? | Efecto si falta |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `NEXT_PUBLIC_SUPABASE_URL` | **CONFIRMADO** | [`lib/supabase.ts:3`](file:///c:/Users/USER/Desktop/PezCode/lib/supabase.ts#L3)<br>[`scripts/export-fish.ts:21`](file:///c:/Users/USER/Desktop/PezCode/scripts/export-fish.ts#L21)<br>[`scripts/seed-fish.ts:27`](file:///c:/Users/USER/Desktop/PezCode/scripts/seed-fish.ts#L27)<br>[`scripts/seed-varieties.ts:8`](file:///c:/Users/USER/Desktop/PezCode/scripts/seed-varieties.ts#L8)<br>[`.github/workflows/ci.yml:36`](file:///c:/Users/USER/Desktop/PezCode/.github/workflows/ci.yml#L36) | Pública (`NEXT_PUBLIC_`) | **SÍ (Crítica)** | [`lib/supabase.ts:7`](file:///c:/Users/USER/Desktop/PezCode/lib/supabase.ts#L7) lanza `throw new Error('Faltan las variables de entorno de Supabase en .env.local')` y aborta el build y el arranque. |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | **CONFIRMADO** | [`lib/supabase.ts:4`](file:///c:/Users/USER/Desktop/PezCode/lib/supabase.ts#L4)<br>[`scripts/export-fish.ts:22`](file:///c:/Users/USER/Desktop/PezCode/scripts/export-fish.ts#L22)<br>[`scripts/seed-fish.ts:28`](file:///c:/Users/USER/Desktop/PezCode/scripts/seed-fish.ts#L28)<br>[`scripts/seed-varieties.ts:9`](file:///c:/Users/USER/Desktop/PezCode/scripts/seed-varieties.ts#L9)<br>[`.github/workflows/ci.yml:37`](file:///c:/Users/USER/Desktop/PezCode/.github/workflows/ci.yml#L37) | Pública (`NEXT_PUBLIC_`) | **SÍ (Crítica)** | [`lib/supabase.ts:7`](file:///c:/Users/USER/Desktop/PezCode/lib/supabase.ts#L7) lanza excepción en tiempo de importación y aborta `next build` y `next dev`. |
| `NODE_ENV` | **CONFIRMADO** | [`components/AdContainer.tsx:18`](file:///c:/Users/USER/Desktop/PezCode/components/AdContainer.tsx#L18) | Gestionada automáticamente por Next.js (`development` / `production` / `test`) | Automática (No se define en `.env.local`) | N/A (Next.js la inyecta automáticamente). Nota: `AdContainer.tsx` no se importa actualmente en ninguna página. |

