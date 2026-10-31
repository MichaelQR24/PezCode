# Guía Completa de Configuración de Entorno y `.env.local` — PezCode

Esta guía documenta paso a paso cómo reconstruir el archivo `.env.local`, cómo obtener las credenciales exactas desde los proveedores externos, cómo verificar los permisos de seguridad en Supabase y cómo levantar el proyecto en Windows (PowerShell) y en CI/CD (GitHub Actions).

---

## 1. Diagnóstico del Estado Actual del Entorno Local

Durante la auditoría del repositorio `c:\Users\USER\Desktop\PezCode`, se verificaron los siguientes hechos (**CONFIRMADO**):

1. **Archivo `.env.local` inexistente:** No existe ningún archivo `.env`, `.env.local` ni `.env.example` en la raíz del proyecto.
2. **Protección en Git correcta:** El archivo [`.gitignore`](file:///c:/Users/USER/Desktop/PezCode/.gitignore#L34-L35) excluye correctamente `.env` y `.env*.local`, evitando fugas accidentales de secretos.
3. **Dependencias no instaladas localmente:** La carpeta `node_modules/` no existe actualmente en el directorio de trabajo.
4. **Bloqueo estricto en tiempo de importación:** El módulo [`lib/supabase.ts`](file:///c:/Users/USER/Desktop/PezCode/lib/supabase.ts#L3-L8) evalúa inmediatamente al importarse:
   ```ts
   const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
   const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

   if (!supabaseUrl || !supabaseAnonKey) {
     throw new Error('Faltan las variables de entorno de Supabase en .env.local')
   }
   ```
   Dado que `output: 'export'` ejecuta páginas Server Components ([`app/atlas/page.tsx`](file:///c:/Users/USER/Desktop/PezCode/app/atlas/page.tsx#L10-L11), [`app/atlas/[fishId]/page.tsx`](file:///c:/Users/USER/Desktop/PezCode/app/atlas/%5BfishId%5D/page.tsx#L28-L33), [`app/sitemap.ts`](file:///c:/Users/USER/Desktop/PezCode/app/sitemap.ts#L12)) durante `npm run build`, **el proyecto no puede compilar ni iniciar en modo desarrollo sin estas dos variables**.

---

## 2. Requisitos Previos del Sistema (Windows)

Antes de configurar las variables y ejecutar el proyecto, asegúrate de tener instalado en tu máquina Windows:

1. **Node.js v20 LTS** (Verificado en [`.github/workflows/ci.yml`](file:///c:/Users/USER/Desktop/PezCode/.github/workflows/ci.yml#L20) donde se especifica `node-version: '20'`).
   - Verifica en PowerShell:
     ```powershell
     node -v
     npm -v
     ```
2. **Git** para control de versiones.
   - Verifica en PowerShell:
     ```powershell
     git --version
     ```

---

## 3. Paso a Paso: Cómo Obtener las Credenciales de Supabase

PezCode utiliza **Supabase** como Backend-as-a-Service (PostgreSQL) para almacenar el catálogo de especies (tabla `fish`) y las experiencias de usuarios (tabla `experiences`).

### 3.1. Si ya tienes el proyecto de PezCode creado en Supabase

1. Inicia sesión en [https://supabase.com/dashboard](https://supabase.com/dashboard).
2. Selecciona tu proyecto de **PezCode**.
3. En el menú lateral izquierdo, haz clic en el ícono de engranaje **Project Settings** (Configuración del proyecto).
4. En el submenú de configuración, selecciona **API** (o **Data API** en la nueva interfaz de Supabase).
5. Localiza las siguientes dos credenciales:
   - **Project URL**: Copia la URL (ejemplo: `https://abcdefghijklmnop.supabase.co`). Este valor corresponde a `NEXT_PUBLIC_SUPABASE_URL`.
   - **Project API Keys -> `anon` `public`**: Copia el token JWT largo que comienza con `eyJ...`. Este valor corresponde a `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
   - *(Opcional pero recomendado para scripts)* **Project API Keys -> `service_role` `secret`**: Solo si vas a refactorizar los scripts de seed para no usar la clave pública. **Nunca uses la clave `service_role` en `NEXT_PUBLIC_SUPABASE_ANON_KEY`**.

### 3.2. Si necesitas recrear la base de datos de Supabase desde cero

Si perdiste acceso al proyecto original de Supabase o deseas levantar un entorno nuevo de desarrollo/staging, el repositorio contiene una copia de seguridad completa de las 67 especies en [`scripts/fish-data-backup.json`](file:///c:/Users/USER/Desktop/PezCode/scripts/fish-data-backup.json)!

Ejecuta el siguiente SQL en el **SQL Editor** de tu nuevo proyecto Supabase para recrear exactamente el esquema requerido por [`lib/fishService.ts`](file:///c:/Users/USER/Desktop/PezCode/lib/fishService.ts#L62-L89) y [`lib/experienceService.ts`](file:///c:/Users/USER/Desktop/PezCode/lib/experienceService.ts#L6-L17):

```sql
-- ============================================================================
-- 1. TABLA: fish (Catálogo de especies del Atlas)
-- Inferida de lib/fishService.ts (líneas 62-89) y scripts/seed-fish.ts (líneas 37-55)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.fish (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    scientific TEXT NOT NULL,
    origin TEXT NOT NULL,
    popularity TEXT NOT NULL,
    params JSONB NOT NULL DEFAULT '{"temp": "", "ph": "", "gh": ""}'::jsonb,
    aquarium TEXT NOT NULL,
    behavior TEXT NOT NULL,
    compatibility TEXT NOT NULL,
    engineer_tip TEXT NOT NULL,
    citation JSONB NULL,
    long_description TEXT NULL,
    habitat TEXT NULL,
    feeding TEXT NULL,
    difficulty TEXT NULL CHECK (difficulty IN ('Fácil', 'Media', 'Alta')),
    category TEXT NULL,
    image TEXT NULL
);

-- Habilitar Row Level Security (RLS)
ALTER TABLE public.fish ENABLE ROW LEVEL SECURITY;

-- Política segura: Lectura pública permitida para todos (anon y authenticated)
CREATE POLICY "Permitir lectura publica de peces"
ON public.fish
FOR SELECT
TO anon, authenticated
USING (true);

-- ¡IMPORTANTE! NO otorgar permisos INSERT/UPDATE/DELETE al rol 'anon' en producción.
-- Las escrituras en 'fish' deben hacerse desde el Dashboard o con SUPABASE_SERVICE_ROLE_KEY.

-- ============================================================================
-- 2. TABLA: experiences (Experiencias comunitarias por especie)
-- Inferida de lib/experienceService.ts (líneas 6-63) y components/ExperienceForm.tsx
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.experiences (
    id BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
    fish_id TEXT NOT NULL REFERENCES public.fish(id) ON DELETE CASCADE,
    nickname TEXT NOT NULL CHECK (char_length(nickname) <= 40),
    years_exp TEXT NOT NULL,
    liters INTEGER NOT NULL CHECK (liters > 0 AND liters <= 50000),
    difficulty TEXT NOT NULL CHECK (difficulty IN ('Fácil', 'Moderado', 'Difícil')),
    content TEXT NOT NULL CHECK (char_length(content) >= 10 AND char_length(content) <= 400),
    rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
    approved BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Índice para acelerar las consultas por especie y estado de aprobación
CREATE INDEX IF NOT EXISTS idx_experiences_fish_id_approved
ON public.experiences (fish_id, approved, created_at DESC);

-- Habilitar Row Level Security (RLS)
ALTER TABLE public.experiences ENABLE ROW LEVEL SECURITY;

-- Política 1: El público solo puede leer experiencias APROBADAS (approved = true)
CREATE POLICY "Permitir lectura publica solo de experiencias aprobadas"
ON public.experiences
FOR SELECT
TO anon, authenticated
USING (approved = true);

-- Política 2: El público puede enviar nuevas experiencias, PERO forzando approved = false
CREATE POLICY "Permitir envio publico de experiencias pendientes de moderacion"
ON public.experiences
FOR INSERT
TO anon, authenticated
WITH CHECK (approved = false);
```

---

## 4. Creación del Archivo `.env.local` en Windows

1. Abre PowerShell y sitúate en la raíz del proyecto:
   ```powershell
   cd C:\Users\USER\Desktop\PezCode
   ```
2. Crea el archivo `.env.local` (puedes usar VS Code o PowerShell):
   ```powershell
   New-Item -Path ".env.local" -ItemType File
   code .env.local
   ```
3. Pega el contenido de la plantilla mínima de [`docs/PEZCODE_ENV_TEMPLATE.md`](file:///c:/Users/USER/Desktop/PezCode/docs/PEZCODE_ENV_TEMPLATE.md) y reemplaza `REEMPLAZAR_CON_TU_VALOR` por tus credenciales reales de Supabase:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   ```
4. Guarda el archivo y verifica que **no** aparezca en `git status`:
   ```powershell
   git status
   ```
   *(Como `.env*.local` está en `.gitignore`, Git no debe rastrearlo).*

---

## 5. Instalación y Comandos de Verificación Paso a Paso

Una vez creado `.env.local`, ejecuta los siguientes comandos en orden desde PowerShell:

### Paso 1: Instalar dependencias
Usa `npm ci` para instalar las versiones exactas bloqueadas en [`package-lock.json`](file:///c:/Users/USER/Desktop/PezCode/package-lock.json):
```powershell
npm ci
```

### Paso 2: Ejecutar pruebas unitarias (Vitest)
Verifica que las pruebas de calculadoras ([`lib/calculatorUtils.test.ts`](file:///c:/Users/USER/Desktop/PezCode/lib/calculatorUtils.test.ts)) pasen correctamente:
```powershell
npm run test -- --run
```

### Paso 3: Ejecutar el linter (ESLint)
Verifica la calidad estática del código:
```powershell
npm run lint
```

### Paso 4: Probar el servidor de desarrollo local
Inicia el entorno de desarrollo:
```powershell
npm run dev
```
- Abre `http://localhost:3000` en tu navegador.
- **Prueba de conexión a Supabase en cliente:** Verifica que en la página de inicio cargue la tarjeta **"Especie Destacada"** ([`components/FishOfTheDayCard.tsx`](file:///c:/Users/USER/Desktop/PezCode/components/FishOfTheDayCard.tsx)). Si carga una especie con su imagen y nombre científico, la conexión desde el navegador hacia Supabase funciona correctamente.
- **Prueba del Buscador:** Entra a `http://localhost:3000/buscador` y filtra por categoría o dificultad.

### Paso 5: Probar la compilación estática de producción (`output: 'export'`)
Detén el servidor de desarrollo (`Ctrl + C`) y ejecuta:
```powershell
npm run build
```
- **¿Qué valida este comando?**
  - Conecta con Supabase en tiempo de compilación (Build-Time SSG).
  - Ejecuta `generateStaticParams()` en [`app/atlas/[fishId]/page.tsx`](file:///c:/Users/USER/Desktop/PezCode/app/atlas/%5BfishId%5D/page.tsx#L28-L33) para generar una página HTML estática por cada pez de la tabla `fish` (67 especies).
  - Genera `out/sitemap.xml` incluyendo dinámicamente todas las especies desde Supabase ([`app/sitemap.ts`](file:///c:/Users/USER/Desktop/PezCode/app/sitemap.ts#L12)).
  - Genera el directorio estático final `out/` listo para desplegar.

---

## 6. Configuración de Secretos en GitHub Actions (CI/CD)

El workflow [`.github/workflows/ci.yml`](file:///c:/Users/USER/Desktop/PezCode/.github/workflows/ci.yml#L35-L37) requiere las mismas dos variables durante el paso `Build application`:

```yaml
      - name: Build application
        env:
          NEXT_PUBLIC_SUPABASE_URL: ${{ secrets.NEXT_PUBLIC_SUPABASE_URL }}
          NEXT_PUBLIC_SUPABASE_ANON_KEY: ${{ secrets.NEXT_PUBLIC_SUPABASE_ANON_KEY }}
        run: npm run build
```

Para configurarlo en GitHub:
1. Ve a tu repositorio en GitHub -> **Settings** -> **Secrets and variables** -> **Actions**.
2. Haz clic en **New repository secret**.
3. Crea `NEXT_PUBLIC_SUPABASE_URL` con la URL de tu proyecto Supabase.
4. Crea `NEXT_PUBLIC_SUPABASE_ANON_KEY` con la clave `anon` `public` de Supabase.

---

## 7. Otros Servicios Externos Conectados (Sin Variables en `.env.local` Actualmente)

Durante la inspección del código se identificaron otros tres servicios externos cuyos identificadores están **hardcodeados** directamente en el código fuente (no requieren entradas en `.env.local` para funcionar hoy, pero debes conocerlos para administrarlos):

| Servicio | Identificador en Código | Ubicación Exacta | Propósito |
| :--- | :--- | :--- | :--- |
| **Cloudinary** | Cloud Name: `duzblxx5e` | [`lib/cloudinaryLoader.ts:16`](file:///c:/Users/USER/Desktop/PezCode/lib/cloudinaryLoader.ts#L16)<br>[`components/DynamicFishHero.tsx:28`](file:///c:/Users/USER/Desktop/PezCode/components/DynamicFishHero.tsx#L28)<br>[`scripts/fish-data-backup.json`](file:///c:/Users/USER/Desktop/PezCode/scripts/fish-data-backup.json) | Alojamiento y transformación de imágenes (`f_auto,q_auto`) de las 67 especies de peces. |
| **Google AdSense** | Publisher ID: `ca-pub-3749149522926362` | [`app/layout.tsx:59,72,76`](file:///c:/Users/USER/Desktop/PezCode/app/layout.tsx#L59)<br>[`components/GoogleAdSense.tsx:17`](file:///c:/Users/USER/Desktop/PezCode/components/GoogleAdSense.tsx#L17)<br>[`public/ads.txt:1`](file:///c:/Users/USER/Desktop/PezCode/public/ads.txt#L1) | Monetización mediante anuncios publicitarios. |
| **Google Analytics 4** | Measurement ID: `G-F3C6E8XRP0` | [`components/GoogleAnalyticsScript.tsx:11,22`](file:///c:/Users/USER/Desktop/PezCode/components/GoogleAnalyticsScript.tsx#L11) | Analítica de tráfico web. |

---

## 8. Errores Comunes y Solución de Problemas (Troubleshooting)

| Error / Síntoma | Causa Raíz Exacta | Solución |
| :--- | :--- | :--- |
| `Error: Faltan las variables de entorno de Supabase en .env.local` | El archivo `.env.local` no existe en la raíz, está mal nombrado (ej. `.env.local.txt`), o las variables no tienen el nombre exacto `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY`. | Verifica que el archivo esté en `c:\Users\USER\Desktop\PezCode\.env.local` y reinicia el servidor `npm run dev`. |
| `npm run build` termina o falla en `/atlas/[fishId]` diciendo que `generateStaticParams` devolvió un arreglo vacío o error de red | `NEXT_PUBLIC_SUPABASE_URL` es incorrecta, el proyecto de Supabase está **pausado** (común en el plan gratuito de Supabase tras 7 días de inactividad), o la tabla `fish` está vacía. Como [`lib/fishService.ts:10-12`](file:///c:/Users/USER/Desktop/PezCode/lib/fishService.ts#L10-L12) captura el error y devuelve `[]`, `generateStaticParams()` recibe 0 rutas. | Entra a [https://supabase.com/dashboard](https://supabase.com/dashboard), verifica si el proyecto está en estado *Paused* y haz clic en **Restore project**. |
| Al enviar una experiencia en `/atlas/[fishId]` aparece: `Hubo un problema al enviar tu experiencia` | La tabla `experiences` no existe en Supabase o su política RLS bloquea `INSERT` para el rol `anon`. | Ejecuta el bloque SQL de creación de la tabla `experiences` y sus políticas RLS incluido en la Sección 3.2 de esta guía. |
| `npx tsx scripts/seed-varieties.ts` falla con error de variables | [`scripts/seed-varieties.ts:5`](file:///c:/Users/USER/Desktop/PezCode/scripts/seed-varieties.ts#L5) usa `dotenv.config({ path: '.env.local' })`, mientras que [`scripts/seed-fish.ts`](file:///c:/Users/USER/Desktop/PezCode/scripts/seed-fish.ts#L19-L25) y [`scripts/export-fish.ts`](file:///c:/Users/USER/Desktop/PezCode/scripts/export-fish.ts#L12-L18) parsean `.env.local` manualmente con `fs.readFileSync`. | Asegúrate de ejecutar siempre los scripts situándote en el directorio raíz `c:\Users\USER\Desktop\PezCode`. |

---

## 9. Checklist de Verificación de Configuración

- [ ] Node.js v20 LTS instalado y disponible en `PATH`.
- [ ] Proyecto en Supabase activo (no pausado).
- [ ] Tablas `fish` y `experiences` creadas en Supabase con RLS habilitado (**SELECT** público en `fish`; **SELECT** de aprobados e **INSERT** con `approved = false` en `experiences`).
- [ ] Permisos de escritura (`INSERT`/`UPDATE`/`DELETE`) revocados para el rol `anon` en la tabla `fish`.
- [ ] Archivo `.env.local` creado en la raíz con `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
- [ ] `npm ci` ejecutado sin errores.
- [ ] `npm run test -- --run` pasa los tests unitarios.
- [ ] `npm run lint` se ejecuta sin errores fatales.
- [ ] `npm run build` genera todas las páginas de `/atlas/[fishId]` dentro de la carpeta `out/`.
- [ ] Secretos `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY` configurados en GitHub Actions.

