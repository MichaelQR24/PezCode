# PEZCODE — FASE 17: HOJA DE RUTA DE RECOMENDACIONES EDITORIALES Y TÉCNICAS

Este documento consolida las recomendaciones estratégicas priorizadas resultantes de la auditoría exhaustiva de la colección **«Detrás del cristal»** y la evaluación de preparación para Google AdSense.

---

## 1. Acciones Inmediatas (Completadas y Verificadas en Fase 17)

Las siguientes mejoras críticas ya han sido implementadas en el código fuente y validadas con pruebas automatizadas en la rama de trabajo:

1. **Corrección de Indexabilidad Estática en `BehindTheGlass.tsx`**:
   - Se eliminó el desmontaje condicional `{isExpanded && remainingParagraphs.map(...)}`.
   - Se implementó un contenedor con divulgación progresiva accesible mediante clases Tailwind (`isExpanded ? 'space-y-4' : 'hidden'`) y atributos WAI-ARIA (`aria-expanded`, `aria-controls="story-extended-text"`, `aria-hidden={!isExpanded}`).
   - **Impacto**: El 100% del texto narrativo se pre-renderiza en el archivo HTML exportado, optimizando el rastreo por motores de búsqueda y la accesibilidad sin causar saltos de diseño (CLS).

2. **Erradicación de Fórmulas y Giros Repetitivos**:
   - Se identificaron y reescribieron los cierres didácticos forzados (*«[Personaje] aprendió que...»*) y expresiones recurrentes (*«el milagro...»*, *«cometí el error...»*) en las historias de *Betta Plakat*, *Black Molly*, *Escalar Azul*, *Pez Disco*, *Ramirezi Electric Blue*, *Tetra Neón* y *Killi Payaso*.
   - **Impacto**: Se elevó la naturalidad y madurez del estilo literario, reduciendo patrones formulaicos detectables por algoritmos de calidad.

3. **Eliminación de Lenguaje Sensacionalista**:
   - Se sustituyó la frase *«es una sentencia de muerte por estrés reproductivo»* en el relato de *Guppy* por una formulación zoológica rigurosa: *«genera un desgaste físico insostenible por estrés reproductivo»*.
   - **Impacto**: Cumplimiento del test de regresión `app/atlas/atlasEditorial.test.tsx` y adhesión a las directrices de sobriedad editorial de Google.

4. **Estabilización de Selectores en Playwright**:
   - Se sustituyeron localizadores dependientes del texto transitorio (`button:has-text("Leer historia completa")`) por selectores semánticos funcionales (`button[aria-controls="story-extended-text"]`).
   - **Impacto**: 30 de 30 pruebas E2E aprobadas en los 6 viewports normativos (320px, 375px, 390px, 768px, 1024px, 1440px) sin falsos positivos.

---

## 2. Recomendaciones a Corto y Medio Plazo (Fase de Consolidación Previa al Lanzamiento)

### 2.1. Ampliación Narrativa de las 10 Historias Concisas (P2)
Diez de las 66 historias presentan una extensión narrativa inferior a 400 palabras en su sección de relato (aunque su volumen total con el bloque técnico supera holgadamente las 600 palabras):
- `otocinclus-zebra` (377 palabras)
- `barbo-tigre-albino` (382 palabras)
- `barbo-tigre-verde` (388 palabras)
- `arlequin-negro` (368 palabras)
- `betta-crowntail` (378 palabras)
- `gourami-perla` (394 palabras)
- `guppy-endler` (359 palabras)
- `corydoras-pimienta` (392 palabras)
- `corydoras-sterbai` (351 palabras)
- `escalar-marmol` (397 palabras)

**Plan de acción**:
- Enriquecer la descripción sensorial del entorno fluvial originario (ej. los afluentes de corriente rápida en la selva peruana para el Otocinclus Zebra o los bancales de turba en Malasia para el Arlequín Negro).
- Desarrollar brevemente la interacción del personaje durante el proceso de aclimatación o ajuste del paisajismo, elevando la extensión de cada uno al rango óptimo de 450-550 palabras.

### 2.2. Enlazado Interno Contextual Hacia las Guías Educativas (P2)
Actualmente, las historias mencionan conceptos clave como el ciclado del nitrógeno, el estrés por aclimatación o patologías como el punto blanco (*Ich*).
- **Acción**: Incorporar hiperenlaces sutiles y no intrusivos desde el texto de la historia o desde la sección *«Pautas de actuación razonables»* hacia las 20 guías educativas existentes en PezCode:
  - Enlace a `/aprende/ciclado` en historias donde el acuario es nuevo.
  - Enlace a `/aprende/ich` en historias de vulnerabilidad térmica o dérmica.
  - Enlace a las herramientas interactivas (`/calculadoras`, `/compatibilidad`).

### 2.3. Evaluación de Marcado Estructurado Complementario (P3)
El Atlas de PezCode ya implementa el schema `Taxon` y `BreadcrumbList`.
- **Acción**: Evaluar si resulta conveniente añadir en el futuro un schema complementario de tipo `CreativeWork` o `Review` para el relato, asegurando que no interfiera ni sobrecargue los metadatos de entidad zoológica principal.

---

## 3. Recomendaciones a Largo Plazo (Estrategia de Comunidad y Rigor Continuo)

### 3.1. Programa de Colaboración Comunitaria «Tu Historia Detrás del Cristal»
- Permitir a acuaristas experimentados enviar anécdotas reales de su trayectoria a través de un formulario de contacto o buzón editorial (`contacto@pezcode.me`).
- Cada propuesta debe someterse a una revisión zoológica estricta antes de ser adaptada por el equipo de redacción para garantizar que no transmita mitos ni malas prácticas.

### 3.2. Panel Consultivo Veterinario para Notas Especializadas
- Las notas de derivación veterinaria incorporadas en el bloque técnico (*«Cuándo derivar a atención especializada»*) son un diferenciador de valor incalculable frente a blogs aficionados.
- Se sugiere establecer convenios de revisión periódica con veterinarios colegiados especializados en animales exóticos e ictiopatología para mantener actualizadas las recomendaciones farmacológicas y terapéuticas.

---

## 4. Cuadro de Prioridades y Cronograma

| Acción | Prioridad | Esfuerzo | Estado |
|---|:---:|:---:|:---:|
| **DOM estático en BehindTheGlass.tsx** | P1 | Bajo | **Completado (Fase 17)** |
| **Erradicación de clichés formulaicos** | P1 | Medio | **Completado (Fase 17)** |
| **Pruebas E2E en 6 viewports** | P1 | Medio | **Completado (Fase 17)** |
| **Enriquecimiento de 10 historias concisas** | P2 | Medio | Planificado para próxima iteración |
| **Enlaces internos cruzados hacia /aprende** | P2 | Bajo | Planificado para próxima iteración |
| **Comunidad y envío de historias** | P3 | Alto | Estrategia a medio/largo plazo |
| **Validación por panel veterinario colegiado** | P3 | Continuo | Estrategia de gobernanza permanente |

