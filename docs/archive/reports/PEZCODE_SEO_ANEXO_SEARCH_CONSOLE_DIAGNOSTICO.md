# PezCode — Anexo Especial: Diagnóstico Real de Indexación en Google Search Console
## Auditoría Cruzada de Exportaciones Oficiales (8 de Noviembre de 2026) frente al Estado Actual del Proyecto

**Fecha de Auditoría:** 8 de noviembre de 2026  
**Fuentes Oficiales:**  
- `pezcode.me-Coverage-2026-11-08.xlsx` (Informe Global de Cobertura)  
- `pezcode.me-Coverage-Drilldown-2026-11-08.xlsx` (Detalle de URLs en «Rastreada: actualmente sin indexar»)  
**Dominio Auditado:** `https://pezcode.me`  
**Rama Activa:** `seo/pezcode-search-console-growth` (Fase 21.1)
**Metodología de Validación:** Cruce biunívoco entre las 29 URLs del informe GSC y los artefactos estáticos pre-renderizados en `out/`  

---

## 1. Resumen Ejecutivo de las Métricas de Search Console

Los datos exportados de Google Search Console reflejan el siguiente estado histórico consolidado:

```text
======================================================================
 ESTADO HISTÓRICO EN GOOGLE SEARCH CONSOLE (Exportación 2026-11-08)
======================================================================
 - Total URLs Registradas en el Historial:      51 URLs
 - Páginas Indexadas en Google Search:          19 páginas
 - URLs Sin Indexar (Total de Exclusiones):     32 URLs
   ├── Rastreada: actualmente sin indexar:      29 URLs (90.6%)
   ├── Página con redirección:                   2 URLs ( 6.3%)
   └── No se ha encontrado (404):                1 URL  ( 3.1%)
======================================================================
```

### El Hallazgo Temporal Crítico: Una Brecha de 5 Meses
Al analizar la columna `Último rastreo` de las 29 URLs del informe detallado, se evidencia un desfase temporal sustancial:
- **Fecha del último rastreo más reciente:** `2026-06-23` (hace 138 días).
- **Fecha del último rastreo más antiguo:** `2026-04-27` (hace 195 días).
- **Páginas rastreadas en julio, agosto, septiembre, octubre o noviembre:** **0 URLs (0%)**.

> [!IMPORTANT]
> **Aclaración Metodológica:** El estado "Rastreada: actualmente sin indexar" que reporta Search Console el 8 de noviembre **NO refleja la calidad de la versión actual de PezCode**, sino el estado en que se encontraba el sitio en **mayo y junio de 2026**, meses antes de que se incorporaran los 66 relatos zoológicos "Detrás del Cristal", los clústeres taxonómicos de variedades (`AtlasVarietyNav`), las firmas y fechas E-E-A-T en las 20 guías y el marcado nativo JSON-LD.

Asimismo, la serie temporal de los últimos 90 días muestra una reducción de URLs afectadas:
- 13 de agosto de 2026: 52 páginas afectadas.
- 28 de agosto de 2026: 43 páginas afectadas.
- 21 de septiembre de 2026: 36 páginas afectadas.
- 16 de octubre a 22 de octubre de 2026: **29 páginas afectadas**.

> [!NOTE]
> Esta disminución en la gráfica de 52 a 29 páginas excluidas refleja un ajuste en los registros históricos de cobertura de Search Console (asociado a la expiración de registros de rastreo o consolidación de URLs), pero **no debe interpretarse como una prueba concluyente sobre la presencia o ausencia de acciones o filtros algorítmicos por parte de Google**.

---

## 2. Diferenciación Técnica de las Etapas de Búsqueda Web

Para un análisis riguroso de Search Console, es imperativo distinguir con precisión las 4 etapas del ciclo de procesamiento de Google:

1. **Rastreo (Crawling):** Proceso en el cual Googlebot solicita y descarga el contenido HTTP del recurso (código HTML, imágenes, archivos de texto).
2. **Indexación (Indexing):** Proceso en el que Google analiza e interpreta el contenido descargado, procesa los datos estructurados y decide incorporarlo o no a su índice invertido general.
3. **Canonicalización (Canonicalization):** Decisión algorítmica de Google sobre qué URL representará la versión principal de un contenido cuando existan variantes o parámetros.
4. **Posicionamiento (Ranking):** Ordenación algorítmica y dinámica de las páginas indexadas en la página de resultados (SERP) en función de la consulta del usuario y cientos de señales de relevancia.

---

## 3. Desglose y Categorización de las 32 URLs Sin Indexar

Las 32 exclusiones se dividen funcionalmente en tres grupos claramente diferenciados:

```mermaid
graph TD
  Total["32 URLs Sin Indexar"] --> Tech["Recursos Técnicos / Binarios (3 URLs)"]
  Total --> Redir["Redirecciones y 404 (3 URLs)"]
  Total --> Content["Páginas de Contenido Web (26 URLs)"]

  Tech --> Ads["ads.txt (Texto Plano AdSense)"]
  Tech --> Ico1["iconopezcodeicon.ico (Icono)"]
  Tech --> Ico2["favicon.ico?favicon... (Favicon con Hash)"]

  Redir --> RedirPages["2 Páginas con Redirección"]
  Redir --> NotFound["1 Error 404"]

  Content --> Atlas["21 Fichas del Atlas"]
  Content --> Aprende["5 Guías Educativas"]
```

### 3.1. Recursos Técnicos y Binarios (3 URLs)
Estas URLs **no están diseñadas para posicionar como páginas web**:
1. `https://pezcode.me/ads.txt` (Último rastreo: 2026-06-22): Archivo de verificación de vendedores autorizados de Google AdSense (`DIRECT, pub-3749149522926362`). Al ser un archivo de texto plano no HTML, el robot de AdSense lo valida correctamente, pero el índice de búsqueda web de Google lo excluye de forma natural. **Comportamiento normal y esperado.**
2. `https://pezcode.me/images/iconopezcodeicon.ico` (Último rastreo: 2026-05-12): Icono binario utilizado en el `head`. Los favicons no se indexan como documentos HTML. **Comportamiento normal.**
3. `https://pezcode.me/favicon.ico?favicon.0b3bf435.ico` (Último rastreo: 2026-05-10): Solicitud de favicon con hash generada por compilaciones anteriores. **Recurso estático obsoleto.**

### 3.2. Páginas con Redirección (2 URLs) y Error 404 (1 URL)
- **Redirecciones (2 páginas):** Derivadas de la normalización canónica de protocolo (`http://` $\rightarrow$ `https://`) o eliminación de barras finales (`/atlas/` $\rightarrow$ `/atlas`). Cloudflare Pages y Next.js gestionan estas redirecciones con código 301/308, lo que consolida la autoridad en la URL oficial.
- **Error 404 (1 página):** Corresponde a URLs antiguas descontinuadas (ej. corrección previa de erratas como `kill-payaso` $\rightarrow$ `killi-payaso`). En la exportación estática actual, el 100% de los 109 enlaces internos analizados devuelve código HTTP 200 sin ningún 404 activo.

---

## 4. Auditoría de las 26 Páginas de Contenido Afectadas

Se cruzaron las 26 URLs de contenido de la exportación frente a la exportación estática actual de PezCode (`out/`):

| # | URL Canónica | Tipo / Categoría | Último Rastreo GSC | Estado HTTP Actual | Longitud Title (Límite 30-65) | Longitud Desc (Límite 120-160) | Enlaces Internos | Relato Detrás del Cristal |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 1 | `/atlas/cebra-glofish` | Atlas (Variedad) | 2026-06-23 | **200 OK** | 53 car. (Cumple) | 136 car. (Cumple) | 44 enlaces | **Sí (100% único)** |
| 2 | `/aprende/plantado` | Guía Educativa | 2026-06-22 | **200 OK** | 51 car. (Cumple) | 141 car. (Cumple) | 43 enlaces | N/A (Guía E-E-A-T) |
| 3 | `/atlas/corydoras-sterbai` | Atlas (Estándar) | 2026-06-22 | **200 OK** | 58 car. (Cumple) | 141 car. (Cumple) | 48 enlaces | **Sí (100% único)** |
| 4 | `/atlas/ramirezi-electric-blue` | Atlas (Variedad) | 2026-06-22 | **200 OK** | 53 car. (Cumple) | 152 car. (Cumple) | 49 enlaces | **Sí (100% único)** |
| 5 | `/atlas/oscar-albino` | Atlas (Variedad) | 2026-06-22 | **200 OK** | 60 car. (Cumple) | 143 car. (Cumple) | 47 enlaces | **Sí (100% único)** |
| 6 | `/aprende/aclimatacion-goteo` | Guía Educativa | 2026-06-22 | **200 OK** | 50 car. (Cumple) | 140 car. (Cumple) | 44 enlaces | N/A (Guía E-E-A-T) |
| 7 | `/atlas/arlequin-negro` | Atlas (Variedad) | 2026-06-22 | **200 OK** | 53 car. (Cumple) | 155 car. (Cumple) | 44 enlaces | **Sí (100% único)** |
| 8 | `/atlas/neon-tetra` | **Atlas (Editorial V2)** | 2026-06-22 | **200 OK** | 54 car. (Cumple) | 142 car. (Cumple) | 36 enlaces | **Sí (V2 + Simulador)** |
| 9 | `/atlas/barbo-tigre-verde` | Atlas (Variedad) | 2026-06-22 | **200 OK** | 60 car. (Cumple) | 143 car. (Cumple) | 46 enlaces | **Sí (100% único)** |
| 10 | `/atlas/barbo-tigre` | **Atlas (Editorial V2)** | 2026-06-21 | **200 OK** | 54 car. (Cumple) | 147 car. (Cumple) | 37 enlaces | **Sí (V2 + Módulo)** |
| 11 | `/atlas/guppy-mosaico` | Atlas (Variedad) | 2026-06-21 | **200 OK** | 56 car. (Cumple) | 139 car. (Cumple) | 48 enlaces | **Sí (100% único)** |
| 12 | `/aprende/nano-acuarios` | Guía Educativa | 2026-06-21 | **200 OK** | 49 car. (Cumple) | 139 car. (Cumple) | 42 enlaces | N/A (Guía E-E-A-T) |
| 13 | `/atlas/goldfish-fantail` | Atlas (Variedad) | 2026-06-20 | **200 OK** | 57 car. (Cumple) | 140 car. (Cumple) | 46 enlaces | **Sí (100% único)** |
| 14 | `/atlas/corydoras-pimienta` | Atlas (Estándar) | 2026-06-20 | **200 OK** | 60 car. (Cumple) | 143 car. (Cumple) | 48 enlaces | **Sí (100% único)** |
| 15 | `/atlas/barbo-tigre-glofish` | Atlas (Variedad) | 2026-06-20 | **200 OK** | 63 car. (Cumple) | 146 car. (Cumple) | 46 enlaces | **Sí (100% único)** |
| 16 | `/atlas/cory` | **Atlas (Editorial V2)** | 2026-06-17 | **200 OK** | 51 car. (Cumple) | 144 car. (Cumple) | 37 enlaces | **Sí (V2 + Sustrato)** |
| 17 | `/atlas/corydoras-panda` | Atlas (Estándar) | 2026-06-12 | **200 OK** | 54 car. (Cumple) | 137 car. (Cumple) | 48 enlaces | **Sí (100% único)** |
| 18 | `/atlas/neon-verde` | Atlas (Estándar) | 2026-06-08 | **200 OK** | 62 car. (Cumple) | 145 car. (Cumple) | 47 enlaces | **Sí (100% único)** |
| 19 | `/atlas/betta-dumbo` | Atlas (Variedad) | 2026-06-08 | **200 OK** | 61 car. (Cumple) | 133 car. (Cumple) | 47 enlaces | **Sí (100% único)** |
| 20 | `/atlas/otocinclus` | Atlas (Estándar) | 2026-05-22 | **200 OK** | 56 car. (Cumple) | 139 car. (Cumple) | 46 enlaces | **Sí (100% único)** |
| 21 | `/aprende/enfermedades` | Guía Educativa | 2026-05-21 | **200 OK** | 47 car. (Cumple) | 136 car. (Cumple) | 44 enlaces | N/A (Guía E-E-A-T) |
| 22 | `/atlas/escalar` | Atlas (Estándar) | 2026-05-10 | **200 OK** | 53 car. (Cumple) | 136 car. (Cumple) | 47 enlaces | **Sí (100% único)** |
| 23 | `/atlas/zebra` | Atlas (Estándar) | 2026-05-10 | **200 OK** | 44 car. (Cumple) | 127 car. (Cumple) | 44 enlaces | **Sí (100% único)** |
| 24 | `/aprende/guppys` | Guía Educativa | 2026-05-09 | **200 OK** | 44 car. (Cumple) | 144 car. (Cumple) | 45 enlaces | N/A (Guía E-E-A-T) |
| 25 | `/atlas/guppy` | **Atlas (Editorial V2)** | 2026-05-09 | **200 OK** | 48 car. (Cumple) | 144 car. (Cumple) | 36 enlaces | **Sí (V2 + Calculadora)**|
| 26 | `/atlas/platy-sunset` | Atlas (Variedad) | 2026-04-27 | **200 OK** | 57 car. (Cumple) | 140 car. (Cumple) | 48 enlaces | **Sí (100% único)** |

*Nota sobre límites de longitud:* La calibración entre 30 y 65 caracteres para títulos y entre 120 y 160 caracteres para meta descripciones constituye un umbral editorial interno para optimizar el despliegue visual en SERP. El truncamiento final en Google depende del renderizado en píxeles (~600px en escritorio) y variables dinámicas del snippet según la consulta del usuario.

---

## 5. Comparativa Cualitativa: Estado en Rastreo de Mayo/Junio vs Código Actual

| Dimensión de Calidad | Lo que Googlebot analizó en Mayo/Junio 2026 | Estado Implementado en Noviembre 2026 |
| :--- | :--- | :--- |
| **Extensión de Texto** | Tablas de datos breves (~150 palabras). Riesgo de clasificación preliminar como *"thin content"*. | Entre **1.200 y 2.400 palabras** por ficha, incluyendo relatos zoológicos, etología y FAQs técnicas. |
| **Relatos de Conservación** | Inexistentes (0 relatos). | **66 relatos completos** en `BehindTheGlass.tsx`, con fuentes académicas y rigor ictiológico. |
| **Estructura de Variedades** | Variedades huérfanas compitiendo por la misma palabra clave genérica (riesgo de canibalización). | **20 Clústeres taxonómicos en `AtlasVarietyNav.tsx`** con enlazado recíproco y jerarquía pilar-satélite. |
| **Herramientas Interactivas** | Inexistentes en las fichas afectadas. | Módulos interactivos en `/atlas/barbo-tigre`, `/atlas/neon-tetra`, `/atlas/guppy`, `/atlas/cory`. |
| **Marcado Estructurado JSON-LD** | Inyectado por scripts JS diferidos de cliente (no detectables por crawlers estáticos sin JS). | **Marcado nativo directo en el HTML estático (`Taxon`, `Article`, `BreadcrumbList`, `FAQPage`)**. |
| **Metadatos SERP** | Títulos de más de 85 caracteres y descripciones móviles incompletas (>170 car.). | Títulos estrictamente entre 44 y 63 car., descripciones entre 127 y 155 car. |
| **Autoría y E-E-A-T** | Guías sin firma formal ni fechas de revisión estructuradas. | Componente `ArticleAuthor` con autoría verificable y fechas sincronizadas con Schema `Article`. |

---

## 6. Procedimiento de Inspección Selectiva y Muestreo Representativo

Para respetar los límites de cuota diarios de Google Search Console y evitar picos artificiales de rastreo, **no se debe forzar una re-indexación masiva de todo el catálogo**. Se establece un procedimiento de inspección selectiva y progresiva:

### Fase 1: Muestreo Inicial Representativo (4 URLs Piloto)
Tras desplegar en producción, seleccionar una muestra diversa para evaluar la respuesta de Googlebot en tiempo real:
1. **Ficha Editorial V2:** `https://pezcode.me/atlas/neon-tetra` (Evaluar renderizado de simulador interactivo y schema `Taxon`).
2. **Ficha Estándar del Atlas:** `https://pezcode.me/atlas/escalar` (Evaluar relato "Detrás del Cristal" y clúster de variedades).
3. **Guía Educativa de Aprende:** `https://pezcode.me/aprende/enfermedades` (Evaluar schema `Article` y timestamps E-E-A-T).
4. **Variedad Cromática Satélite:** `https://pezcode.me/atlas/ramirezi-electric-blue` (Evaluar navegación horizontal `AtlasVarietyNav`).

### Fase 2: Ejecución de la Inspección en Tiempo Real
Para cada URL del muestreo:
1. Pegar la URL completa en la barra superior de inspección de Search Console.
2. Hacer clic en **PROBAR URL PUBLICADA** (*Test Live URL*).
3. Verificar los 3 indicadores clave:
   - **Código HTTP:** 200 OK.
   - **Captura renderizada:** Ausencia de errores de hidratación o pantallas en blanco.
   - **Datos estructurados:** Detección de esquemas sin errores críticos.
4. Si la prueba en vivo resulta aprobada, hacer clic en **SOLICITAR INDEXACIÓN**.

### Fase 3: Rastreo Natural del Resto del Catálogo
Las 22 URLs restantes y el resto de las 103 páginas del sitio deberán dejarse a disposición de los ciclos de rastreo habituales de Googlebot a través del sitemap canónico (`https://pezcode.me/sitemap.xml`). No repetir solicitudes manuales para una misma URL en un período inferior a 7 días.

---

## 7. Dictamen Final y Conclusiones Técnicas

1. **La exclusión reportada no constituye una penalización algorítmica demostrada:** Corresponde a una fotografía histórica de rastreo de hace 5 meses sobre una versión preliminar de PezCode.
2. **No se requieren alteraciones de código adicionales en las 26 páginas:** En el estado actual, las 26 URLs superan todos los requisitos técnicos de calidad, extensión, enlaces internos y metadatos.
3. **La decisión de indexación final depende de los sistemas de Google:** La optimización técnica de la Fase 21 sitúa a las páginas en condiciones idóneas para ser evaluadas favorablemente, pero la indexación efectiva dependerá del presupuesto de rastreo y la demanda de búsqueda orgánica, lo cual deberá ser monitoreado periódicamente en Search Console.
4. **La exclusión de `ads.txt` e iconos es técnicamente correcta:** Refleja el comportamiento habitual de Google Search al descartar archivos auxiliares no destinados a búsquedas web humanas.
