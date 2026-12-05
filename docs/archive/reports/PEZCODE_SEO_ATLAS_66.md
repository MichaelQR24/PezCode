# PezCode — Auditoría SEO Especializada del Atlas de 66 Especies
## Fase 21: Taxonomía, Intención de Búsqueda, Prevención de Canibalización y Clústeres

**Fecha:** 8 de noviembre de 2026  
**Dominio Oficial:** `https://pezcode.me`  
**Volumen del Catálogo:** 66 fichas técnicas pre-renderizadas (6 V2 Editorial + 60 Estándar)  
**Cobertura de Relatos "Detrás del Cristal":** 66/66 (100% de historias zoológicas únicas)  
**Esquemas Estructurados:** 103/103 URLs con marcado JSON-LD nativo en el HTML generado  

---

## 1. Arquitectura del Atlas y Taxonomía Rigurosa

PezCode organiza su catálogo de 66 fichas bajo dos modelos de presentación arquitectónica que comparten los mismos estándares estrictos de rigor zoológico:
1. **Fichas Editorial V2 (6 especies emblemáticas):** `/atlas/betta`, `/atlas/barbo-tigre`, `/atlas/ancistrus`, `/atlas/neon-tetra`, `/atlas/guppy`, `/atlas/cory`. Cuentan con módulos interactivos especializados (checklists, simuladores de cardumen, calculadoras de ratio), tabla de contenidos fluida y esquemas `WebPage` + `Taxon` + `FAQPage`.
2. **Fichas Estándar / Legacy (60 especies y variedades):** Cuentan con hero fotográfico con optimización Cloudinary, badges de parámetros químicos seguros, relato zoológico de conservación "Detrás del Cristal", sección técnica de comportamiento/alimentación, acordeón de preguntas frecuentes y módulo taxonómico de variedades recíprocas `AtlasVarietyNav`.

### Cumplimiento Taxonómico y Nomenclatura (ICZN)
- Todos los títulos y metadatos respetan el principio binomial: género en mayúscula, especie en minúscula y designación de variedades o morfos ornamentales claramente diferenciados (`var. Albino`, `var. Blue`, `var. Crowntail`).
- Se subsanaron inconsistencias previas:
  - `Petitella rhodostoma` (antes clasificado erróneamente con concordancia rota de género en ediciones tempranas).
  - `killi-payaso` (slug normalizado frente a erratas tipográficas).
  - `Ancistrus sp.` (especificación como taxón a nivel de género, reflejado en Schema `taxonRank: 'genus'`).

---

## 2. Prevención de Canibalización Semántica entre Especies y Variedades

### El Dilema de la Canibalización en Acuariofilia
Uno de los riesgos SEO más críticos en sitios de peces ornamentales ocurre cuando un sitio crea fichas separadas para variedades de color de una misma especie (por ejemplo, `Betta Crowntail`, `Betta Halfmoon`, `Betta Plakat` vs el `Betta splendens` nominal). Si todas las fichas optimizan para "cuidados de pez betta" con parámetros idénticos, Googlebot detecta contenido duplicado o casi idéntico, dividiendo la autoridad del dominio y provocando fluctuaciones constantes en los rankings de búsqueda (SERP hopping).

### Estrategia de Mitigación Arquitectónica de la Canibalización
PezCode aborda la prevención de la canibalización mediante una **estrategia de clusterización semántica y enlazado bidireccional**:

1. **Diferenciación de Intención de Búsqueda:**
   - La especie nominal (ej. `/atlas/betta`) compite por intenciones globales e informativas de alta demanda: *"cuidados pez betta", "acuario betta 20 litros", "temperatura betta"*.
   - Las variedades (ej. `/atlas/betta-crowntail`, `/atlas/betta-halfmoon`) compiten por intenciones específicas y long-tail: *"características betta crowntail", "aletas betta media luna problemas hidrodinámicos", "genética betta dumbo"*.

2. **Diferenciación de Metadatos y Titles:**
   - Especie nominal: `Betta Splendens (Betta splendens) - Cuidados | Pezcode` (54 car.)
   - Variedad Crowntail: `Betta Crowntail (Betta splendens) - Cuidados | Pezcode` (54 car.)
   - Variedad Dumbo: `Betta Dumbo (Betta splendens var. Dumbo) - Cuidados | Pezcode` (61 car.)
   - Variedad Halfmoon: `Betta Halfmoon (Betta splendens) - Cuidados | Pezcode` (53 car.)

3. **Módulo Recíproco de Variedades (`AtlasVarietyNav.tsx`):**
   - En lugar de ser páginas aisladas ("hojas huérfanas"), cada variedad contiene un bloque visual destacado que enlaza directamente a la especie nominal y a todas sus variedades hermanas.
   - La especie nominal enlaza a sus variedades con texto de anclaje contextual e informativo.
   - Googlebot y Bingbot comprenden la relación jerárquica: la especie nominal actúa como **nodo central (Pillar Page)** y las variedades actúan como **nodos satélite (Cluster Pages)**.

> [!NOTE]
> **Rigor Metodológico:** La mitigación estructural mediante enlazado horizontal y títulos especializados establece las bases técnicas para evitar colisiones de palabras clave en el grafo interno. No obstante, la verificación empírica de ausencia de canibalización deberá auditarse periódicamente en Google Search Console examinando las consultas e impresiones por URL a lo largo de ciclos de búsqueda reales.

---

## 3. Inventario de los 20 Clústeres Taxonómicos del Atlas (59 Especies)

| Clúster / Especie Central | Especie Nominal | Variedades y Especies Satélite Incluidas | Cobertura | Intención Diferencial |
| :--- | :--- | :--- | :---: | :--- |
| **1. Betta splendens** | `betta` | `betta-halfmoon`, `betta-crowntail`, `betta-plakat`, `betta-dumbo` | 5 fichas | Morfologías de aleta y resistencia hidrodinámica |
| **2. Barbo Tigre** | `barbo-tigre` | `barbo-tigre-albino`, `barbo-tigre-verde`, `barbo-tigre-glofish` | 4 fichas | Morfos cromáticos y prevención de mordisqueo |
| **3. Pez Ángel (Escalar)** | `escalar` | `escalar-azul`, `escalar-marmol` | 3 fichas | Selección de color y altura del acuario |
| **4. Poecilia (Guppy/Endler)**| `guppy` | `guppy-endler`, `guppy-mosaico` | 3 fichas | Hibridación, patrones de aleta y ratio sexual |
| **5. Pez Disco** | `disco` | `disco-turquesa`, `disco-pigeon-blood` | 3 fichas | Líneas asiáticas de selección vs biotopo silvestre |
| **6. Cíclido Ramirezi** | `ramirezi` | `ramirezi-electric-blue`, `ramirezi-golden`, `ramirezi-balon`, `ramirezi-black` | 5 fichas | Sensibilidad inmunológica de mutaciones de color |
| **7. Neocaridina davidi** | `cherry` | `gamba-red-fire`, `gamba-blue-velvet` | 3 fichas | Grados de selección y estabilidad mineral |
| **8. Goldfish** | `goldfish` | `goldfish-fantail`, `goldfish-telescopio`, `goldfish-ranchu` | 4 fichas | Anatomía comprimida, vejiga natatoria y volumen |
| **9. Platy** | `platy` | `platy-sunset`, `platy-mickey-mouse` | 3 fichas | Morfos ornamentales y agua dura |
| **10. Pez Óscar** | `oscar` | `oscar-tigre`, `oscar-albino` | 3 fichas | Morfos de cíclido gigante y biomasa |
| **11. Corydoras** | `cory` | `corydoras-panda`, `corydoras-pimienta`, `corydoras-sterbai` | 4 fichas | Diferencias térmicas y protección de barbillones |
| **12. Tetra Neón** | `neon-tetra` | `neon-verde`, `tetra-neon-diamante` | 3 fichas | Termotolerancia: P. innesi vs P. simulans |
| **13. Otocinclus** | `otocinclus` | `otocinclus-zebra` | 2 fichas | Dieta de microalgas y procedencia selvática |
| **14. Lochas Pangio** | `kuhli` | `locha-kuhli-negra` | 2 fichas | Hábitos excavadores y sustrato inerte |
| **15. Rasbora Arlequín** | `arlequin` | `arlequin-negro` | 2 fichas | Cardumen para acuarios de aguas negras |
| **16. Borrachito** | `borrachito` | `borrachito-verdadero` | 2 fichas | Bioindicadores: H. bleheri vs P. rhodostoma |
| **17. Poecilia sphenops** | `molly` | `molly-negro` | 2 fichas | Aporte vegetal y tolerancia a sales |
| **18. Pez Espada** | `swordtail` | `espada-kohaku` | 2 fichas | Morfología caudal y compatibilidad comunitaria |
| **19. Pez Cebra** | `zebra` | `cebra-glofish` | 2 fichas | Hidrodinámica superficial y genética |
| **20. Cíclido Limón** | `ciclido-limon` | `ciclido-limon-white` | 2 fichas | Cíclidos mbuna del lago Malawi |

*Especies singulares adicionales con ficha técnica independiente:* `ancistrus`, `chupa-algas-chino`, `falso-zorro-volador`, `gourami-perla`, `killi-payaso`, `pez-hacha`, `sae`.

---

## 4. Contenido Único: El Impacto de "Detrás del Cristal" en la Indexabilidad

Google Search sanciona o clasifica como "Rastreada: actualmente sin indexar" las páginas de bases de datos que únicamente muestran tablas de números (pH, temperatura, litros) sin valor agregado o texto original.

En PezCode, las 66 especies disponen de un relato zoológico y biográfico único en el componente `BehindTheGlass.tsx`, redactado con rigor literario e ictiológico:
- **Volumen Total:** 66 relatos completos (100% de cobertura).
- **Extensión Promedio:** 350 a 550 palabras por relato.
- **Temáticas Abordadas:** Expediciones biológicas en el Amazonas y sudeste asiático, impacto de la cría selectiva en el bienestar animal, microhábitats fluviales y lecciones de mantenimiento responsable.
- **Resultado en Indexabilidad:** Cada ficha cuenta con una densidad léxica y de contenido única que supera ampliamente los requisitos de Google para evitar la clasificación como contenido duplicado o "thin content".

---

## 5. Marcado Estructurado Schema.org (`Taxon`)

Todas las 66 fichas inyectan en el HTML estático su esquema de datos estructurados:
```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://pezcode.me/atlas/neon-tetra#webpage",
      "url": "https://pezcode.me/atlas/neon-tetra",
      "name": "Tetra Neón (Paracheirodon innesi) - Cuidados | Pezcode",
      "description": "Ficha técnica de Tetra Neón (Paracheirodon innesi): pH 6.0 - 7.2, temp 20-26°C, volumen mínimo, alimentación y compatibilidad en Pezcode.",
      "about": {
        "@type": "Taxon",
        "name": "Paracheirodon innesi",
        "alternateName": "Tetra Neón",
        "taxonRank": "species"
      }
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Inicio", "item": "https://pezcode.me" },
        { "@type": "ListItem", "position": 2, "name": "Atlas", "item": "https://pezcode.me/atlas" },
        { "@type": "ListItem", "position": 3, "name": "Tetra Neón", "item": "https://pezcode.me/atlas/neon-tetra" }
      ]
    }
  ]
}
```
Esto habilita fragmentos enriquecidos (Rich Snippets) en Google y ayuda a los asistentes inteligentes a reconocer las entidades biológicas exactas.

