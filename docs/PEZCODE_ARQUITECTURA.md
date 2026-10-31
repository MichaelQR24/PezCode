# Arquitectura del Sistema — PezCode

Este documento describe la arquitectura real de **PezCode** (`https://pezcode.me/`), verificada directamente sobre el código fuente del repositorio. Incluye la estructura de directorios, patrones de renderizado, flujo de datos híbrido (Build-Time SSG + Client-Side BaaS), modelo de base de datos, integraciones externas y limitaciones arquitectónicas actuales.

---

## 1. Visión General y Patrón Arquitectónico

- **Patrón Principal:** Aplicación Web Híbrida basada en **Static Site Generation (`output: 'export'`) con Next.js 16 App Router** combinada con consumo directo **Client-Side Backend-as-a-Service (Supabase)** desde el navegador (**CONFIRMADO** en [`next.config.ts:4`](file:///c:/Users/USER/Desktop/PezCode/next.config.ts#L4) y [`lib/supabase.ts:10`](file:///c:/Users/USER/Desktop/PezCode/lib/supabase.ts#L10)).
- **Backend Propio:** **Inexistente** (**CONFIRMADO**). No existen rutas API de Next.js (`app/api/`), ni Server Actions (`'use server'`), ni `middleware.ts`. Toda la persistencia delega en **Supabase (PostgreSQL)** a través de `@supabase/supabase-js`.
- **Entrega de Activos Multimedia:** Las imágenes de las especies se sirven desde **Cloudinary** (`res.cloudinary.com/duzblxx5e/...`) con optimización en URL (`f_auto,q_auto`), dado que el optimizador nativo de imágenes de Next.js está desactivado (`images: { unoptimized: true }` en [`next.config.ts:5-7`](file:///c:/Users/USER/Desktop/PezCode/next.config.ts#L5-L7) por requisito de `output: 'export'`).

---

## 2. Diagrama de Arquitectura General

```mermaid
flowchart TB
    subgraph BuildTime["Tiempo de Compilación (CI/CD o Local: npm run build)"]
        NextBuild["Next.js 16 Static Builder (output: export)"]
        StaticData["Datos Estáticos en Repo\n- app/aprende/articlesData.ts (13 guías)\n- app/glosario/GlosarioContent.tsx (87 términos)\n- app/diagnostico/DiagnosticoContent.tsx"]
        NextBuild -->|"Lee en local"| StaticData
    end

    subgraph ExternalServices["Servicios Externos y Cloud"]
        Supabase[("Supabase PostgreSQL\nTablas: fish (67), experiences")]
        Cloudinary["Cloudinary CDN\n(duzblxx5e)"]
        GA4["Google Analytics 4\n(G-F3C6E8XRP0)"]
        AdSense["Google AdSense\n(ca-pub-3749149522926362)"]
    end

    subgraph StaticHosting["Hosting Estático (Carpeta out/)"]
        HTMLBundle["Archivos HTML / CSS / JS Estáticos\n+ sitemap.xml + robots.txt + ads.txt"]
    end

    subgraph Browser["Navegador del Usuario (Tiempo de Ejecución CSR)"]
        ClientPages["Páginas Estáticas Hidratadas\n(/, /atlas, /atlas/[fishId], /aprende, /calculadoras)"]
        DynamicWidgets["Componentes Dinámicos Client-Side\n- FishOfTheDayCard / DynamicFishHero\n- BuscadorContent (/buscador)\n- CompatibilityTool (/compatibilidad)\n- ExperienceForm (moderación y comentarios)"]
    end

    NextBuild -->|"1. Fetch SSG (getAllFish, getFishById)\npara /atlas, /atlas/[fishId] y /sitemap.xml"| Supabase
    NextBuild -->|"2. Genera carpeta out/"| HTMLBundle
    HTMLBundle -->|"3. Sirve HTML/JS"| Browser
    ClientPages --> DynamicWidgets
    DynamicWidgets -->|"4. Consultas REST directas (anon key)\nSELECT fish / SELECT & INSERT experiences"| Supabase
    Browser -->|"5. Carga imágenes optimizadas (f_auto,q_auto)"| Cloudinary
    Browser -->|"6. Telemetría y Anuncios"| GA4
    Browser -->|"6. Telemetría y Anuncios"| AdSense
```

---

## 3. Estructura Real del Repositorio y Responsabilidades por Capa

```text
c:\Users\USER\Desktop\PezCode\
├── .github/workflows/
│   └── ci.yml                  # Pipeline CI: npm ci -> lint -> test -> build (Node 20)
├── app/                        # Capa de Enrutamiento y Páginas (Next.js App Router)
│   ├── layout.tsx              # Layout raíz, fuentes Geist, Navbar, Footer, Schemas, GA4, AdSense
│   ├── page.tsx                # Home (Hero dinámico, buscador rápido, categorías, guías)
│   ├── error.tsx               # Boundary de error global ('use client')
│   ├── loading.tsx             # Skeleton de carga global
│   ├── globals.css             # Estilos Tailwind v4, variables CSS y utilidades custom
│   ├── robots.ts               # Generador dinámico de robots.txt (en conflicto con public/robots.txt)
│   ├── sitemap.ts              # Generador dinámico de sitemap.xml (consulta Supabase en build)
│   ├── aprende/                # Centro de Conocimiento (13 artículos en articlesData.ts)
│   ├── atlas/                  # Catálogo general y fichas dinámicas [fishId] desde Supabase
│   ├── buscador/               # Buscador interactivo CSR con filtros
│   ├── calculadoras/           # 6 calculadoras técnicas interactivas (CSR)
│   ├── compatibilidad/         # Simulador de compatibilidad entre hasta 5 especies (CSR)
│   ├── contacto/               # Información de contacto por email y FAQ rápidas
│   ├── cookies/                # Política de cookies
│   ├── diagnostico/            # Árbol de decisión interactivo de síntomas y emergencias
│   ├── faq/                    # Preguntas frecuentes con Schema FAQPage
│   ├── glosario/               # Diccionario de 87 términos acuícolas con buscador CSR
│   ├── privacidad/             # Política de privacidad
│   ├── seguridad/              # Descargo de responsabilidad biológica y eléctrica
│   ├── sobre-nosotros/         # Misión del proyecto (contiene archivo duplicado sin usar)
│   ├── terminos/               # Términos de servicio
│   └── trucos-y-ahorro/        # Guías de ahorro e ingeniería DIY
├── components/                 # Capa de Componentes UI y Widgets de Dominio (22 archivos)
├── lib/                        # Capa de Servicios de Datos y Utilidades de Dominio
│   ├── supabase.ts             # Instancia singleton del cliente Supabase
│   ├── fishService.ts          # Mapeador DbFish -> Fish y consultas a tabla 'fish'
│   ├── experienceService.ts    # Consultas y creación de registros en tabla 'experiences'
│   ├── calculatorUtils.ts      # Fórmulas puras de cálculo acuícola
│   ├── calculatorUtils.test.ts # Suite de pruebas unitarias Vitest (3 tests)
│   ├── cloudinaryLoader.ts     # Loader de Cloudinary (actualmente NO importado)
│   └── interlinking.tsx        # Utilidad de auto-enlazado al glosario (actualmente NO importada)
├── public/                     # Activos estáticos (ads.txt, robots.txt, logo.png, íconos)
└── scripts/                    # Scripts CLI de mantenimiento de base de datos
    ├── export-fish.ts          # Exporta la tabla 'fish' de Supabase a JSON local
    ├── seed-fish.ts            # Inserta/actualiza (upsert) especies en Supabase
    ├── seed-varieties.ts       # Inserta variedades específicas de Carassius/Goldfish
    └── fish-data-backup.json   # Backup completo de las 67 especies (202 KB)
```

---

## 4. Diagrama de Componentes y Relación de Uso Real

El siguiente diagrama distingue entre los componentes activos en producción y los **7 componentes huérfanos/no utilizados** detectados durante la auditoría:

```mermaid
flowchart LR
    subgraph RootLayout["app/layout.tsx"]
        Navbar["Navbar.tsx"]
        WaterBg["WaterBackground.tsx"]
        OrgSchema["OrganizationSchema.tsx"]
        WebSchema["WebSiteSchema.tsx"]
        GAScript["GoogleAnalyticsScript.tsx"]
        AdSenseComp["GoogleAdSense.tsx"]
        CookieBanner["CookieBanner.tsx"]
    end

    subgraph ActivePages["Páginas Principales Activas"]
        HomePage["app/page.tsx"]
        AtlasDetail["app/atlas/[fishId]/page.tsx"]
        AprendeDetail["app/aprende/[articleId]/page.tsx"]
        CompatPage["app/compatibilidad/page.tsx"]
        FAQPage["app/faq/page.tsx"]
    end

    subgraph ActiveComponents["Componentes Activos"]
        FishDay["FishOfTheDayCard.tsx"]
        DynHero["DynamicFishHero.tsx"]
        WaveSep["WaveSeparator.tsx"]
        Breadcrumbs["Breadcrumbs.tsx"]
        ExpForm["ExperienceForm.tsx"]
        ArtAuthor["ArticleAuthor.tsx"]
        MoreArt["MoreArticles.tsx"]
        CompatTool["CompatibilityTool.tsx"]
        FAQComp["FAQComponent.tsx"]
    end

    subgraph DeadComponents["Componentes Huérfanos (Código Muerto Confirmado)"]
        AdCont["AdContainer.tsx"]
        AqBanner["AquariumAdsBanner.tsx"]
        BettaHero["BettaHero.tsx"]
        ExpDemo["ExperienceFormDemo.tsx"]
        SuitCheck["FishSuitabilityChecklist.tsx"]
        LearnSys["LearnSystem.tsx"]
        SciCit["ScientificCitation.tsx"]
    end

    RootLayout --> Navbar & WaterBg & OrgSchema & WebSchema & GAScript & AdSenseComp & CookieBanner
    HomePage --> FishDay & WaveSep
    FishDay --> DynHero
    AtlasDetail --> Breadcrumbs & ExpForm & ArtAuthor
    AprendeDetail --> Breadcrumbs & MoreArt & ArtAuthor
    CompatPage --> Breadcrumbs & CompatTool
    FAQPage --> Breadcrumbs & FAQComp
    LearnSys -.->|"Único importador"| SciCit
```

---

## 5. Flujo de Datos Híbrido: Build-Time (SSG) vs. Runtime (CSR)

Uno de los aspectos arquitectónicos más importantes de PezCode es que **consulta las mismas tablas de Supabase tanto en tiempo de compilación (Node.js) como en tiempo de ejecución (Navegador)** usando el mismo servicio [`lib/fishService.ts`](file:///c:/Users/USER/Desktop/PezCode/lib/fishService.ts).

```mermaid
sequenceDiagram
    autonumber
    participant CI as Build Server (npm run build)
    participant SB as Supabase PostgreSQL
    participant CDN as Hosting Estático (out/)
    participant User as Navegador del Usuario

    Note over CI,SB: FASE 1: Generación Estática (Build-Time SSG)
    CI->>SB: getAllFish() desde app/sitemap.ts y app/atlas/page.tsx
    SB-->>CI: 67 registros de tabla 'fish'
    CI->>SB: generateStaticParams() -> getAllFish() en app/atlas/[fishId]/page.tsx
    loop Por cada una de las 67 especies (generateMetadata + Page)
        CI->>SB: getFishById(fishId) + getAllFish()
        SB-->>CI: Datos de la especie + lista completa para peces relacionados
    end
    CI->>CDN: Exporta HTML estático pre-renderizado en carpeta out/

    Note over CDN,User: FASE 2: Navegación del Usuario (Runtime CSR)
    User->>CDN: Solicita https://pezcode.me/ (Home)
    CDN-->>User: Entrega index.html estático
    User->>SB: FishOfTheDayCard.tsx llama getAllFish() desde el navegador
    SB-->>User: Devuelve las 67 especies completas (JSON) para elegir 1 según día del año
    User->>CDN: Navega a /atlas/tetra-neon
    CDN-->>User: Entrega HTML estático de la ficha (datos del pez ya incrustados en HTML)
    User->>SB: ExperienceForm.tsx llama getApprovedExperiences('tetra-neon')
    SB-->>User: Devuelve experiencias aprobadas en tiempo real
    User->>SB: Usuario envía formulario -> submitExperience() (INSERT con approved: false)
    SB-->>User: HTTP 201 Created (pendiente de moderación)
```

---

## 6. Modelo de Datos y Esquema de Base de Datos (Supabase)

Aunque el repositorio no incluye una carpeta `supabase/migrations/`, el esquema exacto de PostgreSQL se reconstruye con total precisión a partir de [`lib/fishService.ts`](file:///c:/Users/USER/Desktop/PezCode/lib/fishService.ts#L62-L89), [`lib/experienceService.ts`](file:///c:/Users/USER/Desktop/PezCode/lib/experienceService.ts#L6-L17) y [`scripts/fish-data-backup.json`](file:///c:/Users/USER/Desktop/PezCode/scripts/fish-data-backup.json).

```mermaid
erDiagram
    FISH ||--o{ EXPERIENCES : "tiene (fish_id -> id)"

    FISH {
        text id PK "Slug único (ej. 'tetra-neon')"
        text title "Nombre común"
        text scientific "Nombre científico"
        text origin "Origen geográfico"
        text popularity "Resumen de popularidad"
        jsonb params "Objeto { temp, ph, gh }"
        text aquarium "Requisitos de acuario y litraje"
        text behavior "Temperamento y comportamiento"
        text compatibility "Compatibilidad interespecífica"
        text engineer_tip "Consejo de ingeniería acuícola"
        jsonb citation "Opcional { text, author, year, url }"
        text long_description "Descripción extensa"
        text habitat "Biotopo natural"
        text feeding "Dieta y alimentación"
        text difficulty "Enum: 'Fácil' | 'Media' | 'Alta'"
        text category "Categoría taxonómica/funcional (15 categorías)"
        text image "URL de Cloudinary"
    }

    EXPERIENCES {
        bigint id PK "Autoincremental"
        text fish_id FK "Referencia al slug en fish.id"
        text nickname "Apodo del acuarista (máx 40 chars)"
        text years_exp "Novato (<1 año) | Intermedio (1-3 años) | Experto (+3 años)"
        integer liters "Litraje del acuario"
        text difficulty "Fácil | Moderado | Difícil"
        text content "Relato de experiencia (10 a 400 chars)"
        integer rating "Calificación 1 a 5"
        boolean approved "Estado de moderación (default false)"
        timestamptz created_at "Fecha de creación"
    }
```

### Transformación de Datos (`DbFish` -> `Fish`)
En [`lib/fishService.ts:94-114`](file:///c:/Users/USER/Desktop/PezCode/lib/fishService.ts#L94-L114), la función `mapDbFishToFish` actúa como capa anticorrupción (Data Mapper), convirtiendo las columnas `snake_case` de PostgreSQL (`engineer_tip`, `long_description`) a las propiedades `camelCase` de la interfaz TypeScript `Fish` (`engineerTip`, `longDescription`) definida en [`app/atlas/fishData.ts`](file:///c:/Users/USER/Desktop/PezCode/app/atlas/fishData.ts#L4-L32).

---

## 7. Limitaciones Arquitectónicas y Cuellos de Botella Detectados

1. **Peticiones redundantes N+1 durante `npm run build`:**
   - En [`app/atlas/[fishId]/page.tsx`](file:///c:/Users/USER/Desktop/PezCode/app/atlas/%5BfishId%5D/page.tsx), por cada una de las 67 especies:
     - `generateStaticParams()` llama a `getAllFish()` (1 consulta).
     - `generateMetadata()` llama a `getFishById(fishId)` (67 consultas).
     - `FishDetail()` llama a `getFishById(fishId)` (67 consultas) **y además** llama a `getAllFish()` (67 consultas) solo para filtrar 3 peces relacionados de la misma categoría (línea 65).
   - Como [`lib/fishService.ts`](file:///c:/Users/USER/Desktop/PezCode/lib/fishService.ts) usa el cliente JS de Supabase (no envuelto en `React.cache` ni `unstable_cache`), el build realiza **más de 200 consultas HTTP a Supabase** para exportar 67 páginas.

2. **Descarga innecesaria de toda la tabla `fish` en el navegador en la página de inicio:**
   - En [`components/FishOfTheDayCard.tsx:14`](file:///c:/Users/USER/Desktop/PezCode/components/FishOfTheDayCard.tsx#L14), un `useEffect` llama a `getAllFish()` (`SELECT * FROM fish`) en el navegador de cada visitante de la portada únicamente para seleccionar `fishDatabase[seed % fishDatabase.length]`, descargando ~200 KB de JSON con las 67 fichas completas cuando solo se muestra el resumen de 1 pez.

3. **Fallo silencioso de compilación si Supabase falla temporalmente:**
   - [`getAllFish()`](file:///c:/Users/USER/Desktop/PezCode/lib/fishService.ts#L10-L12) captura cualquier error de Supabase y retorna `[]` en lugar de lanzar una excepción. Si hay un microcorte de red durante `npm run build`, el catálogo `/atlas` y `/sitemap.xml` podrían compilarse vacíos sin alertar claramente del fallo de datos, o hacer fallar `generateStaticParams` de forma confusa.

4. **Incompatibilidad entre Datos Nuevos en Supabase y Fichas Estáticas:**
   - Mientras que `/buscador` y `/compatibilidad` leen de Supabase en el navegador (CSR), las páginas individuales `/atlas/[fishId]` son generadas estáticamente en `npm run build` (`output: 'export'`). Si se agrega un pez nuevo #68 en Supabase sin volver a ejecutar y desplegar `npm run build`, el pez #68 aparecerá en el `/buscador`, pero al hacer clic en su tarjeta llevará a un **404 Not Found** porque su HTML estático `/atlas/pez-68` no existe en el hosting.

