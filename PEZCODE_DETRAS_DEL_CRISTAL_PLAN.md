# Plan Maestro de Integración Editorial: «Detrás del Cristal» (PezCode Fase 16)

## 1. Visión y Objetivos Editoriales
«Detrás del cristal» es una colección narrativa y técnico-biológica original de PezCode compuesta por **66 relatos únicos**, uno por cada una de las 66 especies y variedades catalogadas en el Atlas (incluyendo 3 invertebrados de agua dulce).

Su propósito principal es unir el rigor científico, la bioética de bienestar animal y la empatía humana mediante historias creíbles protagonizadas por acuaristas cotidianos que enfrentan desafíos reales, misterios conductuales o errores de mantenimiento plausibles.

Cada entrega se estructura en dos niveles inseparables:
1. **El relato literario (500 a 900 palabras):** Narrativa inmersiva con personajes con nombre, localidad, conflicto central verosímil y desenlace pedagógico variado (aprendizajes tras pérdidas, adaptaciones continuas, éxitos reproductivos).
2. **Lo que queda detrás de la historia (100 a 180 palabras):** Síntesis biológica y veterinaria que desglosa el contexto natural, las señales observables, los factores de control del acuario, las pautas de actuación razonables, los errores que agravan el cuadro y los criterios de derivación veterinaria especializada.

---

## 2. Invariante de Transparencia Editorial y Cumplimiento AdSense
PezCode rechaza taxativamente la generación masiva de contenido de baja calidad ("thin content") y las reseñas falsas ("fake testimonials").

Todo relato incluye de forma explícita y visible el descargo ético:
> *«Relato recreado con fines educativos. Personajes ficticios y situaciones inspiradas en problemas plausibles de acuariofilia.»*

Bajo ninguna circunstancia se presentan estos textos como testimonios reales de clientes, experiencias clínicas del administrador del sitio ni afirmaciones infalibles.

---

## 3. Arquitectura de Módulos de Datos
Para garantizar la mantenibilidad, rendimiento y aislamiento del código, los 66 relatos se distribuyen en 10 módulos temáticos bajo `app/atlas/stories/`:

| Módulo | Archivo | Especies | Ejemplos |
| :--- | :--- | :---: | :--- |
| **1. Loricáridos y Comedores** | `loricariidsAndAlgae.ts` | 6 | Ancistrus, CAE, Otocinclus, Otocinclus zebra, SAE, Falso zorro |
| **2. Ciprínidos y Barbos** | `cyprinidsAndBarbs.ts` | 8 | Barbo tigre (4 vars.), Pez cebra (2 vars.), Rasbora arlequín (2 vars.) |
| **3. Bettas y Anabántidos** | `bettasAndAnabantoids.ts` | 6 | Betta splendens (5 variedades: VT, CT, Dumbo, HM, PK), Gourami perla |
| **4. Peces Vivíparos** | `livebearers.ts` | 10 | Guppy (3 vars.), Molly (2 vars.), Xipho (2 vars.), Platy (3 vars.) |
| **5. Coridoras y Lochas** | `corydorasAndLoaches.ts` | 6 | Corydoras (Paleatus, Panda, Pimienta, Sterbai), Locha kuhli (2 vars.) |
| **6. Invertebrados** | `invertebrates.ts` | 3 | Gamba Red Cherry, Blue Velvet, Red Fire |
| **7. Agua Fría** | `coldwater.ts` | 4 | Goldfish común, Fantail, Ranchu, Telescopio / Black Moor |
| **8. Cíclidos y Discos** | `cichlidsAndDiscus.ts` | 11 | Escalar (3 vars.), Pez disco (3 vars.), Pez Óscar (3 vars.), Cíclido limón (2 vars.) |
| **9. Cíclidos Enanos** | `dwarfCichlids.ts` | 5 | Mikrogeophagus ramirezi (Nominal, Balón, Electric Blue, Golden, Dark Knight) |
| **10. Tetras y Killis** | `tetrasAndKillis.ts` | 7 | Tetra neón (3 vars.), Borrachito (2 vars.), Pez hacha, Killi payaso |
| **TOTAL** | **10 módulos** | **66** | **Catálogo completo 100% cubierto** |

El punto de entrada unificado `app/atlas/stories/index.ts` expone métodos fuertemente tipados:
- `getStoryByFishId(fishId: string): BehindTheGlassStory | undefined`
- `getAllStories(): BehindTheGlassStory[]`
- `hasStory(fishId: string): boolean`

---

## 4. Componente de Interfaz de Usuario: `BehindTheGlass.tsx`
El componente reutilizable (`components/BehindTheGlass.tsx`) cuenta con:
- **Lectura progresiva:** Muestra los dos primeros párrafos de apertura y permite expandir/contraer la lectura completa con botón táctil accesible (`aria-expanded`).
- **Tipografía editorial:** Fuente serif cálida de alta legibilidad, drop cap estilizada y espaciado adaptativo.
- **Cuadro técnico «Lo que queda detrás de la historia»:** Desglose en tarjetas modulares oscuras con iconos semánticos de Lucide React para contexto, señales, checklist, acciones razonables y errores a evitar.
- **Nota médica/veterinaria:** Alerta diferenciada para criterios de derivación clínica.
- **Fuentes académicas auditables:** Enlaces externos indexables a bases zoológicas reconocidas (FishBase, Seriously Fish, IUCN, Zootaxa, etc.).
- **Responsividad estricta:** 0 desbordamiento horizontal en viewports de 320px a 1440px.

---

## 5. Estrategia de Integración en el Atlas
1. **Fichas Editorial V2 (`app/atlas/[fishId]/v2/components/FishDetailV2.tsx`):**
   - Incorporación en el índice de contenidos flotante (`TableOfContents` con ancla `#detras-del-cristal`).
   - Posicionamiento estratégico entre las herramientas interactivas de simulación y la sección de preguntas frecuentes.
2. **Fichas Estándar (`app/atlas/[fishId]/page.tsx`):**
   - Integración automática para las 60 fichas estándar entre la sección de datos clave y la sección de preguntas frecuentes ampliadas.

