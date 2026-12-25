# PEZCODE — MODELO EDITORIAL Y ARQUITECTURA DE CONTENIDO V2 (RECTIFICADO)

**Fecha de revisión:** 31 de octubre de 2026  
**Propósito:** Definir la arquitectura editorial V2 para `/atlas/[fishId]` que reemplace el plantillado repetitivo (actualmente el **76.3 %** de las palabras de cada ficha) por contenido específico, seguro para el bienestar animal y científicamente consistente, **manteniendo las 66 fichas y URLs existentes, el esquema actual de Supabase (`public.fish`), las políticas RLS y la exportación estática (`output: 'export'`)**.

---

## 1. PRINCIPIOS DE DISEÑO Y RESTRICCIONES PRESERVADAS

1. **Cero eliminación de fichas y cero cambios masivos de URL:** Las 66 rutas de `/atlas/[fishId]` permanecen activas y accesibles.
2. **Cero modificaciones en Supabase y RLS:** `lib/fishService.ts` continúa leyendo `public.fish` mediante la clave pública anónima en tiempo de compilación estática.
3. **Cero invención de parámetros o referencias:** El Modelo V2 utiliza los parámetros ya existentes en la base de datos o marca explícitamente como *"pendiente de verificación científica"* cualquier discrepancia entre la base de datos y `fishUniqueContent.ts` hasta su contraste con fuentes primarias (FishBase / SeaLifeBase).
4. **Diferenciación estructural entre Especies Base (35 fichas) y Variedades Comerciales (31 fichas):**
   - En lugar de renderizar los mismos 840 vocablos de plantilla en una especie base (`/atlas/betta`) y en sus variedades (`/atlas/betta-halfmoon`, `/atlas/betta-crowntail`, `/atlas/betta-plakat`, `/atlas/betta-dumbo`), el Modelo V2 dota a cada tipo de ficha de una **arquitectura de secciones propia**:
     - **Perfil Tipo A (Especie Biológica Base — 35 URLs):** Ficha integral de biología, hábitat natural, ingeniería del acuario, nutrición trófica, etología/compatibilidad, reproducción, prevención específica y selector comparativo de sus variedades comerciales.
     - **Perfil Tipo B (Variedad Comercial / Morfológica — 31 URLs):** Ficha enfocada en el origen genético/selectivo de la variedad, estándar morfológico o cromático, cuidados diferenciales derivados de su mutación (ej. sensibilidad al flujo en aletas *Halfmoon* o *Dumbo*, problemas de natación en variedades *Balón*, fotosensibilidad en *Albinos*, marco regulatorio en *GloFish*), vinculada a la ficha de la especie nominal sin repetir bloques genéricos de ciclado o enfermedades.

---

## 2. ARQUITECTURA DE 4 CAPAS DEL MODELO EDITORIAL V2

```mermaid
flowchart TD
    DB[("Supabase: public.fish\n(66 fichas existentes intactas)")] --> CapaA["Capa A: Normalización y Validación\n(Fuente Única de Parámetros y Grupo Biológico)"]
    CapaB["Capa B: Contenido Editorial Específico\n(Arquitectura de secciones adaptada a cada especie)"] --> Render["Renderizador Modular V2\n(app/atlas/[fishId]/page.tsx)"]
    CapaA --> Render
    CapaC["Capa C: Fuentes Verificadas y Revisión\n(FishBase / SeaLifeBase y Estado de Verificación)"] --> Render
    CapaD["Capa D: Módulos UI por Intención de Búsqueda\n(Comparador de Especies, Cardumen, Variedades)"] --> Render
```

### CAPA A — Datos Estructurados Verificables (`SpeciesStructuredRecord`)
Resuelve de raíz los errores de categorización (`'Agua Fría'`, `'Invertebrados'`, `'Siluriformes'`, `'Lochas'`, `'Cíclidos Enanos'`, `'Killis'`) y las contradicciones numéricas entre cabecera y cuerpo:

```typescript
export type BiologicalGroup =
  | 'laberintidos'
  | 'ciprinidos-cardumen'
  | 'loricaridos'
  | 'siluriformes-corydoras'
  | 'lochas-cobitidos'
  | 'caracidos-tetras'
  | 'ciclidos-enanos'
  | 'ciclidos-medianos-grandes'
  | 'viviparos-pecilidos'
  | 'killis'
  | 'agua-fria'
  | 'gyrinocheilidos'
  | 'invertebrados';

export interface SpeciesStructuredRecord {
  id: string;                        // Mantiene exactamente los 66 IDs actuales
  recordType: 'especie-base' | 'variedad-comercial';
  parentSpeciesId?: string;          // Ej. 'betta' en 'betta-halfmoon'
  biologicalGroup: BiologicalGroup;  // Sustituye los condicionales defectuosos de fish.category

  // Parámetros tomados de la Fuente Única de Verdad (sin contradicción en el cuerpo)
  verifiedParams: {
    temp: string;
    ph: string;
    gh: string;
    minAquarium: string;
    hasParameterDiscrepancyToVerify: boolean; // Flag de auditoría cuando DB != fishUniqueContent
    discrepancyNote?: string;
  };
}
```

### CAPA B — Contenido Editorial Específico sin Plantillas Rígidas (`SpeciesEditorialV2`)
Cada ficha define únicamente las secciones pertinentes a su intención de búsqueda y biología real, prohibiendo:
1. La interpolación mecánica de frases (`donde habita en {fish.habitat.toLowerCase()}.`).
2. Las recomendaciones médicas universales (`termoterapia a 30°C + medicamento específico`).
3. Las estadísticas sin fuente (`90%`, `60%`, `30%`, `300 millones`).
4. Los enlaces forzados a otras especies (`/aprende/guppys` en especies no vivíparas).

```typescript
export interface EditorialSectionBlock {
  id: string;
  title: string;                     // Encabezado H2/H3 específico de la especie
  bodyParagraphs: string[];          // Prosa 100 % redactada, sin concatenar campos con .toLowerCase()
  technicalCallout?: {
    tone: 'info' | 'warning' | 'danger';
    title: string;
    text: string;
  };
}

export interface SpeciesEditorialV2 {
  fishId: string;
  searchIntentTarget: string;        // Qué problema real viene a resolver el lector de esta URL
  leadSummary: string;               // Síntesis inicial específica
  sections: EditorialSectionBlock[]; // Orden y temática propios de la especie (no plantilla fija)
  specificFAQs: Array<{
    question: string;
    answer: string;
    relatedGuideHref?: string;       // Solo si existe una guía genuinamente pertinente en /aprende
  }>;
}
```

### CAPA C — Fuentes y Estado de Verificación Científica (`SpeciesCitationRecord`)
Distingue con rigor entre fuentes primarias/bases de datos verificadas y enlaces genéricos que deben reemplazarse:

```typescript
export interface SpeciesCitationRecord {
  fishId: string;
  verificationStatus: 'verificado-db-especifica' | 'requiere-reemplazo-enlace-generico' | 'pendiente-asignar-fuente';
  primaryDatabaseUrl?: string;       // Ej. https://www.fishbase.se/summary/4778 o SeaLifeBase
  taxonomicNotes?: string;
}
```
- **Regla estricta:** En las **41 fichas sin cita** (10 especies salvajes + 31 variedades) y en las **11 fichas que enlazan a biografías de Wikipedia** (`Hans_A._Baensch`, `Herbert_R._Axelrod`), no se inventan referencias bibliográficas; se vinculan exclusivamente a su registro verificable en **FishBase / SeaLifeBase** (cuando ha sido verificado en el catálogo) o se mantienen marcadas en el inventario interno hasta su validación manual.

### CAPA D — Módulos UI Especializados por Intención de Búsqueda
En lugar de repetir las mismas tarjetas decorativas en las 66 fichas, se habilitan componentes específicos según la necesidad biológica del animal:
1. **`SetupAndFlowModule` (Hidráulica, Temperatura y Cobertura):** Para especies de aguas lentas y respiración aérea accesoria (`/atlas/betta`, `/atlas/gourami-perla`, `/atlas/killi-payaso`).
2. **`SchoolingAndConvivenciaMatrix` (Dinámica de Cardumen y Convivencia):** Para especies gregarias activas o jerárquicas (`/atlas/barbo-tigre`, `/atlas/neon-tetra`, `/atlas/borrachito`, `/atlas/arlequin`, `/atlas/zebra`).
3. **`BottomDwellerAndLookalikeModule` (Identificación, Sustrato y Madera/Biofilm):** Para loricáridos, siluriformes y lochas de fondo (`/atlas/ancistrus`, `/atlas/otocinclus`, `/atlas/corydoras-panda`, `/atlas/kuhli`).
4. **`InvertebrateSafetyModule` (Muda, Parámetros Osmóticos y Alerta de Cobre):** Exclusivo para `/atlas/cherry`, `/atlas/gamba-blue-velvet` y `/atlas/gamba-red-fire`.
5. **`RelatedVarietiesNavigator` (Navegador Cruzado entre Especie Base y sus Variedades):** Conecta limpiamente la especie nominal con sus fichas de variedades existentes en `/atlas/[fishId]` sin eliminar ninguna URL.
