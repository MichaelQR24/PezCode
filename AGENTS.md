# PezCode — Guía de Arquitectura y Reglas Permanentes para Agentes

## 1. Descripción General
PezCode (`https://pezcode.me`) es una plataforma web de referencia educativa y científica sobre acuariofilia tropical y cuidado responsable de peces de agua dulce. Ofrece fichas técnicas taxonómicamente rigurosas, calculadoras de parámetros acuáticos, herramientas de compatibilidad de especies y guías veterinarias y de mantenimiento.

---

## 2. Stack Tecnológico Real
- **Framework Web**: Next.js 16.4.3 (App Router)
- **Biblioteca UI**: React 19.2.1
- **Lenguaje**: TypeScript 5.9.3 (Modo estricto, 0 `any`, 0 `@ts-ignore`)
- **Estilos**: Tailwind CSS 4 con `@tailwindcss/postcss`
- **Renderizado / Hosting**: Exportación 100% estática (`output: 'export'`) en Cloudflare Pages
- **Base de Datos / BaaS**: Supabase (PostgreSQL) — Consumo estricto de solo lectura (`SELECT`) con `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- **Pruebas Unitarias y de Integración**: Vitest 4.0.16 + React Testing Library + JSDOM
- **Pruebas de Navegador y E2E**: Playwright Test (Chromium)
- **Monetización**: Google AdSense (Auto Ads en `<head>`, sin bloques `<ins>` estáticos huérfanos)
- **Analítica**: Google Analytics 4 (`gtag.js`)

---

## 3. Estructura del Repositorio y Rutas
```text
PezCode/
├── .agents/                    # Infraestructura Engineering OS (Skills, Hooks, Reglas)
│   ├── hooks.json              # Configuración de hooks del ciclo de vida
│   └── skills/                 # Habilidades autónomas reutilizables
├── app/                        # Next.js App Router
│   ├── layout.tsx              # Root Layout: Script canónico de AdSense, GA4, Schemas
│   ├── page.tsx                # Página de inicio con hero dinámico y accesos rápidos
│   ├── atlas/                  # Atlas de 66 especies tropicales
│   │   ├── page.tsx            # Grid y filtros de las 66 especies
│   │   ├── fishData.ts         # Catálogo completo de especies
│   │   ├── fishUniqueContent.ts # Contenido extendido y citas científicas
│   │   └── [fishId]/           # Fichas dinámicas pre-renderizadas (SSG)
│   │       ├── page.tsx        # Router: Despacha a Editorial V2 o plantilla Legacy
│   │       └── v2/             # Arquitectura Editorial V2 (Betta, Barbo Tigre, Ancistrus)
│   ├── aprende/                # 20 Guías educativas de ciclado, enfermedades, etc.
│   ├── calculadoras/           # Calculadoras de litraje, sustrato y filtración
│   ├── compatibilidad/         # Matriz interactiva de compatibilidad
│   ├── robots.ts / sitemap.ts  # SEO dinámico generado durante el build
│   └── páginas legales         # /privacidad, /terminos, /cookies, /seguridad, /avisos
├── components/                 # Componentes reutilizables de UI y herramientas
├── lib/                        # Clientes de servicios (supabase.ts, fishService.ts, calculatorUtils.ts)
├── e2e/                        # Pruebas Playwright E2E y de responsividad
└── scripts/                    # Scripts de Quality Gate, verificación y auditoría
```

---

## 4. Arquitectura Editorial: Modelo V2 y Fallback Legacy
- **Volumen Total**: 66 fichas del Atlas + 20 guías + 22 páginas raíz/herramientas = **108 páginas estáticas pre-renderizadas**.
- **Fichas Piloto Editorial V2** (`app/atlas/[fishId]/v2/`):
  - `/atlas/betta`: Checklist interactivo de ciclado y aviso estricto de no convivencia con crías de Neocaridina.
  - `/atlas/barbo-tigre`: Selector dinámico de cardumen (mínimo 8-12) y advertencia de aletas con peces de velo.
  - `/atlas/ancistrus`: Comparativa Ancistrus vs Plecostomus, tabla responsiva con scroll horizontal y aclaración sobre uso de madera (biofilm/refugio, sin xilofagia obligatoria).
- **Fichas Legacy (63 especies)**: Mantienen la plantilla técnica optimizada sin romper URLs ni taxonomía.

---

## 5. Estrategia de Imágenes y Responsividad
- **Proveedor**: Cloudinary CDN + Next.js `<Image />` con `unoptimized: true` (requerido por `output: 'export'`).
- **Contenedor Hero Responsivo**:
  ```tsx
  <div className="w-full lg:w-1/2 relative aspect-4/3 sm:aspect-16/10 lg:aspect-4/3 lg:h-[420px] rounded-2xl sm:rounded-3xl overflow-hidden bg-slate-900/60 shadow-2xl border border-slate-700/50">
    <Image fill priority sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 50vw" className="object-cover object-center" />
  ```
- **Badges de Información**: Posicionados dentro del marco en coordenadas seguras (`bottom-3 sm:bottom-4`), **nunca con márgenes negativos externos** que provoquen overflow en viewports móviles (320px–375px).
- **Viewports Obligatorios**: 320px, 375px, 390px, 768px, 1024px, 1440px. Ninguno debe presentar scroll horizontal no intencionado.

---

## 6. Integración de Publicidad (Google AdSense) e Hidratación React 19
- **Script Canónico**: Se carga únicamente en `<head>` de `app/layout.tsx` mediante `<Script async strategy="afterInteractive" crossOrigin="anonymous" src="...pagead2..." />`.
- **Prohibición de Bloques `<ins>` Huérfanos**: No incrustar etiquetas `<ins className="adsbygoogle" data-ad-slot="auto">` estáticas en el JSX. AdSense inyecta atributos (`data-ad-status`, `data-adsbygoogle-status`) e iframes asíncronamente antes de la reconciliación del cliente, provocando un fallo de hidratación fatal en React 19 (`Hydration failed because the server rendered HTML didn't match the client`).
- **Auto Ads**: Se delega el emplazamiento publicitario al motor automatizado de Google AdSense.

---

## 7. Integración de Supabase y Seguridad
- **Modo de Operación**: 100% de Solo Lectura (`SELECT`) para el rol público `anon`.
- **Variables de Entorno**: Solo `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
- **Prohibición**: Queda terminantemente prohibido incluir la clave privada `SUPABASE_SERVICE_ROLE_KEY` en el frontend, en archivos `.env` versionados o en el bundle de cliente.
- **Políticas RLS**: Las políticas RLS residen en la base de datos de Supabase en la nube y no deben modificarse sin autorización expresa.

---

## 8. SEO Técnico y Marcado Estructurado
- **Metadatos**: Todas las páginas exportan `title`, `description`, `canonical`, `openGraph` y `twitter`.
- **Datos Estructurados (JSON-LD)**:
  - Fichas de peces: Schema `Taxon` (`name` para nombre científico, `alternateName` para nombre común) y `BreadcrumbList`.
  - Artículos: Schema `Article` y `FAQPage`.
- **Robots e Indexación**:
  - Dominio de Producción (`https://pezcode.me`): Indexable vía `app/robots.ts` y `app/sitemap.ts`.
  - Entornos Preview (`*.pages.dev`): Obligatoriamente protegidos con cabecera `X-Robots-Tag: noindex`.

---

## 9. Comandos del Quality Gate
- `npm run quality:quick`: Verificación estática rápida (TypeScript + ESLint + Vitest).
- `npm run quality`: Quality Gate técnico completo (TypeScript + ESLint + Vitest + Build SSG Webpack).
- `npm run test:e2e`: Pruebas de navegador automatizadas con Playwright sobre Chromium.
- `npm run quality:full`: Verificación integral de código + build + pruebas de navegador Playwright.

---

## 10. Las 10 Reglas Inviolables para Agentes Autónomos
1. **Preservación del Catálogo**: No eliminar ni romper ninguna de las 66 fichas del Atlas ni de las 108 páginas estáticas.
2. **Cero Supresores Hack**: Prohibido utilizar `any`, `@ts-ignore`, `@ts-nocheck` o `suppressHydrationWarning`.
3. **Rigurosidad Biológica**: No inventar nombres científicos, parámetros ni tratamientos químicos o térmicos no verificados.
4. **Hidratación Determinista**: Garantizar que el HTML pre-renderizado en el servidor coincida byte a byte con el árbol virtual de React 19.
5. **Responsividad Garantizada**: Toda interfaz debe validarse libre de scroll horizontal involuntario en anchos de 320px a 1440px.
6. **Seguridad y Secretos**: Prohibido exponer claves privadas, tokens de servicio o alterar configuraciones de DNS y Supabase.
7. **Protección de Producción**: Jamás realizar merge directo a `main`, ni push directo a producción sin autorización.
8. **Transparencia en Reportes**: No entregar tareas fallidas como completadas ni inventar resultados de pruebas o URLs.
9. **Compatibilidad Multiplataforma**: Todo script o herramienta de automatización debe ser ejecutable de forma idéntica en Windows (PowerShell/CMD) y Linux (GitHub Actions).
10. **Aislamiento de Trabajo**: Trabajar exclusivamente en ramas dedicadas (`feat/*`, `fix/*`).

---

## 11. Habilidades del Agente (Skills)
Los procedimientos operativos detallados se encuentran encapsulados en `.agents/skills/`:
- [`quality-gate`](./.agents/skills/quality-gate/SKILL.md): Verificación técnica exhaustiva antes de cerrar código.
- [`frontend-qa`](./.agents/skills/frontend-qa/SKILL.md): Pruebas visuales, responsivas, interactivas y de hidratación con Playwright.
- [`scientific-editorial-audit`](./.agents/skills/scientific-editorial-audit/SKILL.md): Auditoría de rigor biológico, bienestar animal y fuentes.
- [`seo-review`](./.agents/skills/seo-review/SKILL.md): Auditoría técnica de indexación, metadatos, schema y enlaces.
- [`security-review`](./.agents/skills/security-review/SKILL.md): Detección de secretos, escaneo de dependencias y auditoría de permisos.
- [`release-review`](./.agents/skills/release-review/SKILL.md): Checklist de entrega, validación de diffs y preparación de releases.
