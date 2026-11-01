# PEZCODE — ROADMAP DE CORRECCIÓN CRÍTICA, PILOTO V2 Y MONETIZACIÓN (RECTIFICADO)

**Fecha de revisión:** 31 de octubre de 2026  
**Rama de trabajo preparada:** `fix/editorial-critical-audit` (local, sin commits ni push).  
**Propósito:** Hoja de ruta técnica y editorial actualizada con los datos verificados de la Fase 0, garantizando exactitud científica, bienestar animal, conservación de las **66 fichas y URLs del Atlas** y las **20 guías de `/aprende`**, e integridad de Supabase/RLS.

---

## 1. QUÉ CONSERVAR, QUÉ CORREGIR (HOTFIX) Y QUÉ REDISEÑAR (V2)

| Categoría | Decisión Verificada |
| :--- | :--- |
| **Qué conservar intacto** | • Las **66 fichas y URLs existentes** en `/atlas/[fishId]` y las **20 guías** en `/aprende/[articleId]`.<br>• La base de datos `public.fish` en Supabase, las políticas RLS y la exportación estática (`output: 'export'`).<br>• El archivo `public/ads.txt` (verificado como existente y válido para `pub-3749149522926362`).<br>• Las calculadoras (`/calculadoras`), el simulador (`/compatibilidad`) y la herramienta de diagnóstico (`/diagnostico`). |
| **Qué corregir de inmediato mediante el Hotfix (Tarea C)** | • **Seguridad biológica y bienestar animal:** Retirar de `app/atlas/[fishId]/page.tsx` la recomendación universal de *"termoterapia (30°C) + medicamento específico"* para *Ich* (`L729`), que se estaba mostrando en invertebrados (`cherry`, `gamba-blue-velvet`, `gamba-red-fire`), peces de agua fría (`goldfish` x4) y peces sensibles sin escamas.<br>• **Mapeo de categorías (`fish.category`):** Corregir `guideMap` (`L226`) a plurales reales (`'Tetras'`, `'Loricáridos'`, `'Vivíparos'`, `'Cíclidos'`, `'Cíclidos Enanos'`, `'Siluriformes'`, `'Invertebrados'`), mapear `'Agua Fría'` para que los Goldfish no reciban dieta tropical de `>40% proteína` (`L644`), mapear `'Siluriformes'`/`'Lochas'` a cuidados de fondo, y añadir rama específica para `'Invertebrados'`.<br>• **Errores de especie en `fishUniqueContent.ts`:** Corregir la clave `'kill-payaso'` → `'killi-payaso'` (`L681`), y corregir los textos de `tetra-neon-diamante` (`L351`, que describía *Moenkhausia pittieri*), `borrachito-verdadero` (`L373`, que describía *Petitella georgiae*), `arlequin-negro` (`L516`, que describía *Trigonostigma espei*) y el apelativo *"Plecostomus Común"* en `ancistrus` (`L430`).<br>• **Interpolaciones rotas y estadísticas sin fuente:** Corregir las frases concatenadas con `.toLowerCase()` y dobles puntos (`..`) en `L403, 426, 670, 671, 780, 808, 873`; retirar las cifras sin respaldo (`30%` en `L526`, `90%` en `L749`, `60%` en `L764`, y `300 millones / 15 mil millones` en `L823-824`); hacer visible `careTip` (`L814`); y restringir el enlace a `/aprende/guppys` (`L903`) únicamente a especies vivíparas. |
| **Qué rediseñar progresivamente (Tareas D y E)** | • **Piloto Editorial V2 en 3 especies (`/atlas/betta`, `/atlas/barbo-tigre`, `/atlas/ancistrus`):** Implementar la arquitectura de secciones específicas definida en `docs/PEZCODE_PILOTO_TRES_ESPECIES.md` eliminando el 76.3 % de plantilla repetida.<br>• **Diferenciación entre Especies Base (35) y Variedades Comerciales (31):** Mantener las 66 URLs, pero dando a las 31 variedades una estructura centrada en genética, morfología y cuidados diferenciales en lugar de repetir los mismos bloques genéricos.<br>• **Monetización, TCF v2.3 y SEO técnico:** Eliminar la doble carga de `adsbygoogle.js` (`app/layout.tsx:73` vs `L88`), corregir o retirar `<ins data-ad-slot="auto">`, adoptar una CMP certificada con **IAB TCF v2.3** (desde el panel de Google AdSense), unificar la autoría real, retirar las afirmaciones sin evidencia sobre *"veterinarios"* e *"ictiólogos"* (`/seguridad`, `/contacto`), cambiar `@type: "BiologicalEntity"` por tipos válidos de Schema.org y sincronizar las fechas de JSON-LD y `sitemap.ts`. |

---

## 2. PLAN DE EJECUCIÓN PASO A PASO

### Paso 1: Revisión y Aprobación del Hotfix Mínimo (Tarea C)
1. El propietario revisa el diff propuesto en `docs/PEZCODE_AUDITORIA_EDITORIAL_ADSENSE.md` (Sección 3.2) para `app/atlas/fishUniqueContent.ts` y `app/atlas/[fishId]/page.tsx`.
2. Una vez autorizado, se aplica en la rama local `fix/editorial-critical-audit` y se valida con:
   - `npm run lint` (`eslint`)
   - `npx tsc --noEmit`
   - `npm run test` (`vitest`)
   - `npm run build` (`next build` estático de las 66 fichas)

### Paso 2: Implementación del Piloto Editorial V2 en las 3 Especies (`betta`, `barbo-tigre`, `ancistrus`) (Tarea E)
1. Crear el módulo tipado `app/atlas/editorialV2.ts` con las estructuras específicas de las 3 fichas piloto según `docs/PEZCODE_PILOTO_TRES_ESPECIES.md`.
2. Actualizar `app/atlas/[fishId]/page.tsx` para que, cuando la especie disponga de perfil Editorial V2, renderice su arquitectura de secciones propia (sin las secciones clónicas de *4 Enfermedades*, *6 Errores*, *Curiosidad #4* ni *6 FAQs genéricas*), conservando el hotfix como red de seguridad para las 63 fichas restantes mientras se migran por lotes.
3. Validar compilación estática, tipado y tests.

### Paso 3: Remediación de Monetización, Consentimiento TCF v2.3, E-E-A-T y Schema (Tarea D)
1. **Unificación del script de AdSense:** Dejar una única carga de `adsbygoogle.js` y retirar los bloques manuales `<ins data-ad-slot="auto">` inactivos y el rótulo publicitario engañoso de `AquariumAdsBanner.tsx`.
2. **Consentimiento TCF v2.3:** Configurar el mensaje de consentimiento RGPD certificado (TCF v2.3) en la consola de Google AdSense (*Privacidad y mensajes*) y actualizar/retirar `components/CookieBanner.tsx` para evitar banners duplicados o no conformes.
3. **E-E-A-T y Datos Estructurados:** Unificar el nombre del autor en `layout.tsx`, `ArticleAuthor.tsx`, `OrganizationSchema.tsx` y `sobre-nosotros/page.tsx`; retirar las menciones a veterinarios e ictiólogos en `seguridad/page.tsx` y `contacto/page.tsx`; corregir el JSON-LD de `/atlas/[fishId]` y sincronizar las fechas en `/aprende/[articleId]`.

### Paso 4: Resolución de Parámetros y Fuentes Pendientes de Verificación (Tarea B)
1. Unificar los rangos de temperatura, pH, GH y litraje entre la base de datos (`fish-data-backup.json`) y `fishUniqueContent.ts` en las fichas identificadas en la matriz de riesgos de la Tarea B.
2. Sustituir los 11 enlaces a biografías de Wikipedia (`Hans_A._Baensch`, `Herbert_R._Axelrod`) y el enlace HTTP (`http://www.aquapress-bleher.com/`) por URLs directas HTTPS a los perfiles de especie en **FishBase**, y asignar progresivamente fuentes verificables a las 10 especies salvajes que actualmente tienen `citation: null`.
