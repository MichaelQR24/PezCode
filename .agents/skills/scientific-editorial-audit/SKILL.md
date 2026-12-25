---
name: scientific-editorial-audit
description: >-
  Audits aquarium fish content for taxonomic precision, animal welfare safety,
  evidence-backed maintenance claims, and absence of repetitive template boilerplate.
  Use when editing fish profiles, unique content, care guides, or veterinary recommendations.
---

# Scientific Editorial Audit Skill — PezCode

## Propósito y Cuándo Usar
Esta habilidad debe activarse obligatoriamente cuando se edite, cree o revise contenido sobre especies de peces en `app/peces/fishData.ts`, `app/peces/fishUniqueContent.ts`, guías en `app/aprende/` o diagnósticos en `app/diagnostico/`.

## Criterios de Rigor Científico y Bienestar Animal

### 1. Taxonomía Exacta y Nombres Científicos
- Consultar siempre fuentes de referencia zoológica internacional (Eschmeyer's Catalog of Fishes, FishBase).
- Ejemplos de correcciones históricas en PezCode:
  - *Petitella rhodostoma* (género aceptado frente al obsoleto *Hemigrammus rhodostomus*).
  - *Puntigrus tetrazona* (género aceptado para el Barbo Tigre frente al sinónimo *Capoeta tetrazona*).
  - *Ancistrus sp.* (evitar atribuir especies locales no determinadas como si fueran universales).
  - Clave slug: `killi-payaso` (no `kill-payaso`).

### 2. Aclaraciones Biológicas Críticas
- **Desarrollo en Invertebrados**: Las gambas *Neocaridina davidi* tienen desarrollo directo (eclosionan crías juveniles formadas, **nunca "zoeas"** marinas).
- **Cobre y Crustáceos**: Distinguir la suplementación nutricional traza (oligoelemento esencial presente en alimentos de calidad) de la toxicidad por sales de cobre libres usadas en medicamentos anti-algas/anti-parásitos.
- **Xilofagia en Loricáridos**: *Ancistrus* no es xilófago obligado ni digiere lignina/celulosa como nutriente principal. La madera proporciona refugio y sustrato para el pastoreo de biofilm microbiano (*Aufwuchs*).
- **Anillo blanco en gambas**: No es diagnóstico unívoco de GH/KH; suele estar asociado a problemas metabólicos multifactoriales de ecdisis (muda).
- **Patógenos vs Epibiontes**: *Scutariella* y *Vorticella* son protozoos/platelmintos simbiontes o ectoparásitos, **nunca bacterias**.

### 3. Prohibición de Tratamientos Peligrosos o Universales
- **Termoterapia generalizada**: No recomendar elevar la temperatura a 30°C universalmente. Esto reduce el oxígeno disuelto, acelera el metabolismo y puede ser letal para especies de aguas frescas (*Tanichthys albonubes*, *Corydoras paleatus*).
- **Sal en especies sensibles**: Nunca recomendar baños de sal para siluriformes desprovistos de escamas (*Corydoras*, *Ancistrus*) sin advertencia explícita de osmorregulación.

### 4. Detección de Afirmaciones Exageradas o Sin Respaldo
- Prohibido afirmar "revisado por veterinarios certificados" o "aprobado científicamente" si no se cuenta con una referencia bibliográfica auditable (DOI, autor, año).
- Evitar texto plantilla clonado entre fichas ("es un pez muy popular en acuarios comunitarios..."). Cada ficha debe aportar datos etológicos diferenciados.

## Herramienta de Auditoría
El proyecto cuenta con el script de auditoría científica:
```bash
node scripts/audit-scientific.js
```
Verifica automáticamente la ausencia de términos desacreditados, slugs incorrectos y discrepancias taxonómicas conocidas.
