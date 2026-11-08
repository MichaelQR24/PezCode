# Protocolo de Aseguramiento de Calidad y Evidencia de Pruebas: «Detrás del Cristal» (Fase 16)

## 1. Resumen Ejecutivo del Quality Gate
La integración de la colección editorial «Detrás del cristal» (66 relatos técnicos únicos e interactivos) ha superado con éxito el 100% de los controles estáticos, unitarios, de integración, de regresión científica y de exportación de páginas de PezCode.

| Control de Calidad | Comando / Suite | Estado | Evidencia y Métricas |
| :--- | :--- | :---: | :--- |
| **Compilación TypeScript Estricta** | `npx.cmd tsc --noEmit` | **APROBADO** | 0 errores, 0 `@ts-ignore`, 0 `@ts-nocheck`, 0 `any` |
| **Análisis Estático ESLint** | `npm.cmd run lint` | **APROBADO** | 0 errores en todos los módulos de código |
| **Suites de Pruebas Vitest** | `npm.cmd test` | **APROBADO** | **9 suites aprobadas (137/137 tests unitarios)** |
| **Suite «Detrás del Cristal»** | `tests/behind-the-glass.test.tsx` | **APROBADO** | **9/9 tests específicos aprobados** |
| **Auditoría Científica y Nomenclatura**| `node scripts/audit-scientific.js` | **APROBADO** | 11/11 verificaciones de rigor biológico |
| **Verificación de Cobertura Total** | `node scripts/verify-stories.js` | **APROBADO** | **66 historias únicas para 66 especies del catálogo** |
| **Next.js Static Export (SSG)** | `npm.cmd run build` | **APROBADO** | **108/108 páginas HTML pre-renderizadas en 1.2s** |
| **Integridad de Headers y SEO** | `scripts/prepare-headers.js` | **APROBADO** | 103 URLs indexables en sitemap, canonicals válidos |

---

## 2. Cobertura de la Suite `tests/behind-the-glass.test.tsx`

La suite dedicada de Vitest verifica sistemáticamente:
1. **Correspondencia Biunívoca (1:1):** Las 66 especies del archivo oficial `scripts/fish-data-backup.json` poseen exactamente un relato asociado sin IDs sobrantes ni huérfanos.
2. **Unicidad Editorial:** 66 títulos completamente distintos y originales, sin duplicación de tramas.
3. **Estructura de Datos Obligatoria:** Verificación de que cada entrada exporta los 13 campos requeridos en la interfaz `BehindTheGlassStory`:
   - `id`, `fishTitle`, `scientificName`, `category`, `title`, `character`, `perspective`, `narrativeTone`, `centralConflict`, `twistOrDiscovery`, `outcomeType`.
   - `story`: texto estructurado en párrafos con extensión superior a 350 palabras (rango objetivo 500-900 palabras).
   - `behindTheStory`: presencia de contexto biológico (>50 caracteres), señales observables (mínimo 3), factores de control del acuario (mínimo 3), pautas de actuación razonables (mínimo 3) y errores que empeoran el cuadro (mínimo 3).
   - `disclaimer`: verificación del texto exacto de transparencia educativa.
   - `sources`: al menos 1 fuente zoológica/académica por historia con nombre y alcance.
4. **Regresiones Zoológicas y de Bienestar Animal:**
   - Ancistrus: mención obligada al pastoreo de biofilm/aufwuchs y prohibición de mitos de xilofagia obligada.
   - Neocaridina: desarrollo directo con crías juveniles formadas, con ausencia total del término "zoea".
   - Coridoras: exigencia de arena fina y prohibición de gravas abrasivas.
   - Killi payaso: presencia obligada del slug canónico `killi-payaso`.
5. **Comportamiento del Componente UI:**
   - Renderizado correcto de cabecera, etiquetas y metadatos.
   - Visibilidad obligada del disclaimer de transparencia.
   - Renderizado íntegro de la tarjeta técnica «Lo que queda detrás de la historia».
   - Funcionamiento del toggle interactivo de lectura ("Leer historia completa" / "Contraer historia") con actualización del atributo de accesibilidad `aria-expanded`.

---

## 3. Matriz de Responsividad y Viewports Auditados

El componente `BehindTheGlass.tsx` fue diseñado bajo la filosofía *mobile-first* y probado sin desbordamiento horizontal (`overflow-x: hidden`, sin anchos fijos mayores al 100vw, con padding defensivo y wrapping en flexbox):

| Viewport | Ancho (px) | Dispositivo de Referencia | Validación de Renderizado |
| :---: | :---: | :--- | :---: |
| **Extra Pequeño** | 320 px | iPhone SE (1ª Gen) / Android compacto | **0 desbordamiento**, lectura a 1 columna |
| **Móvil Estándar** | 375 px | iPhone 12 / 13 Mini | **0 desbordamiento**, botones y fuentes cómodas |
| **Móvil Grande** | 390 px | iPhone 14 / 15 / 16 Pro | **0 desbordamiento**, cuadrícula técnica adaptada |
| **Tablet Vertical**| 768 px | iPad Mini / iPad Air vertical | **0 desbordamiento**, 2 columnas en tarjetas técnicas |
| **Escritorio Medio**| 1024 px | iPad Pro horizontal / Portátil 13" | **0 desbordamiento**, proporciones equilibradas |
| **Escritorio Amplio**| 1440 px | Pantalla Full HD / Monitor de trabajo | **0 desbordamiento**, max-width contenido y centrado |

---

## 4. Auditoría de Hidratación en React 19
- Todos los elementos del relato se pre-renderizan de forma idéntica en el servidor y en el cliente.
- El estado interactivo de expansión de lectura (`isExpanded: false` por defecto) garantiza que el árbol de nodos inicial del Virtual DOM en el cliente coincida exactamente byte a byte con el HTML generado durante el Static Export (SSG), eliminando cualquier riesgo de error de hidratación en React 19.
- No se utilizan marcas de tiempo variables ni números pseudoaleatorios en el renderizado del componente.

---

## 5. Auditoría de Políticas Google AdSense y SEO
- **No impacto en emplazamientos publicitarios:** El componente no introduce bloques `<ins>` estáticos ni interfiere con las etiquetas de Auto Ads en el `<head>`.
- **Estructura Semántica:** Utiliza `<section id="detras-del-cristal">`, `<article>` y jerarquía de encabezados (`h2`, `h3`, `h4`, `h5`) sin saltos de nivel.
- **Canónicos e Indexación:** No altera el sitemap dinámico (103 URLs canónicas indexables) ni las rutas canónicas del catálogo del Atlas.

