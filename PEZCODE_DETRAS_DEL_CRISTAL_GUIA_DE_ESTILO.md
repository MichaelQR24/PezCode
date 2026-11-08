# Guía de Estilo Editorial y Narrativa: «Detrás del Cristal»

## 1. Principios Fundamentales de la Colección

«Detrás del cristal» es una obra de literatura acuariófila y divulgación científica aplicada. Cada relato debe equilibrar la emoción de la narrativa humana con la exactitud zoológica de un tratado de ictiología.

### 1.1. Voz y Perspectiva
- **Variedad narrativa:** Se alternan perspectivas en primera persona (confesional y cercana), tercera persona limitada (analítica y compasiva), punto de vista observador (estético y metódico), estructura en *media res* (inicio en pleno clímax del problema) y diálogo dramático instructivo.
- **Tono honesto y empático:** Se huye del didacticismo condescendiente. Los personajes cometen errores comunes derivados de mitos populares o desinformación comercial, experimentan dudas y aprenden a través de la observación y el método experimental.
- **Desenlaces realistas:** La naturaleza no siempre ofrece finales de cuento de hadas. Aunque muchos relatos concluyen con el éxito técnico y la recuperación del animal, otros documentan aprendizajes dolorosos tras pérdidas irreparables o procesos de adaptación continua y enriquecimiento ambiental permanente.

---

## 2. Pautas Terminológicas y Rigor Biológico

### 2.1. Nombres Taxonómicos y Nomenclatura Binomial
- Los nombres científicos deben escribirse en cursiva (*Género especie*) con la inicial genérica en mayúscula y el epíteto específico en minúscula.
- Utilizar siempre la nomenclatura internacional aceptada por **Eschmeyer’s Catalog of Fishes** y **FishBase**:
  - *Puntigrus tetrazona* (y no el sinónimo obsoleto *Capoeta tetrazona*).
  - *Petitella rhodostoma* y *Hemigrammus bleheri* (diferenciadas claramente).
  - *Ancistrus sp.* para loricáridos indeterminados del comercio común.
  - Slug canónico del killi: `killi-payaso` (nunca `kill-payaso`).

### 2.2. Aclaraciones Biológicas Innegociables
1. **Desarrollo en Invertebrados (*Neocaridina davidi*):** La especie presenta desarrollo directo completo. De los huevos eclosionan réplicas anatómicas exactas en miniatura (crías juveniles bentónicas formadas); **jamás zoeas planctónicas marinas**.
2. **Función de la madera en loricáridos (*Ancistrus*):** La madera no se digiere como nutriente primario calórico (los peces no digieren eficientemente la celulosa como alimento exclusivo). El leño aporta refugio diurno, sustrato para el pastoreo continuo de biofilm microbiano (*Aufwuchs*) y fibra vegetal indigerible que estimula la motilidad gastrointestinal.
3. **Anillo blanco de la muerte en gambas:** No es un simple problema de "falta de calcio", sino un fallo mecánico multifactorial de la ecdisis provocado por variaciones bruscas de presión osmótica (TDS, GH) que hinchan los tejidos antes de que la cutícula vieja se despegue.
4. **Epibiontes vs Bacterias:** *Scutariella* es un platelminto temnocéfalo comensal y *Vorticella* es un protozoo ciliado. No son bacterias ni hongos y no deben tratarse con antibióticos, sino con baños osmóticos de sal controlados.
5. **Diferenciación térmica entre Neón y Cardenal:** *Paracheirodon innesi* es de aguas frescas (21°C a 24°C); alojarlo a 28-30°C junto a discos provoca agotamiento metabólico prematuro y muerte precoz.

### 2.3. Prohibición de Tratamientos Peligrosos
- **Cero baños de sal indiscriminados en siluriformes:** Prohibido prescribir sal común a especies desprovistas de escamas (*Corydoras*, *Ancistrus*) sin advertencia explícita de osmorregulación.
- **Cero termoterapia universal a 30°C:** No recomendar elevar la temperatura de forma generalizada; en peces de aguas frescas (*Danio rerio*, *Corydoras paleatus*, *Tanichthys*) el calor reduce el oxígeno y puede ser letal. En casos de sospecha de *Flavobacterium columnare*, el calor acelera la virulencia bacteriana.

---

## 3. Estructura de la Ficha «Detrás del Cristal»

Cada archivo exporta historias conformadas con la interfaz de TypeScript `BehindTheGlassStory`:

```typescript
export interface BehindTheGlassStory {
  id: string; // Slug único idéntico al catálogo (ej: 'betta-crowntail')
  fishTitle: string; // Nombre común normalizado
  scientificName: string; // Nomenclatura zoológica binomial
  category: string; // Categoría taxonómica / comercial
  title: string; // Título literario evocador y único
  character: string; // Nombre, profesión y ciudad del protagonista
  perspective: 'first_person' | 'third_person' | 'observer' | 'dialogue_driven' | 'in_media_res';
  narrativeTone: string; // Tono estilístico
  centralConflict: string; // Resumen del desafío o enigma inicial
  twistOrDiscovery: string; // Revelación biológica que desbloquea la solución
  outcomeType: 'success' | 'learning_through_loss' | 'ongoing_adaptation' | 'open_reflection';
  story: string; // 500-900 palabras en párrafos separados por doble salto de línea
  behindTheStory: {
    biologicalContext: string; // Contexto natural y adaptaciones evolutivas
    observableSignals: string[]; // Qué ve el cuidador en el acuario
    checklistFactors: string[]; // Parámetros y equipamiento a contrastar
    reasonableActions: string[]; // Pautas de intervención no lesivas
    errorsToAvoid: string[]; // Prácticas que agravan el problema
    veterinaryNote?: string; // Cuándo derivar a atención clínica exótica
  };
  disclaimer: string; // Descargo de transparencia y educación
  sources: Array<{ name: string; url?: string; scope: string }>; // Citas académicas
}
```

---

## 4. Política Anti-Contenido Duplicado
En especies con múltiples variedades ornamentales fijadas (ej. 5 variedades de *Betta splendens*, 4 variedades de *Puntigrus tetrazona*, 4 variedades de *Carassius auratus*, 5 variedades de *Mikrogeophagus ramirezi*), cada historia debe abordar una dimensión biológica, morfológica o fisiológica distinta:
- No clonar argumentos ni cambiar solo el nombre del protagonista.
- En variedades de aletas modificadas (*Dumbo*, *Halfmoon*, *Crowntail*, *Fantail*), enfocar los retos hidrodinámicos, el lastre y la aerofagia.
- En variedades cromáticas (*Albino*, *Black*, *GloFish*, *Golden*, *Pigeon Blood*), enfocar el fotoestrés, los melanóforos, el ciclo circadiano y la consanguinidad inmunológica.

