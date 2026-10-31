# CONTEXTO MAESTRO PARA CHATGPT — PEZCODE

> **Propósito de este documento:** Este archivo es un paquete de transferencia técnica autocontenido. Si compartes este documento con otro ingeniero de software senior o con otra instancia de IA (como ChatGPT o Claude), tendrá todo el contexto arquitectónico, estructura de archivos, modelo de base de datos, contratos de datos, variables de entorno, bugs conocidos y reglas del sistema necesarios para desarrollar, depurar y evolucionar **PezCode** sin necesidad de adivinar nada.

---

## A. Descripción Ejecutiva del Sistema

- **Nombre del Proyecto:** PezCode (`pezcode` en [`package.json`](file:///c:/Users/USER/Desktop/PezCode/package.json#L2))
- **URL de Producción:** `https://pezcode.me/`
- **Propósito:** Plataforma web en español especializada en acuariofilia tropical y de agua fría, enfocada en la educación científica, bienestar animal e ingeniería acuícola.
- **Módulos Funcionales Activos:**
  1. **Atlas de Especies (`/atlas` y `/atlas/[fishId]`):** Catálogo de **67 especies** almacenadas en Supabase (PostgreSQL), clasificadas en **15 categorías**, con parámetros físico-químicos (temperatura, pH, GH), compatibilidad, consejos de ingeniería acuícola, ficha imprimible y formulario de experiencias comunitarias moderadas.
  2. **Buscador Interactivo (`/buscador`):** Filtrado en cliente por texto, dificultad (`Fácil`, `Media`, `Alta`) y categoría.
  3. **Simulador de Compatibilidad (`/compatibilidad`):** Herramienta interactiva que cruza hasta 5 especies del catálogo y calcula intersección matemática de rangos de temperatura, pH y GH, litraje mínimo y alertas de agresión interespecífica (ej. Betta, Goldfish vs tropicales, escalares vs tetras pequeños).
  4. **Calculadoras de Ingeniería Acuícola (`/calculadoras`):** 6 calculadoras interactivas en cliente: (1) Volumen y peso estructural, (2) Iluminación por nivel de plantas (lúmenes), (3) Calentador (Watts según $\Delta T$), (4) Filtración (caudal L/h y volumen de material biológico), (5) Capacidad de población / Carga biológica, y (6) Costo eléctrico mensual/anual.
  5. **Centro de Conocimiento (`/aprende` y `/aprende/[articleId]`):** 13 guías extensas almacenadas estáticamente en [`app/aprende/articlesData.ts`](file:///c:/Users/USER/Desktop/PezCode/app/aprende/articlesData.ts).
  6. **Diagnóstico Rápido (`/diagnostico`):** Árbol interactivo de síntomas (boqueo en superficie, punto blanco/Ich, hidropesía, podredumbre de aletas, etc.) con planes de acción paso a paso.
  7. **Glosario Técnico (`/glosario`):** Diccionario interactivo de **87 términos** técnicos y químicos de acuariofilia.
  8. **Trucos y Ahorro (`/trucos-y-ahorro`) y FAQ (`/faq`).**

---

## B. Stack Tecnológico Verificado

| Capa | Tecnología | Versión Exacta (`package.json` / `package-lock.json`) |
| :--- | :--- | :--- |
| **Framework Web** | Next.js (App Router) | `16.1.6` |
| **Librería UI** | React / React DOM | `19.2.1` |
| **Modo de Compilación** | Static Export (`output: 'export'`, `images: { unoptimized: true }`) | Configurado en [`next.config.ts:4-7`](file:///c:/Users/USER/Desktop/PezCode/next.config.ts#L4-L7) |
| **Lenguaje** | TypeScript (`strict: true`, target `ES2017`) | `^5.9.3` (`5.9.3` en lockfile) |
| **Estilos** | Tailwind CSS v4 + `@tailwindcss/postcss` | `^4` (`4.1.18` en lockfile) |
| **Iconografía** | `lucide-react` | `^0.562.0` |
| **Base de Datos / BaaS** | Supabase (`@supabase/supabase-js`) | `^2.90.1` |
| **CDN de Imágenes** | Cloudinary (`res.cloudinary.com/duzblxx5e/...`) | Cloud name: `duzblxx5e` |
| **Testing** | Vitest + React Testing Library + JSDOM | `vitest@^4.0.16`, `@testing-library/react@^16.3.1` |
| **CI/CD** | GitHub Actions (`.github/workflows/ci.yml`) | Node.js `20` (`npm ci` -> `lint` -> `test` -> `build`) |
| **Analítica y Monetización** | Google Analytics 4 (`G-F3C6E8XRP0`) + Google AdSense (`ca-pub-3749149522926362`) | Integrados en [`app/layout.tsx`](file:///c:/Users/USER/Desktop/PezCode/app/layout.tsx) |

> **Nota crítica sobre documentación previa (`AGENTS.md`):** El archivo [`AGENTS.md`](file:///c:/Users/USER/Desktop/PezCode/AGENTS.md) de la raíz está desactualizado en dos puntos: dice que hay 12 especies en `app/atlas/fishData.ts` (en realidad hoy hay **67 especies en Supabase** y `fishData.ts` solo exporta la interfaz TypeScript `Fish`) y menciona Next.js `16.0.10` (el proyecto usa `16.1.6`).

---

## C. Arquitectura de Renderizado y Flujo de Datos

PezCode opera bajo un modelo **Híbrido SSG + CSR sobre Supabase**:

1. **En Tiempo de Compilación (`npm run build` — Node.js):**
   - Next.js ejecuta los Server Components asíncronos [`app/atlas/page.tsx`](file:///c:/Users/USER/Desktop/PezCode/app/atlas/page.tsx), [`app/atlas/[fishId]/page.tsx`](file:///c:/Users/USER/Desktop/PezCode/app/atlas/%5BfishId%5D/page.tsx) (`generateStaticParams`, `generateMetadata` y la página) y [`app/sitemap.ts`](file:///c:/Users/USER/Desktop/PezCode/app/sitemap.ts).
   - Estos archivos importan [`lib/fishService.ts`](file:///c:/Users/USER/Desktop/PezCode/lib/fishService.ts), que usa [`lib/supabase.ts`](file:///c:/Users/USER/Desktop/PezCode/lib/supabase.ts) para consultar la tabla `fish` en Supabase y generar archivos HTML 100% estáticos en la carpeta `out/`.
2. **En Tiempo de Ejecución (`Runtime` — Navegador del Usuario):**
   - Varios Client Components (`'use client'`) importan [`lib/fishService.ts`](file:///c:/Users/USER/Desktop/PezCode/lib/fishService.ts) o [`lib/experienceService.ts`](file:///c:/Users/USER/Desktop/PezCode/lib/experienceService.ts) y consultan Supabase directamente desde el navegador usando `NEXT_PUBLIC_SUPABASE_ANON_KEY`:
     - [`components/FishOfTheDayCard.tsx`](file:///c:/Users/USER/Desktop/PezCode/components/FishOfTheDayCard.tsx): Llama a `getAllFish()` en un `useEffect` para elegir la "Especie del Día" y se la pasa a [`components/DynamicFishHero.tsx`](file:///c:/Users/USER/Desktop/PezCode/components/DynamicFishHero.tsx).
     - [`app/buscador/BuscadorContent.tsx`](file:///c:/Users/USER/Desktop/PezCode/app/buscador/BuscadorContent.tsx): Llama a `getAllFish()` para filtrar especies en vivo.
     - [`components/CompatibilityTool.tsx`](file:///c:/Users/USER/Desktop/PezCode/components/CompatibilityTool.tsx): Llama a `getAllFish()` para poblar el selector del simulador.
     - [`components/ExperienceForm.tsx`](file:///c:/Users/USER/Desktop/PezCode/components/ExperienceForm.tsx): Llama a `getApprovedExperiences(fishId)` para mostrar comentarios aprobados y a `submitExperience(...)` para insertar nuevas experiencias (`approved: false`).

---

## D. Mapa Completo de Archivos Clave del Proyecto

### 1. Configuración Raíz
- [`package.json`](file:///c:/Users/USER/Desktop/PezCode/package.json): Scripts `dev` (`next dev`), `build` (`next build`), `start` (`next start`), `lint` (`eslint`), `test` (`vitest`).
- [`next.config.ts`](file:///c:/Users/USER/Desktop/PezCode/next.config.ts): Configura `output: 'export'` e `images: { unoptimized: true }`.
- [`tsconfig.json`](file:///c:/Users/USER/Desktop/PezCode/tsconfig.json): Alias `@/*` apuntando a la raíz `./*`.

### 2. Capa de Datos y Utilidades (`lib/`)
- [`lib/supabase.ts`](file:///c:/Users/USER/Desktop/PezCode/lib/supabase.ts): Crea y exporta el cliente `supabase`. **Lanza un `Error` inmediato si `NEXT_PUBLIC_SUPABASE_URL` o `NEXT_PUBLIC_SUPABASE_ANON_KEY` no están definidos.**
- [`lib/fishService.ts`](file:///c:/Users/USER/Desktop/PezCode/lib/fishService.ts):
  - `getAllFish(): Promise<Fish[]>` — Consulta `SELECT * FROM fish ORDER BY title ASC`.
  - `getFishById(id: string): Promise<Fish | null>` — Consulta `SELECT * FROM fish WHERE id = $1 SINGLE`.
  - `getFishByCategory(category: string): Promise<Fish[]>` — Consulta por categoría.
  - `mapDbFishToFish(dbFish: DbFish): Fish` — Convierte `engineer_tip` -> `engineerTip` y `long_description` -> `longDescription`.
- [`lib/experienceService.ts`](file:///c:/Users/USER/Desktop/PezCode/lib/experienceService.ts):
  - `getApprovedExperiences(fishId: string): Promise<Experience[]>` — Consulta `experiences` donde `fish_id = fishId` y `approved = true`, límite 20.
  - `submitExperience(exp: NewExperience): Promise<{ success: boolean; error?: string }>` — Inserta en `experiences` con `approved: false`.
- [`lib/calculatorUtils.ts`](file:///c:/Users/USER/Desktop/PezCode/lib/calculatorUtils.ts): Funciones puras `calculateVolume(length, width, height)`, `calculateHeaterWatts(liters, tempDiff)`, `calculateFilterFlow(liters)` y `calculateBioLoad(currentLiters, fishCounts)`.

### 3. Modelos de Datos e Interfaces TypeScript
Interfaz `Fish` en [`app/atlas/fishData.ts:4-32`](file:///c:/Users/USER/Desktop/PezCode/app/atlas/fishData.ts#L4-L32):
```ts
export interface Fish {
  id: string;
  title: string;
  scientific: string;
  origin: string;
  popularity: string;
  params: {
    temp: string; // Ej: "22 - 26°C"
    ph: string;   // Ej: "6.0 - 7.0"
    gh: string;   // Ej: "2 - 10 dGH"
  };
  aquarium: string; // Ej: "Mínimo 60 Litros (Grupo de 8+)"
  behavior: string;
  compatibility: string;
  engineerTip: string; // En BD: engineer_tip
  citation?: {
    text: string;
    author: string;
    year: string;
    url?: string;
  };
  longDescription?: string; // En BD: long_description
  habitat?: string;
  feeding?: string;
  difficulty?: 'Fácil' | 'Media' | 'Alta';
  category?: string;
  image?: string;
}
```

Las **15 categorías reales** presentes en [`scripts/fish-data-backup.json`](file:///c:/Users/USER/Desktop/PezCode/scripts/fish-data-backup.json) (67 especies en total) son:
- `Tetras` (11), `Loricáridos` (9), `Cíclidos` (8), `Agua Fría` (8), `Vivíparos` (6), `Siluriformes` (5), `Ciprínidos` (5), `Laberíntidos` (4), `Invertebrados` (4), `Killis` (2), `Arcoíris` (1), `Anfibios` (1), `Gobios` (1), `Peces Globo` (1), y 1 registro (`zorro-volador-siames`) con `category: ""`.

---

## E. Variables de Entorno Requeridas

El archivo `.env.local` en la raíz del proyecto requiere obligatoriamente:
```env
NEXT_PUBLIC_SUPABASE_URL=REEMPLAZAR_CON_TU_VALOR
NEXT_PUBLIC_SUPABASE_ANON_KEY=REEMPLAZAR_CON_TU_VALOR
```
Si vas a ejecutar los scripts de escritura [`scripts/seed-fish.ts`](file:///c:/Users/USER/Desktop/PezCode/scripts/seed-fish.ts) o [`scripts/seed-varieties.ts`](file:///c:/Users/USER/Desktop/PezCode/scripts/seed-varieties.ts), debes refactorizarlos para usar `SUPABASE_SERVICE_ROLE_KEY` (privada) en lugar de `NEXT_PUBLIC_SUPABASE_ANON_KEY`.

---

## F. Lista de Bugs Confirmados y Deuda Técnica Actual

Cuando trabajes sobre PezCode, ten en cuenta estos problemas verificados en el código actual:

1. **Bug de Categorías en Fichas del Atlas ([`app/atlas/[fishId]/page.tsx:227-235,466,530,561`](file:///c:/Users/USER/Desktop/PezCode/app/atlas/%5BfishId%5D/page.tsx#L227-L235)):**
   - El objeto `guideMap` compara contra nombres en singular (`'Tetra'`, `'Loricárido'`, `'Vivíparo'`, `'Cíclido'`, `'Corydoras'`), pero en la base de datos están en plural (`'Tetras'`, `'Loricáridos'`, `'Vivíparos'`, `'Cíclidos'`, `'Siluriformes'`). Por eso nunca se renderiza el banner de enlace a las Guías Maestras.
   - Igualmente, las líneas 466, 530 y 561 comparan contra `'Corydoras'`, `'Goldfish'` y `'Killifish'`, mientras que en la BD son `'Siluriformes'`, `'Agua Fría'` y `'Killis'`.
2. **Enlaces Rotos en Calculadoras ([`app/calculadoras/CalculadorasContent.tsx:580,925`](file:///c:/Users/USER/Desktop/PezCode/app/calculadoras/CalculadorasContent.tsx#L580)):**
   - Enlaza a `/aprende/guia-acuario-plantado` (el slug real en `articlesData.ts` es `/aprende/plantado`) y a `/aprende/ciclo-del-nitrogeno` (el slug real es `/aprende/ciclado`).
3. **Query Params Ignorados (`useSearchParams` ausente):**
   - `/buscador?q=...`, `/glosario?search=...` y `/calculadoras?tab=...` no leen los query params de la URL.
4. **Doble Carga de Google AdSense:**
   - [`app/layout.tsx`](file:///c:/Users/USER/Desktop/PezCode/app/layout.tsx) inyecta `adsbygoogle.js` en la línea 75 y vuelve a inyectarlo mediante `<GoogleAdSense />` en la línea 88.
5. **Conflicto de `robots.txt`:**
   - Existen simultáneamente [`public/robots.txt`](file:///c:/Users/USER/Desktop/PezCode/public/robots.txt) y [`app/robots.ts`](file:///c:/Users/USER/Desktop/PezCode/app/robots.ts).
6. **Archivos Huérfanos (Código Muerto que no se importa en ningún lado):**
   - `components/AdContainer.tsx`, `components/AquariumAdsBanner.tsx`, `components/BettaHero.tsx`, `components/ExperienceFormDemo.tsx`, `components/FishSuitabilityChecklist.tsx`, `components/LearnSystem.tsx`, `components/ScientificCitation.tsx`, `app/sobre-nosotros/SobreNosotrosContent.tsx`, `lib/cloudinaryLoader.ts`, `lib/interlinking.tsx`.

---

## G. Reglas para Futuras Modificaciones en PezCode

1. **Compatibilidad con `output: 'export'`:**
   - Mientras `next.config.ts` mantenga `output: 'export'`, **no** puedes usar Server Actions, API Routes dinámicas, `headers()`, `cookies()`, ni rutas dinámicas `[param]` sin su correspondiente `generateStaticParams()`.
   - Si agregas `useSearchParams()` en un Client Component (como `BuscadorContent`, `GlosarioContent` o `CalculadorasContent`), **debes** envolver el componente en `<Suspense fallback={...}>` en su `page.tsx` padre, o `npm run build` fallará con el error `Missing Suspense boundary with useSearchParams`.
2. **Seguridad en Supabase:**
   - Nunca expongas `SUPABASE_SERVICE_ROLE_KEY` con el prefijo `NEXT_PUBLIC_`.
   - Toda validación de escritura de usuarios anónimos debe estar respaldada por políticas RLS (`WITH CHECK`) en PostgreSQL.

