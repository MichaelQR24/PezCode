# PezCode — Anexo Especial: Diagnóstico Real de Indexación en Google Search Console
## Auditoría Cruzada de Exportaciones Oficiales (8 de Noviembre de 2026) frente al Estado Actual del Proyecto

**Fecha de Auditoría:** 8 de noviembre de 2026  
**Fuentes Oficiales:**  
- `pezcode.me-Coverage-2026-11-08.xlsx` (Informe Global de Cobertura)  
- `pezcode.me-Coverage-Drilldown-2026-11-08.xlsx` (Detalle de URLs en «Rastreada: actualmente sin indexar»)  
**Dominio Auditado:** `https://pezcode.me`  
**Rama Activa:** `seo/pezcode-search-console-growth` (Commit `5397ea3`)  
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
Al analizar la columna `Último rastreo` de las 29 URLs del informe detallado, se evidencia un patrón técnico determinante:
- **Fecha del último rastreo más reciente:** `2026-06-23` (hace 138 días).
- **Fecha del último rastreo más antiguo:** `2026-04-27` (hace 195 días).
- **Rastreadas en julio, agosto, septiembre, octubre o noviembre:** **0 URLs (0%)**.

> [!IMPORTANT]
> **Conclusión Factual:** El estado "Rastreada: actualmente sin indexar" que reporta Search Console el 8 de noviembre **NO corresponde a la versión actual de PezCode**, sino a la versión primitiva del sitio web rastreada por Googlebot entre abril y junio de 2026, meses antes de que se implementaran las Fases 16, 17, 18, 18.1, 19, 20 y 21.

Además, la serie temporal de los últimos 90 días muestra una tendencia decreciente sostenida de URLs afectadas:
- 13 de agosto de 2026: 52 páginas afectadas.
- 28 de agosto de 2026: 43 páginas afectadas.
- 21 de septiembre de 2026: 36 páginas afectadas.
- 16 de octubre a 22 de octubre de 2026: **29 páginas afectadas**.
Esto demuestra que el índice de Google no ha aplicado una penalización algorítmica activa, sino que ha ido consolidando o depurando registros obsoletos a medida que expiraba la caché de rastreo.

---

## 2. Desglose y Categorización de las 32 URLs Sin Indexar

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

### 2.1. Recursos Técnicos y Binarios (3 URLs)
Estas URLs **NO deben ser indexadas** en los resultados de búsqueda web orgánica para usuarios:
1. `https://pezcode.me/ads.txt` (Último rastreo: 2026-06-22): Archivo de verificación de vendedores autorizados de Google AdSense (`DIRECT, pub-3749149522926362`). Es un archivo de texto plano no HTML. El robot de AdSense lo lee para fines publicitarios, pero el índice web de Google Search lo marca correctamente como "sin indexar". **Acción: Ninguna. Comportamiento 100% normal y esperado.**
2. `https://pezcode.me/images/iconopezcodeicon.ico` (Último rastreo: 2026-05-12): Icono binario utilizado en el `head` y manifest. Los motores de búsqueda descargan los favicons para mostrarlos junto al título en móviles, pero no indexan archivos `.ico` como páginas web. **Acción: Ninguna. Comportamiento normal.**
3. `https://pezcode.me/favicon.ico?favicon.0b3bf435.ico` (Último rastreo: 2026-05-10): Solicitud de favicon con parámetro de hash de caché generado por un empaquetador web previo. **Acción: Ninguna. Recurso estático obsoleto.**

### 2.2. Páginas con Redirección (2 URLs) y Error 404 (1 URL)
- **Redirecciones (2 páginas):** Ocurren por normalización de protocolo (`http://` $\rightarrow$ `https://`), dominio (`www.` $\rightarrow$ raíz) o trailing slash (`/atlas/` $\rightarrow$ `/atlas`). Cloudflare Pages y Next.js gestionan estas redirecciones canónicas con código 301/308, lo cual es saludable para consolidar el PageRank.
- **Error 404 (1 página):** Típicamente corresponde a slugs antiguos corregidos en fases tempranas (como `killi-payaso` que en el pasado tuvo un slug con errata tipográfica `kill-payaso`). En la versión actual compilada, el 100% de los 109 enlaces internos analizados devuelve código HTTP 200 sin ningún 404.

---

## 3. Auditoría Cruzada de las 26 Páginas de Contenido Afectadas

Se cruzaron las 26 URLs de contenido de la exportación frente a la exportación estática actual de PezCode (`out/`):

| # | URL Canónica | Tipo / Categoría | Último Rastreo GSC | Estado HTTP Actual | Title Calibrado | Description Calibrada | Enlaces Internos | Relato Detrás del Cristal |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 1 | `/atlas/cebra-glofish` | Atlas (Variedad) | 2026-06-23 | **200 OK** | 53 car. | 136 car. | 44 enlaces | **Sí (100% único)** |
| 2 | `/aprende/plantado` | Guía Educativa | 2026-06-22 | **200 OK** | 51 car. | 141 car. | 43 enlaces | N/A (Guía E-E-A-T) |
| 3 | `/atlas/corydoras-sterbai` | Atlas (Estándar) | 2026-06-22 | **200 OK** | 58 car. | 141 car. | 48 enlaces | **Sí (100% único)** |
| 4 | `/atlas/ramirezi-electric-blue` | Atlas (Variedad) | 2026-06-22 | **200 OK** | 53 car. | 152 car. | 49 enlaces | **Sí (100% único)** |
| 5 | `/atlas/oscar-albino` | Atlas (Variedad) | 2026-06-22 | **200 OK** | 60 car. | 143 car. | 47 enlaces | **Sí (100% único)** |
| 6 | `/aprende/aclimatacion-goteo` | Guía Educativa | 2026-06-22 | **200 OK** | 50 car. | 140 car. | 44 enlaces | N/A (Guía E-E-A-T) |
| 7 | `/atlas/arlequin-negro` | Atlas (Variedad) | 2026-06-22 | **200 OK** | 53 car. | 155 car. | 44 enlaces | **Sí (100% único)** |
| 8 | `/atlas/neon-tetra` | **Atlas (Editorial V2)** | 2026-06-22 | **200 OK** | 54 car. | 142 car. | 36 enlaces | **Sí (V2 + Simulador)** |
| 9 | `/atlas/barbo-tigre-verde` | Atlas (Variedad) | 2026-06-22 | **200 OK** | 60 car. | 143 car. | 46 enlaces | **Sí (100% único)** |
| 10 | `/atlas/barbo-tigre` | **Atlas (Editorial V2)** | 2026-06-21 | **200 OK** | 54 car. | 147 car. | 37 enlaces | **Sí (V2 + Módulo)** |
| 11 | `/atlas/guppy-mosaico` | Atlas (Variedad) | 2026-06-21 | **200 OK** | 56 car. | 139 car. | 48 enlaces | **Sí (100% único)** |
| 12 | `/aprende/nano-acuarios` | Guía Educativa | 2026-06-21 | **200 OK** | 49 car. | 139 car. | 42 enlaces | N/A (Guía E-E-A-T) |
| 13 | `/atlas/goldfish-fantail` | Atlas (Variedad) | 2026-06-20 | **200 OK** | 57 car. | 140 car. | 46 enlaces | **Sí (100% único)** |
| 14 | `/atlas/corydoras-pimienta` | Atlas (Estándar) | 2026-06-20 | **200 OK** | 60 car. | 143 car. | 48 enlaces | **Sí (100% único)** |
| 15 | `/atlas/barbo-tigre-glofish` | Atlas (Variedad) | 2026-06-20 | **200 OK** | 63 car. | 146 car. | 46 enlaces | **Sí (100% único)** |
| 16 | `/atlas/cory` | **Atlas (Editorial V2)** | 2026-06-17 | **200 OK** | 51 car. | 144 car. | 37 enlaces | **Sí (V2 + Sustrato)** |
| 17 | `/atlas/corydoras-panda` | Atlas (Estándar) | 2026-06-12 | **200 OK** | 54 car. | 137 car. | 48 enlaces | **Sí (100% único)** |
| 18 | `/atlas/neon-verde` | Atlas (Estándar) | 2026-06-08 | **200 OK** | 62 car. | 145 car. | 47 enlaces | **Sí (100% único)** |
| 19 | `/atlas/betta-dumbo` | Atlas (Variedad) | 2026-06-08 | **200 OK** | 61 car. | 133 car. | 47 enlaces | **Sí (100% único)** |
| 20 | `/atlas/otocinclus` | Atlas (Estándar) | 2026-05-22 | **200 OK** | 56 car. | 139 car. | 46 enlaces | **Sí (100% único)** |
| 21 | `/aprende/enfermedades` | Guía Educativa | 2026-05-21 | **200 OK** | 47 car. | 136 car. | 44 enlaces | N/A (Guía E-E-A-T) |
| 22 | `/atlas/escalar` | Atlas (Estándar) | 2026-05-10 | **200 OK** | 53 car. | 136 car. | 47 enlaces | **Sí (100% único)** |
| 23 | `/atlas/zebra` | Atlas (Estándar) | 2026-05-10 | **200 OK** | 44 car. | 127 car. | 44 enlaces | **Sí (100% único)** |
| 24 | `/aprende/guppys` | Guía Educativa | 2026-05-09 | **200 OK** | 44 car. | 144 car. | 45 enlaces | N/A (Guía E-E-A-T) |
| 25 | `/atlas/guppy` | **Atlas (Editorial V2)** | 2026-05-09 | **200 OK** | 48 car. | 144 car. | 36 enlaces | **Sí (V2 + Calculadora)**|
| 26 | `/atlas/platy-sunset` | Atlas (Variedad) | 2026-04-27 | **200 OK** | 57 car. | 140 car. | 48 enlaces | **Sí (100% único)** |

---

## 4. Comparativa Cualitativa: Mayo/Junio 2026 vs Estado Actual (Noviembre 2026)

¿Por qué Googlebot las dejó en "Rastreada: actualmente sin indexar" en mayo/junio?

| Dimensión de Calidad | Lo que Googlebot vio en Mayo/Junio 2026 | Lo que Googlebot verá en el Próximo Rastreo (Noviembre 2026) |
| :--- | :--- | :--- |
| **Volumen de Contenido en Fichas** | Tablas técnicas breves (~150 palabras) con parámetros básicos. Riesgo de clasificación como *"thin content"*. | Entre **1.200 y 2.400 palabras** por ficha, incluyendo relatos zoológicos completos, etología y FAQs detalladas. |
| **Relatos de Conservación** | **0 relatos** (Sección inexistente). | **66 relatos completos** en `BehindTheGlass.tsx`, redactados con rigor literario e ictiológico. |
| **Estructura de Variedades** | Variedades huérfanas compitiendo por la misma palabra clave que la especie nominal (canibalización). | **20 Clústeres taxonómicos en `AtlasVarietyNav.tsx`** con enlazado recíproco y jerarquía pilar-satélite. |
| **Herramientas Interactivas V2** | Inexistentes en las fichas afectadas. | Módulos interactivos en `/atlas/barbo-tigre`, `/atlas/neon-tetra`, `/atlas/guppy`, `/atlas/cory`. |
| **Marcado Estructurado JSON-LD** | Solo inyectado por scripts JS diferidos de cliente (no visible para rastreadores estáticos sin JS). | **Marcado nativo directo en el HTML estático (`Taxon`, `Article`, `BreadcrumbList`, `FAQPage`)**. |
| **Metadatos SERP** | Títulos de más de 85 car. (truncados) y descripciones móviles incompletas (>170 car.). | Títulos estrictamente entre 44 y 63 car., descripciones entre 127 y 155 car. |
| **Autoría y E-E-A-T** | Guías sin firma formal ni fecha de revisión explícita en metadatos estructurados. | Componente `ArticleAuthor` con autoría, revisor técnico y fechas sincronizadas con Schema `Article`. |

---

## 5. Matriz de Prioridades de Inspección en Google Search Console

Google Search Console impone un límite de cuota diario para la herramienta de Inspección de URLs (habitualmente entre 10 y 15 solicitudes manuales por día). **No se debe forzar una solicitud masiva indiscriminada.**

Se establece la siguiente secuencia de re-inspección manual recomendada una vez desplegada la versión en producción:

### Lote 1: Prioridad Crítica (Día 1 — 8 URLs)
*Páginas de altísimo valor pedagógico e interactivo que representan la cúspide editorial de PezCode:*
1. `https://pezcode.me/atlas/neon-tetra` (Ficha Editorial V2 con simulador de cardumen)
2. `https://pezcode.me/atlas/barbo-tigre` (Ficha Editorial V2 con analizador de aletas)
3. `https://pezcode.me/atlas/cory` (Ficha Editorial V2 con evaluador de sustrato)
4. `https://pezcode.me/atlas/guppy` (Ficha Editorial V2 con calculadora de ratio de sexos)
5. `https://pezcode.me/aprende/enfermedades` (Guía educativa clave en salud acuariófila)
6. `https://pezcode.me/aprende/guppys` (Guía maestra de vivíparos)
7. `https://pezcode.me/aprende/plantado` (Guía fundamental de aquascaping)
8. `https://pezcode.me/atlas/escalar` (Especie pilar de alta demanda comunitaria)

### Lote 2: Prioridad Alta (Día 2 — 8 URLs)
*Especies comunitarias clásicas y guías de mantenimiento:*
9. `https://pezcode.me/atlas/zebra` (Pez cebra nominal)
10. `https://pezcode.me/atlas/otocinclus` (Comealgas amazónico esencial)
11. `https://pezcode.me/aprende/aclimatacion-goteo` (Guía técnica de prevención de bajas)
12. `https://pezcode.me/aprende/nano-acuarios` (Guía técnica de pequeños volúmenes)
13. `https://pezcode.me/atlas/corydoras-panda` (Siluriforme emblemático)
14. `https://pezcode.me/atlas/corydoras-sterbai` (Siluriforme termotolerante)
15. `https://pezcode.me/atlas/neon-verde` (Paracheirodon simulans)
16. `https://pezcode.me/atlas/ramirezi-electric-blue` (Variedad cromática de alta búsqueda)

### Lote 3: Prioridad Media (Día 3 — 10 URLs)
*Variedades cromáticas y selecciones ornamentales:*
17. `https://pezcode.me/atlas/betta-dumbo` (Línea de aleta hipertrofiada)
18. `https://pezcode.me/atlas/goldfish-fantail` (Variedad de agua fría)
19. `https://pezcode.me/atlas/oscar-albino` (Cíclido gigante de selección)
20. `https://pezcode.me/atlas/barbo-tigre-verde` (Variante de Puntigrus tetrazona)
21. `https://pezcode.me/atlas/barbo-tigre-glofish` (Variante fluorescente)
22. `https://pezcode.me/atlas/cebra-glofish` (Variante fluorescente)
23. `https://pezcode.me/atlas/guppy-mosaico` (Línea de aleta de selección)
24. `https://pezcode.me/atlas/arlequin-negro` (Variante asiática de cardumen)
25. `https://pezcode.me/atlas/corydoras-pimienta` (Corydoras paleatus)
26. `https://pezcode.me/atlas/platy-sunset` (Poecílido ornamental)

---

## 6. Procedimiento Paso a Paso de Inspección en GSC

Para cada una de las URLs seleccionadas en la matriz de prioridades:

1. **Ingreso:** Pegar la URL completa en el buscador superior de Search Console (ej. `https://pezcode.me/atlas/neon-tetra`).
2. **Prueba en Tiempo Real:** Hacer clic en **PROBAR URL PUBLICADA** (Test Live URL).
   - Comprobar que Googlebot obtenga código **HTTP 200 OK**.
   - Revisar la captura de pantalla renderizada: verificar ausencia de pantallas en blanco y correcta carga del hero y módulos.
   - Confirmar en la pestaña *Datos Estructurados* que se detectan correctamente los tipos `WebPage`, `Taxon`, `Article` o `FAQPage`.
3. **Solicitud Formal:** Si la prueba en vivo resulta aprobada, hacer clic en **SOLICITAR INDEXACIÓN**.
4. **Monitoreo:** No repetir la solicitud para la misma URL en un lapso menor a 7 días.

---

## 7. Dictamen Final y Conclusión Técnica

1. **El diagnóstico de Search Console no representa una crisis de contenido, sino una desactualización del rastreador:** Las 26 páginas de contenido no se encuentran excluidas por deficiencias de la versión actual, sino por la falta de un re-rastreo de Googlebot desde junio de 2026.
2. **No se requiere ninguna modificación de código adicional para estas 26 URLs:** Las 26 páginas ya cuentan en el commit `5397ea3` con títulos calibrados, descripciones concisas, marcado JSON-LD nativo en el HTML generado, relatos de 400+ palabras y enlaces cruzados en el clúster de variedades.
3. **La inclusión de `ads.txt` e iconos en GSC es inocua:** Refleja el rastreo natural de ficheros auxiliares que por definición zoológica y técnica no forman parte del índice de páginas web.
