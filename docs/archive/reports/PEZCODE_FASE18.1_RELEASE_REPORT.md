# PEZCODE — FASE 18.1: INFORME DE CORRECCIÓN CIENTÍFICA Y PREPARACIÓN DE RELEASE

**Fecha de evaluación:** 8 de noviembre de 2026  
**Rama de trabajo:** `audit/pezcode-fase18-adsense-readiness`  
**Tracking remoto:** `origin/audit/pezcode-fase18-adsense-readiness`  
**Dominio objetivo:** `https://pezcode.me/`  
**Roles:** Ingeniero Senior Next.js / QA Lead / Editor Técnico de Bienestar Animal  

---

## 1. RESUMEN DE LA REVISIÓN CORRECTIVA FASE 18.1

En cumplimiento de las directrices de la Fase 18.1, se ejecutó una revisión exhaustiva del contenido terapéutico, farmacológico y de bienestar animal en `app/aprende/articlesData.ts`. Se erradicaron reglas empíricas no sustentadas (como la subdosificación arbitraria a "media dosis" o "un cuarto de dosis"), se sustituyeron prohibiciones categóricas simplistas por recomendaciones matizadas con base en la literatura veterinaria (Noga 2010; Francis-Floyd & Reed UF/IFAS FA-55) y se validó la integridad global de las Fases 16, 17 y 18.

---

## 2. MODIFICACIONES CIENTÍFICAS Y VETERINARIAS APLICADAS

### 2.1. Manejo Térmico y Oxigenación en Ich (`/aprende/ich`)
- **Problema previo:** Se presentaba la termoterapia a 30°C como una receta universal o "tratamiento de choque", sin explicitar con rigor la caída drástica del oxígeno disuelto ($O_2$) ni los límites térmicos fisiológicos de peces de aguas frescas.
- **Corrección aplicada:**
  - Se renombró la sección a *Manejo Térmico y Aceleración del Ciclo (Termoterapia Controlada)*.
  - Se detalló el mecanismo biofísico: a 30°C el agua retiene menor concentración de $O_2$ mientras la tasa metabólica del huésped se dispara.
  - Se declaró **obligatoria la aireación forzada suplementaria** (difusores de aire continuos) durante cualquier protocolo térmico.
  - Se identificó la contraindicación en peces de aguas templadas o frescas (*Tanichthys albonubes*, Goldfish, *Corydoras paleatus* y silúridos andinos), donde superar los 25-26°C provoca fallo metabólico e inmunodepresión.

### 2.2. Erradicación de Subdosificaciones Arbitrarias (Verde de Malaquita y Formol)
- **Problema previo:** El texto recomendaba genéricamente: *"Si tienes peces sin escamas, usa MEDIA dosis"* o *"dosificar medicación a 1/4 o 1/2 de dosis"*. En medicina veterinaria acuícola, subdosificar arbitrariamente genera concentraciones subterapéuticas ineficaces contra los terontes, seleccionando resistencias y prolongando innecesariamente la exposición tóxica.
- **Corrección aplicada:**
  - Se eliminaron todas las recomendaciones genéricas de 1/4 o 1/2 de dosis en `app/aprende/articlesData.ts`.
  - Se estableció el principio veterinario rector: **seguir estrictamente el prospecto y la posología aprobada por el fabricante**.
  - Se explicó que formulaciones comerciales estabilizadas (como Ich-X o eSHa EXIT) cuentan con instrucciones autorizadas y requieren aireación vigorosa continua (ya que el formaldehído consume oxígeno disuelto en el agua), desaconsejando modificaciones empíricas de dosis sin indicación del fabricante.

### 2.3. Matización Científica en el Uso de Sal de Acuario (NaCl)
- **Problema previo:** Se establecía una prohibición categórica absoluta: *"Nunca debe aplicarse a peces sin escamas, peces gato ni Corydoras"*.
- **Corrección aplicada:**
  - Se sustituyó el dogma por una distinción biológica basada en osmorregulación:
    - *Vivíparos y peces eurihalinos:* Toleran bien concentraciones de 2 a 3 g/L como coadyuvante osmótico y reductor de estrés.
    - *Siluriformes (Corydoras, loricáridos) y peces de aguas muy blandas:* Tienen una capacidad osmorreguladora limitada frente a salinidades sostenidas; dosis elevadas o baños prolongados dañan su mucus protector y barbillones sensoriales. Su uso en estas especies debe limitarse a concentraciones mínimas controladas (1 g/L contra nitritos) o sustituirse por mejoras de parámetros y fármacos homologados en tanque hospital.
  - Se detalló la incompatibilidad de la salinidad terapéutica con la flora acuática natural (plasmólisis en plantas delicadas).

### 2.4. Diferenciación de Grupos en Tabla de Sensibilidad
- Se dividió la tabla en tres categorías objetivas:
  1. *Buena tolerancia farmacológica:* Poecílidos, ciprínidos resistentes, cíclidos.
  2. *Especies con sensibilidad documentada:* Tetras pequeños, Bettas, gouramis, rasboras (monitoreo de 12 horas, apego a posología del fabricante).
  3. *Invertebrados y Siluriformes / Cobítidos:* Invertebrados (gambas/caracoles) no toleran parasiticidas basados en cobre, formol o verde de malaquita (retirada obligatoria); silúridos y botias requieren verificar aptitud del principio activo en el prospecto comercial y aireación continua.

---

## 3. INTEGRIDAD HISTÓRICA: FASES 16, 17 Y 18

La rama `audit/pezcode-fase18-adsense-readiness` contiene la totalidad de los hitos y artefactos desarrollados a lo largo del ciclo:

```text
d6fb8a7  fix(editorial): refinar advertencias de bienestar animal en Ich y sal para cierre Fase 18
5ee0f2c  docs(audit): complete Fase 18 audit, AdSense readiness and technical fixes
700f81f  feat(editorial): integrar coleccion completa de 66 historias detras del cristal, suite de pruebas y auditoria fase 17
1949473  docs(editorial): report partial six-pilot implementation and pending QA
b32db60  test(editorial): validate pilot IDs and fiction disclosure
...
```

- **Fase 16:** Colección completa de 66 historias originales de «Detrás del cristal» integradas en `app/atlas/stories/` (10 módulos temáticos).
- **Fase 17:** Componente interactivo [`BehindTheGlass.tsx`](file:///c:/Users/USER/Desktop/PezCode/components/BehindTheGlass.tsx), suites de prueba Vitest y Playwright dedicadas.
- **Fase 18:** Los 6 informes de auditoría técnica, corrección del H1 en `/compatibilidad`, sobriedad E-E-A-T en portada y herramientas, y robustecimiento de Playwright en móviles compactos.
- **Fase 18.1:** Refinamiento veterinario y científico en tratamientos de Ich, Verde de Malaquita, formalina y salinidad, erradicando subdosificaciones empíricas.

---

## 4. EVIDENCIA DE PRUEBAS TÉCNICAS EJECUTADAS

| Suite de Validación | Comando | Resultado Obtenido | Estado |
| :--- | :--- | :---: | :---: |
| **TypeScript Strict** | `npx --no-install tsc --noEmit` | 0 errores de tipado | **APROBADO** |
| **ESLint Quality** | `npm run lint` | 0 errores (12 advertencias cosméticas) | **APROBADO** |
| **Vitest Tests** | `npm test` | **138 de 138 pruebas aprobadas (9 suites)** | **APROBADO** |
| **Build SSG Webpack** | `npm run build` | **108 de 108 páginas exportadas (1.1s)** | **APROBADO** |
| **Auditoría SEO** | `npm run audit:seo` | 8/8 comprobaciones aprobadas | **APROBADO** |
| **Auditoría Científica** | `npm run audit:scientific` | Niveles 1 y 2 aprobados | **APROBADO** |
| **Auditoría Seguridad** | `npm run audit:security` | 0 secretos expuestos, solo SELECT | **APROBADO** |
| **Auditoría de Rutas (103)** | `node scripts/audit-fase18-routes.js` | **103/103 CORRECTAS (0 rotas)** | **APROBADO** |
| **Playwright E2E (Stories)** | `npx playwright test e2e/behind-the-glass-ux.spec.ts` | **30 de 30 aprobadas en 6 viewports** | **APROBADO** |
| **Playwright E2E (Atlas)** | `npx playwright test e2e/peces-pages.spec.ts` | **174 de 174 aprobadas en 6 viewports** | **APROBADO** |
| **Quality Gate Completo** | `npm run quality` | **4/4 pasos aprobados (SHA-256 verificado)** | **APROBADO** |

---

## 5. REGISTRO DE ARCHIVOS MODIFICADOS EN FASE 18.1

1. [`app/aprende/articlesData.ts`](file:///c:/Users/USER/Desktop/PezCode/app/aprende/articlesData.ts):
   - Refinamiento de termoterapia controlada y explicación de solubilidad de $O_2$.
   - Erradicación de recomendaciones de subdosificación a 1/4 o 1/2.
   - Matización científica de tolerancia a la sal (NaCl) por grupo zoológico.
   - Inclusión de advertencias sobre consumo de oxígeno por formaldehído.
2. [`scripts/verify-fase18-closure.js`](file:///c:/Users/USER/Desktop/PezCode/scripts/verify-fase18-closure.js):
   - Actualización de los inspectores automatizados para validar los criterios de la Fase 18.1.
3. `PEZCODE_FASE18.1_RELEASE_REPORT.md`:
   - Informe formal de release y evaluación de riesgos.

---

## 6. GESTIÓN DE RIESGOS Y PRUEBAS PENDIENTES

### 6.1. Riesgos Conocidos
1. **Políticas RLS en Supabase PostgreSQL Cloud:**  
   *Riesgo:* El cliente local solo realiza consultas `.select()` con la clave pública `anon`. No obstante, la seguridad efectiva de la base de datos ante peticiones externas no autorizadas depende de que las políticas RLS permanezcan configuradas en modo solo lectura en la consola de Supabase.  
   *Mitigación:* Se recomienda realizar una inspección visual en la consola cloud antes de habilitar el tráfico de producción.
2. **Ventana de Maduración para Google AdSense:**  
   *Riesgo:* Enviar la solicitud de revisión a AdSense el mismo día del despliegue puede provocar un rechazo automático por "sitio en construcción" debido a la falta de historial de rastreo en Google Search Console.  
   *Mitigación:* Mantener la ventana de observación de 30 a 45 días con indexación activa y flujo de búsqueda orgánica regular (20-30 usuarios/día).

### 6.2. Pruebas Pendientes Post-Despliegue
- Validación visual de carga en el dominio de preview de Cloudflare Pages (`*.pages.dev`) confirmando la presencia de la cabecera `X-Robots-Tag: noindex`.
- Comprobación de recepción de sitemap en Google Search Console tras la publicación en `https://pezcode.me/`.

---

## 7. DICTAMEN FINAL DE LANZAMIENTO

```text
========================================================================
             DICTAMEN FINAL — FASE 18.1: AUTORIZADO
========================================================================
 [✔] AUTORIZAR: La rama 'audit/pezcode-fase18-adsense-readiness' se
     encuentra técnicamente lista, científicamente saneada y plenamente
     verificada para ser fusionada mediante Pull Request hacia la rama
     candidata de release.

 [⚠] CONDICIÓN OPERATIVA: No desplegar directamente a 'main' ni a
     Cloudflare Production sin la previa revisión del Pull Request.

 [⏳] CONDICIÓN ADSENSE: Posponer la solicitud comercial a Google
     AdSense durante la ventana de maduración recomendada (30-45 días)
     tras el despliegue a producción.
========================================================================
```
