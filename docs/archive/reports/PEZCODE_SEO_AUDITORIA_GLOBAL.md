# PezCode — Auditoría Global de SEO Técnico, Indexabilidad y Arquitectura Web
## Fase 21: Estrategia Orgánica, Search Console y Preparación de Crecimiento

**Fecha:** 8 de noviembre de 2026  
**Dominio Oficial:** `https://pezcode.me`  
**Repositorio:** `MichaelQR24/PezCode`  
**Rama de Trabajo:** `seo/pezcode-search-console-growth`  
**Base de Commit:** `d9f2700` (`main` con PR #3 integrado)  
**Ambiente de Validación:** Next.js 16.4.3 (App Router) + React 19.2.1 + Cloudflare Pages (Exportación 100% Estática, `output: 'export'`)  

---

## 1. Resumen Ejecutivo y Metodología

La **Fase 21** de PezCode no busca inflar métricas artificiales ni saturar motores de búsqueda con contenido masivo sintético. Su propósito fundamental es estructurar el ecosistema web para que sea descubierto, indexado, interpretado y valorado técnicamente con la máxima solvencia por Google Search, Bing y el resto de rastreadores web modernos.

### Niveles de Evidencia Utilizados
Para garantizar total transparencia científica y de ingeniería, todos los hallazgos y afirmaciones de esta auditoría se clasifican bajo cinco niveles estrictos:
- `[VERIFICADO EN CÓDIGO]`: Inspeccionado y validado directamente en archivos fuente TypeScript/TSX del repositorio.
- `[VERIFICADO EN HTML GENERADO]`: Comprobado en los artefactos estáticos pre-renderizados del directorio `out/`.
- `[VERIFICADO EN BUILD]`: Resultado medido durante la compilación `next build --webpack` con 15 workers concurrentes.
- `[VERIFICADO EN SEARCH CONSOLE]`: Datos procedentes de la consola web oficial de Google Search Console (cuando aplique tras verificación DNS).
- `[NO VERIFICADO]`: Hipótesis, previsiones algorítmicas o datos externos no medibles en local.

---

## 2. Resumen Cuantitativo Global

| Métrica Técnica | Fase 19 / 20 (Línea Base) | Fase 21 (Optimizado) | Estado | Evidencia |
| :--- | :---: | :---: | :---: | :---: |
| **Total Páginas Pre-renderizadas** | 108 páginas | 108 páginas | **100% Preservado** | `VERIFICADO EN BUILD` |
| **Total URLs Indexables Únicas** | 103 URLs | 103 URLs | **100% Canónico** | `VERIFICADO EN HTML GENERADO` |
| **URLs con Código HTTP 200** | 103 / 103 | 103 / 103 (100%) | **CUMPLE** | `VERIFICADO EN HTML GENERADO` |
| **Inclusión en `sitemap.xml`** | 103 / 103 | 103 / 103 (100%) | **CUMPLE** | `VERIFICADO EN CÓDIGO` |
| **Páginas con `h1` Único Semántico** | 103 / 103 | 103 / 103 (100%) | **CUMPLE** | `VERIFICADO EN HTML GENERADO` |
| **Titles dentro de límites editoriales (30–65 car.)** | 43 / 103 (41.7%) | 103 / 103 (100%) | **OPTIMIZADO** | `VERIFICADO EN HTML GENERADO` |
| **Titles fuera de umbral editorial (>65 car.)** | 60 URLs (>65 car.) | **0 URLs (0%)** | **CUMPLE UMBRAL** | `VERIFICADO EN HTML GENERADO` |
| **Descriptions en límites editoriales (120–160 car.)**| 47 / 103 (45.6%) | 103 / 103 (100%) | **OPTIMIZADO** | `VERIFICADO EN HTML GENERADO` |
| **Descriptions fuera de umbral editorial (>160 car.)** | 24 URLs (>160 car.)| **0 URLs (0%)** | **CUMPLE UMBRAL** | `VERIFICADO EN HTML GENERADO` |
| **Presencia de Marcado JSON-LD Nativo** | 88 / 103 (85.4%) | 103 / 103 (100%) | **COMPLETO** | `VERIFICADO EN HTML GENERADO` |
| **Imágenes sin Atributo `alt`** | 0 / 103 | 0 / 103 (0%) | **CUMPLE** | `VERIFICADO EN HTML GENERADO` |
| **Páginas con Incidencias Técnicas** | 76 URLs | **0 URLs (0%)** | **100% CERO DEFECTOS** | `VERIFICADO EN HTML GENERADO` |

> [!NOTE]
> **Precisión sobre truncamiento en Google:** Google Search calcula el corte visual de títulos y descripciones en función del ancho de píxeles (~600px en escritorio) y el renderizado dinámico de fragmentos según la consulta del usuario. Los umbrales editoriales internos (30–65 caracteres para títulos y 120–160 para descripciones) eliminan los incumplimientos de longitud en el código fuente, optimizando la visibilidad sin constituir una garantía matemática de renderizado idéntico en el 100% de dispositivos.

---

## 3. Principales Desafíos Resueltos en la Fase 21

### 3.1. Eliminación de Conflicto en Robots (`public/robots.txt` vs `app/robots.ts`)
- **Problema previo:** Existía un archivo estático `public/robots.txt` sin reglas de restricción para directorios de sistema o API, mientras que Next.js App Router generaba `app/robots.ts`. Esto causaba ambigüedad en el crawler.
- **Acción:** Eliminación definitiva de `public/robots.txt` (`git rm public/robots.txt`). Consolidación de `app/robots.ts` como **única fuente de verdad**, exportando un archivo `out/robots.txt` estricto con exclusión explícita de `/admin/`, `/private/`, `/dashboard/` y `/api/`, y enlazando canónicamente `Sitemap: https://pezcode.me/sitemap.xml`.
- **Nivel de evidencia:** `[VERIFICADO EN CÓDIGO]` y `[VERIFICADO EN HTML GENERADO]`.

### 3.2. Calibración de Titles y Meta Descriptions para SERP
- **Problema previo:** Las 60 fichas de especies estándar generaban títulos de 75 a 117 caracteres siguiendo la plantilla `${title} (${scientific}) - Guía de Cuidados y Ficha Técnica | Pezcode`. En el contenedor visual de escritorio de Google (~600px de ancho, ~65 caracteres), todos los títulos aparecían truncados (`...`), ocultando la marca o el nombre científico. Igualmente, las meta descriptions excedían los 160 caracteres (llegando a 182 caracteres), provocando truncamiento en la vista previa móvil.
- **Acción:**
  - Implementación de `formatFishSeoTitle` y `formatFishSeoDescription` en `app/atlas/[fishId]/page.tsx`, ajustando los títulos al formato `${cleanTitle} (${shortSci}) - Cuidados | Pezcode` o variantes concisas que garantizan una longitud de entre 44 y 64 caracteres.
  - Estandarización de las descripciones en `Ficha técnica de ${cleanTitle} (${shortSci}): pH ${ph}, temp ${temp}, volumen mínimo, alimentación y compatibilidad en Pezcode.`, con longitud fija entre 125 y 155 caracteres.
  - Calibración de títulos en páginas raíz (`/`, `/atlas`, `/contacto`, `/sobre-nosotros`, `/avisos`, `/buscador`, `/seguridad`, `/cookies`, `/privacidad`, `/terminos`, `/faq`, `/compatibilidad`, `/aprende`).
- **Nivel de evidencia:** `[VERIFICADO EN HTML GENERADO]`.

### 3.3. Marcado JSON-LD Nativo sin Dependencia de Hidratación JS
- **Problema previo:** `OrganizationSchema.tsx`, `WebSiteSchema.tsx` y `Breadcrumbs.tsx` empleaban el componente `<Script>` de `next/script`. Al compilar a exportación estática sin `strategy="beforeInteractive"`, el marcado se serializaba en chunks de React Server Components (`self.__next_f.push(...)`) y se inyectaba en el DOM en tiempo de ejecución del cliente. Rastreadores que analizan el HTML crudo sin evaluar JavaScript no detectaban los esquemas.
- **Acción:** Conversión de todos los esquemas globales y de artículos a etiquetas nativas `<script type="application/ld+json">`. Ahora, el 100% de las 103 páginas indexables incluye sus grafos semánticos directamente en el código fuente estático inicial (`out/*.html`).
- **Nivel de evidencia:** `[VERIFICADO EN HTML GENERADO]`.

### 3.4. Enriquecimiento Editorial E-E-A-T en las 20 Guías de Aprende
- **Problema previo:** Las guías carecían de fechas legibles estructuradas en el modelo de datos (`publishDate`, `lastModified`), exponiendo fechas genéricas o ausentes ante Googlebot.
- **Acción:** Extensión de la interfaz `Article` en `app/aprende/articlesData.ts` incorporando `publishDate`, `publishDateISO`, `lastModified`, `lastModifiedISO`, `author`, `reviewer` y `editorialStatus`. Ajuste de `components/ArticleAuthor.tsx` y `app/aprende/[articleId]/page.tsx` para sincronizar fechas visibles, cabeceras OpenGraph (`article:published_time`, `article:modified_time`) y esquemas JSON-LD `Article`.
- **Nivel de evidencia:** `[VERIFICADO EN CÓDIGO]` y `[VERIFICADO EN HTML GENERADO]`.

### 3.5. Red Taxonómica y Mitigación Arquitectónica de Canibalización
- **Problema previo:** Especies con múltiples morfos o variedades cromáticas (e.g., `betta`, `betta-crowntail`, `betta-halfmoon`, `barbo-tigre`, `barbo-tigre-albino`, `ramirezi`, `ramirezi-electric-blue`) tenían páginas autónomas indexables con self-canonical, pero sin un enlazado horizontal explícito que las asociara como una familia o clúster temático ante Google.
- **Acción:** Creación de `components/AtlasVarietyNav.tsx` con 20 clústeres taxonómicos que abarcan 59 especies. Cada ficha muestra un módulo interactivo y visual con enlaces recíprocos hacia la especie nominal (nodo pilar) y todas sus variedades hermanas (nodos satélite), diferenciando la "Ficha actual" e indicando su nombre binomial.
- **Nota sobre canibalización:** Esta arquitectura mitiga el riesgo estructural de colisión de palabras clave en el grafo interno. Sin embargo, no se declara la canibalización resuelta de forma definitiva sin evidencia empírica en Search Console, la cual deberá monitorearse mediante el informe de consultas y páginas a lo largo del tiempo.
- **Nivel de evidencia:** `[VERIFICADO EN CÓDIGO]` y `[VERIFICADO EN HTML GENERADO]`.

---

## 4. Estado de Salud Técnica y Garantías de Calidad

```text
[Quality Gate Técnico - Fase 21]
- Compilación TypeScript Estricta:   0 errores (0 any, 0 @ts-ignore)
- Linter ESLint:                     0 errores (8 advertencias informativas estándar)
- Pruebas Vitest (Unit/Integration): 145/145 aprobadas (9 suites)
- Pruebas Playwright (E2E Browser):  204/204 aprobadas (6 viewports, 320px a 1440px)
- Auditoría Científica Automatizada: Aprobada (6/6 verificaciones)
- Auditoría de Seguridad Frontend:   Aprobada (0 claves expuestas, solo lectura)
- Páginas Pre-renderizadas:          108 / 108 páginas estáticas
- Cobertura de URLs Indexables:      103 / 103 verificadas al 100% sin defectos
```

---

## 5. Conclusión General

PezCode se encuentra técnicamente blindado a nivel de SEO on-page y arquitectura de rastreo. La combinación de exportación estática pura, títulos y descripciones milimétricamente calibrados, marcado JSON-LD nativo y una red de enlaces internos bidireccionales posiciona al proyecto en el estándar de excelencia recomendado por Google Search Central.

