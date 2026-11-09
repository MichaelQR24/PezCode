# PezCode — Auditoría del Grafo de Enlaces Internos y Arquitectura Web
## Fase 21: Estructura Hub-and-Spoke, Silos Semánticos y Flujo de PageRank

**Fecha:** 8 de noviembre de 2026  
**Dominio Oficial:** `https://pezcode.me`  
**Total Enlaces Internos Únicos Auditados:** 109  
**Enlaces Rotos Detectados:** 0 (100% de integridad)  
**Profundidad Máxima de Rastreo (Crawl Depth):** 3 clics desde la Home  

---

## 1. Topología del Grafo: Arquitectura Hub-and-Spoke de PezCode

PezCode utiliza una topología en **estrella jerárquica con mallas horizontales por silos temáticos** (Hub-and-Spoke con Siloing Horizontal), lo que optimiza la distribución de equidad de enlace (*PageRank interno*) y reduce la profundidad de rastreo:

```mermaid
graph TD
  Home["Home (https://pezcode.me) [Hub Principal]"] --> Atlas["/atlas (Hub del Catálogo)"]
  Home --> Aprende["/aprende (Hub Educativo)"]
  Home --> Calculadoras["/calculadoras (Herramientas)"]
  Home --> Compatibilidad["/compatibilidad (Laboratorio)"]
  Home --> Diagnostico["/diagnostico (Salud)"]

  Atlas --> FishV2["6 Especies Editorial V2"]
  Atlas --> FishStandard["60 Especies Estándar"]

  subgraph SilosVariedades ["Clústeres Horizontales Taxonómicos (AtlasVarietyNav)"]
    FishV2 <-->|"Enlaces Recíprocos"| FishStandard
  end

  Aprende --> Guias["20 Guías Maestras"]

  Guias -.->|"Puentes Contextuales (ARTICLE_RELATED_CONFIG)"| FishV2
  Guias -.->|"Puentes Contextuales"| FishStandard
  Guias -.->|"Llamadas a la Acción"| Calculadoras
  Guias -.->|"Llamadas a la Acción"| Compatibilidad
  Guias -.->|"Llamadas a la Acción"| Diagnostico

  FishStandard -.->|"Enlaces en FAQs (Reproducción/Cuidados)"| Guias
  FishV2 -.->|"Enlaces en FAQs y Citas"| Guias
```

---

## 2. Los 4 Silos Principales y sus Flujos de Conexión

### Silo 1: Atlas de Especies (66 Fichas)
- **Nodo Hub:** `/atlas` (Catálogo con buscador en vivo y filtros por categoría/dificultad).
- **Conexiones descendentes:** Enlaces directos a las 66 fichas pre-renderizadas.
- **Malla horizontal de variedades (`components/AtlasVarietyNav.tsx`):**
  - Conecta 20 grupos taxonómicos (59 especies).
  - Resuelve la canibalización al crear un clúster donde la especie nominal actúa como pilar y las variedades como nodos secundarios vinculados recíprocamente.
- **Conexiones ascendentes/cruzadas hacia la biblioteca:** En la sección FAQ de cada ficha estándar, preguntas sobre reproducción o ciclado enlazan de forma contextual a:
  - `/aprende/guia-viviparios` (para Guppys, Mollys, Platys, Espadas).
  - `/aprende/guia-tetras` (para Neones, Cardenales, Borrachitos).
  - `/aprende/reproduccion-ciclidos` (para Escalares, Discos, Ramirezis).
  - `/aprende/gambas-neocaridinas` (para Cherry, Blue Velvet, Red Fire).
  - `/aprende/guia-corydoras` (para Corydoras Panda, Sterbai, Pimienta).
  - `/aprende/guia-loricariidos` (para Ancistrus, Otocinclus).

### Silo 2: Biblioteca Educativa Aprende (20 Guías)
- **Nodo Hub:** `/aprende`.
- **Conexiones descendentes:** Enlaces hacia las 20 guías de lectura.
- **Puentes Contextuales hacia el Atlas (`ARTICLE_RELATED_CONFIG`):**
  Cada guía carga dinámicamente un bloque destacado de "Especies Relacionadas con esta Guía":
  - `guia-tetras` $\rightarrow$ Enlaza a `/atlas/neon-tetra`, `/atlas/borrachito`, `/atlas/cardenal`.
  - `guia-corydoras` $\rightarrow$ Enlaza a `/atlas/cory`, `/atlas/corydoras-panda`, `/atlas/corydoras-sterbai`.
  - `guia-loricariidos` $\rightarrow$ Enlaza a `/atlas/ancistrus`, `/atlas/otocinclus`.
  - `ciclado` $\rightarrow$ Enlaza a `/atlas/zebra`, `/atlas/guppy`.
  - `ich` $\rightarrow$ Enlaza a `/atlas/ancistrus`, `/atlas/corydoras-panda`, `/atlas/betta`.
- **Puentes hacia Herramientas:** Cada guía cuenta con un botón de llamada a la acción contextual hacia la herramienta pertinente (`/calculadoras`, `/compatibilidad`, `/diagnostico`).

### Silo 3: Herramientas Interactivas y Calculadoras
- `/calculadoras`: Conexión directa hacia fichas del Atlas que requieren litrajes específicos.
- `/compatibilidad`: Interconexión con las fichas del Atlas para contrastar biotopos y parámetros.
- `/diagnostico`: Vinculación bidireccional con las guías de salud `/aprende/ich` y `/aprende/enfermedades`.

### Silo 4: Páginas Institucionales y Legales
- `/sobre-nosotros`, `/seguridad`, `/contacto`, `/faq`, `/privacidad`, `/terminos`, `/cookies`, `/avisos`.
- Accesibles de forma permanente desde el pie de página (`Footer`) presente en todas las páginas, garantizando que el usuario y Googlebot siempre dispongan de un camino de regreso a las credenciales E-E-A-T de la plataforma.

---

## 3. Calidad de los Textos de Anclaje (Anchor Texts)

Google Search evalúa la relevancia del enlace a partir de las palabras que componen el ancla. PezCode cumple con una política estricta de **cero enlaces genéricos**:
- **Prohibido:** Enlaces con texto *"haz clic aquí"*, *"leer más"*, *"más información"*, *"link"*.
- **Implementado en PezCode:**
  - *"Ver ficha de Betta Halfmoon y parámetros"*
  - *"Consultar la guía maestra de Corydoras"*
  - *"Simulador de cardumen para Carácidos"*
  - *"Calculadora de litraje y volumen neto"*
  - *"Diagnóstico clínico asistido"*

---

## 4. Auditoría de Integridad de Enlaces y Profundidad

- **Enlaces rotos (Broken Links):** Se ejecutó `scripts/audit-fase18-routes.js` sobre los 108 artefactos pre-renderizados en `out/`, evaluando 109 destinos únicos de hipervínculos internos. **Resultado: 0 enlaces rotos (100% de respuestas válidas con código HTTP 200)**.
- **Profundidad de Rastreo (Crawl Depth):**
  - Nivel 0: `https://pezcode.me` (Home).
  - Nivel 1: `/atlas`, `/aprende`, `/calculadoras`, `/compatibilidad`, `/diagnostico`, `/sobre-nosotros`.
  - Nivel 2: Las 66 fichas de peces y las 20 guías educativas (alcanzables en 1 solo clic desde los hubs de nivel 1 o 2 clics desde la Home).
  - Nivel 3: Variedades satélite y lecturas cruzadas.
  - **Conclusión:** Cero páginas a 4 o más clics de profundidad. Toda la web es rastreable eficientemente dentro del presupuesto de rastreo (Crawl Budget) de Googlebot.

