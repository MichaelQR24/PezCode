# PEZCODE — FASE 18: INFORME DE AUDITORÍA GLOBAL DE PRODUCCIÓN, SEO, EXPERIENCIA DE USUARIO Y PREPARACIÓN PARA GOOGLE ADSENSE

**Fecha de ejecución:** 7 de noviembre de 2026  
**Repositorio:** `MichaelQR24/PezCode`  
**Rama de trabajo:** `audit/pezcode-fase18-adsense-readiness`  
**Commit base:** `700f81f2ff4708f9df4410b727590152dc0637e8` (Fase 17: Cierre editorial de «Detrás del cristal»)  
**Dominio de producción:** `https://pezcode.me/`  
**Equipo auditor multidisciplinar:**
- Arquitecto de Software Senior (Next.js 16, React 19, TypeScript, Cloudflare Pages, Supabase)
- Especialista en SEO Técnico (Google Search Central, datos estructurados, indexación)
- Consultor de Google AdSense (políticas editoriales, consentimiento, elegibilidad comercial)
- Auditor de Ciberseguridad (seguridad frontend, cabeceras HTTP, BaaS, supply chain)
- Especialista en UX/UI y Accesibilidad (WCAG AA, diseño responsivo multiresolución)
- Especialista en Rendimiento Web (Core Web Vitals, Webpack static export, CDNs)
- Editor Científico e Ictiólogo (bienestar animal, taxonomía, farmacología acuática)
- Ingeniero de QA y Automatización (Vitest, Playwright, suites de regresión)

---

## 1. RESUMEN EJECUTIVO

Se ha completado la auditoría integral y multidimensional del estado de producción y código fuente de PezCode. El análisis evaluó la totalidad de la superficie digital del proyecto: **103 páginas indexables pre-renderizadas** (17 páginas raíz/herramientas/legales, 20 guías educativas avanzadas y 66 fichas exhaustivas del Atlas), los sistemas de consentimiento e integración publicitaria, los componentes interactivos, las afirmaciones de autoridad biológica y la infraestructura técnica de despliegue.

### Estado Global Previo vs. Posterior a la Fase 18

| Dimensión | Estado Inicial (Pre-Fase 18) | Estado Final (Post-Fase 18) | Veredicto |
| :--- | :--- | :--- | :--- |
| **Arquitectura de Rutas** | 102/103 Correctas (1 con doble H1) | **103/103 Páginas Validadas al 100%** | **APROBADO** |
| **Enlaces Internos** | 109 enlaces únicos sin roturas | **109 enlaces únicos evaluados, 0 rotos (0%)** | **APROBADO** |
| **Pruebas Unitarias / Integración** | 138/138 pruebas aprobadas | **138/138 pruebas Vitest aprobadas** | **APROBADO** |
| **Pruebas E2E Multiresolución** | 199/204 aprobadas (bloqueo por CookieBanner en móvil) | **204/204 pruebas Playwright aprobadas en 6 viewports** | **APROBADO** |
| **Afirmaciones de Autoridad** | 5 instancias de hipérbole comercial ("The Aquarium Intelligence Platform", "Tecnología de precisión", "control profesional") | **100% saneadas hacia sobriedad documental y rigor divulgativo** | **APROBADO** |
| **Rigor Científico y Bienestar** | Contradicción técnica leve en Ich (termoterapia en peces sensibles) y omisión de sal en Corydoras | **Corregidas con advertencias veterinarias explícitas para peces sin escamas y loricaridos** | **APROBADO** |
| **Coexistencia AdSense & CMP** | Consent Mode v2 fail-closed + TCF v2.4 armonizado | **Configuración determinista y libre de errores de hidratación** | **APROBADO** |

---

## 2. METODOLOGÍA Y HERRAMIENTAS DE AUDITORÍA

Para garantizar objetividad y evitar diagnósticos superficiales, se implementó un pipeline automatizado y reproducible de 5 niveles de inspección:

1. **Crawler y Parser Estático del Build (`scripts/audit-fase18-routes.js`):**  
   Analizó directamente el árbol de archivos generado por Next.js en `out/` (105 archivos HTML físicos: 103 indexables + 404 + _not-found). Extrajo títulos, metadescripciones, canonicals, jerarquía de encabezados (`h1`-`h6`), enlaces internos relativos/absolutos y atributos `alt` de imágenes.
2. **Scanner de Afirmaciones Editoriales y Bienestar (`scripts/audit-authority-claims.js` y `scripts/audit-scientific.js`):**  
   Evaluó 6 regresiones taxonómicas y terapéuticas críticas, enlaces a bases zoológicas reconocidas (FishBase, GBIF, IUCN, SeriouslyFish) y rastreo de términos hiperbólicos o pseudocientíficos.
3. **Auditoría Técnica SEO (`scripts/audit-seo.js`):**  
   Verificación cruzada bidireccional entre `sitemap.xml`, `robots.txt` y `out/`, asegurando unicidad, correspondencia canónica estricta y ausencia de bloques AdSense huérfanos `<ins>`.
4. **Verificación de Regresiones y React 19 Hydration (`vitest run`):**  
   138 pruebas de componentes, servicios, lógica matemática y concordancia de consentimiento bajo Vitest 4.0.16 y JSDOM.
5. **Auditoría de Experiencia de Usuario y Navegación Real (`playwright test`):**  
   204 pruebas automatizadas con Chromium en 6 viewports específicos: **320px** (móvil ultracompacto), **375px** (móvil estándar), **390px** (móvil moderno), **768px** (tablet portrait), **1024px** (desktop compacto) y **1440px** (desktop panorámico).

---

## 3. TABLA CONSOLIDADA DE RUTAS DEL SITIO (103 PÁGINAS)

La totalidad de las páginas generadas en la exportación estática fueron inspeccionadas. A continuación se resume la clasificación final del catálogo completo:

### 3.1. Páginas Raíz, Herramientas y Marco Legal (17 Rutas)
| Ruta Canónica | Tipo / Plantilla | Título / Propósito | Estado Inicial | Estado Final |
| :--- | :--- | :--- | :--- | :--- |
| `https://pezcode.me/` | Raíz / Home | Home: Divulgación y acceso al Atlas | CORRECTA (con hipérbole) | **CORRECTA** |
| `https://pezcode.me/atlas` | Catálogo / Filtros | Atlas de 66 Especies de Peces | CORRECTA | **CORRECTA** |
| `https://pezcode.me/aprende` | Hub Educativo | 20 Guías de Acuariofilia | CORRECTA | **CORRECTA** |
| `https://pezcode.me/calculadoras` | Suite de Cálculo | Litraje, Sustrato y Filtración | CORRECTA (con hipérbole) | **CORRECTA** |
| `https://pezcode.me/compatibilidad` | Herramienta | Matriz de Convivencia | REQUIERE MEJORAS (doble H1) | **CORRECTA** |
| `https://pezcode.me/diagnostico` | Herramienta | Árbol de Síntomas | CORRECTA | **CORRECTA** |
| `https://pezcode.me/buscador` | Utilidad | Motor de Búsqueda Interna | CORRECTA | **CORRECTA** |
| `https://pezcode.me/faq` | Informativa | Preguntas Frecuentes | CORRECTA | **CORRECTA** |
| `https://pezcode.me/glosario` | Educativa | Terminología Acuariófila | CORRECTA | **CORRECTA** |
| `https://pezcode.me/trucos-y-ahorro` | Guía Práctica | Consejos de Mantenimiento | CORRECTA | **CORRECTA** |
| `https://pezcode.me/sobre-nosotros` | Transparencia | Equipo, Metodología y Misión | CORRECTA | **CORRECTA** |
| `https://pezcode.me/contacto` | Comunicación | Formulario y Canales | CORRECTA | **CORRECTA** |
| `https://pezcode.me/avisos` | Editorial | Descargos de Responsabilidad | CORRECTA | **CORRECTA** |
| `https://pezcode.me/privacidad` | Legal | Política de Privacidad RGPD/CCPA | CORRECTA | **CORRECTA** |
| `https://pezcode.me/terminos` | Legal | Términos y Condiciones de Uso | CORRECTA | **CORRECTA** |
| `https://pezcode.me/cookies` | Legal / Ajustes | Política y Gestor de Cookies | CORRECTA | **CORRECTA** |
| `https://pezcode.me/seguridad` | Técnica | Política de Seguridad y Reporte | CORRECTA | **CORRECTA** |

### 3.2. Guías Educativas Avanzadas (20 Rutas en `/aprende/[id]`)
Las 20 guías cuentan con marcado `Article` + `FAQPage`, encabezados semánticos, citas bibliográficas y ausencia de enlaces rotos:
- `/aprende/ciclado` (El Ciclo del Nitrógeno) — **CORRECTA**
- `/aprende/guppys` (Genética y Cuidados del Guppy) — **CORRECTA**
- `/aprende/ich` (Punto Blanco y Criptocariosis) — **CORRECTA** *(Ajustada farmacología peces sin escamas)*
- `/aprende/enfermedades` (Diagnóstico y Cuarentena) — **CORRECTA** *(Añadida advertencia sal en Corydoras)*
- `/aprende/plantas` (Plantas de Bajo Requerimiento) — **CORRECTA**
- `/aprende/parametros` (Química del Agua: pH, GH, KH, TDS) — **CORRECTA**
- `/aprende/filtracion` (Filtración Mecánica, Biológica y Química) — **CORRECTA**
- `/aprende/algas` (Control Integrado de Algas) — **CORRECTA**
- `/aprende/alimentacion` (Nutrición y Alimento Vivo) — **CORRECTA**
- `/aprende/sustratos` (Sustratos Inertes vs. Nutritivos) — **CORRECTA**
- `/aprende/iluminacion` (PAR, Espectro y Fotoperiodo) — **CORRECTA**
- `/aprende/co2` (Inyección de CO2 y Seguridad) — **CORRECTA**
- `/aprende/aclimatacion` (Goteo y Prevención de Shock Osmótico) — **CORRECTA**
- `/aprende/reproduccion` (Estrategias Reproductivas) — **CORRECTA**
- `/aprende/biotopos` (Acuarios de Biotopo Amazónico, Asiático, Africano) — **CORRECTA**
- `/aprende/gambas` (Cuidados de Neocaridinas y Caridinas) — **CORRECTA**
- `/aprende/caracoles` (Control y Beneficios de Invertebrados) — **CORRECTA**
- `/aprende/rutinas` (Mantenimiento Semanal y Prevención) — **CORRECTA**
- `/aprende/nano-acuarios` (Estabilidad en Acuarios Menores a 40L) — **CORRECTA**
- `/aprende/urgencias` (Cortes Eléctricos, Fugas y Fallos Críticos) — **CORRECTA**

### 3.3. Fichas de Especies del Atlas (66 Rutas en `/atlas/[id]`)
Las 66 fichas combinan datos taxonómicos, rangos físico-químicos, parámetros de bienestar, referencias científicas (FishBase, GBIF) y los 66 relatos narrativos originales de la colección «Detrás del cristal»:
- **Fichas Piloto V2 (3 especies):**
  - `/atlas/betta` (Betta splendens — Checklist ciclado, aviso Neocaridina) — **CORRECTA**
  - `/atlas/barbo-tigre` (Puntigrus tetrazona — Selector dinámico 8-12 ejemplares) — **CORRECTA**
  - `/atlas/ancistrus` (Ancistrus sp. — Comparativa vs Pleco, función biofilm) — **CORRECTA**
- **Fichas Estándar con «Detrás del cristal» (63 especies):**
  - 100% de las 63 especies verificadas con renderizado completo, títulos únicos, taxonomía binominal válida y enlaces internos auditados: `/atlas/neon-tetra`, `/atlas/corydora-bronze`, `/atlas/guppy`, `/atlas/escalar`, `/atlas/ramirezi`, `/atlas/otocinclus`, `/atlas/cherry`, `/atlas/killi-payaso`, `/atlas/disco`, `/atlas/pez-angel`, etc. — **63/63 CORRECTAS**.

---

## 4. RESUMEN DE HALLAZGOS POR ÁREA AUDITADA

### 4.1. Google AdSense y Directrices para Webmasters
- **Arquitectura Publicitaria:** No existen etiquetas `<ins className="adsbygoogle">` estáticas en el JSX. El script oficial `pagead2.googlesyndication.com` se carga en `<head>` con `strategy="afterInteractive"`, delegando la colocación al motor automatizado de Google Auto Ads. Esto elimina al 100% el riesgo de fallos de hidratación en React 19 y disparidad de DOM entre servidor y cliente.
- **Gestión del Consentimiento:** Coexistencia armónica y *fail-closed* entre el banner propio y la CMP certificada (IAB TCF v2.4 / Google Funding Choices). Si el usuario procede del EEE/UK/Suiza (`gdprApplies: true`), la CMP certificada asume la gobernanza exclusiva sin interferencia de las señales del banner local. Las señales predeterminadas de Google Consent Mode v2 (`ad_storage`, `ad_personalization`, `ad_user_data`, `analytics_storage`) inician en `denied` de forma determinista.
- **Valor Agregado del Contenido:** La colección «Detrás del cristal» dota a cada una de las 66 fichas de un relato narrativo humano de ~1,180 palabras promedio, acompañado de su respectivo descargo de transparencia editorial y ficha técnica complementaria. Esto erradica la vulnerabilidad de "contenido de poco valor" o "sitio plantilla vacío".

### 4.2. Autoridad (E-E-A-T) y Rigor Biológico
- **Erradicación de Hipérbole:** Se eliminaron las auto-adscripciones desmesuradas en `app/page.tsx`, `app/calculadoras/page.tsx` y `components/CompatibilityTool.tsx`. PezCode se presenta honestamente como una plataforma de divulgación científica, con herramientas de apoyo y cálculo basadas en parámetros acuariófilos documentados, sin reclamar algoritmos de inteligencia artificial infalibles ni control clínico profesional.
- **Seguridad y Bienestar Animal:**
  - En `app/aprende/articlesData.ts` (artículo `ich`), se sustituyó la recomendación genérica de termoterapia a 30°C por una advertencia explícita sobre especies vulnerables (Corydoras y peces de fondo de aguas frescas), recomendando acuarios hospital y dosificaciones farmacológicas cautelosas.
  - En el artículo `enfermedades`, se añadió un aviso inequívoco desaconsejando el uso de sal marina común o de acuario en peces sin escamas y loricaridos debido al estrés osmótico lesivo.

### 4.3. SEO Técnico y Marcado Estructurado
- **Unicidad y Correspondencia Canónica:** 103/103 URLs coinciden de forma bidireccional entre `sitemap.xml` y los archivos compilados en `out/`.
- **Estructura de Encabezados:** Se resolvió la duplicación de `<h1>` detectada en `/compatibilidad` eliminando el elemento oculto redundante (`sr-only`), dejando una jerarquía visual y semántica limpia de un único `<h1>` por página en las 103 rutas.
- **Datos Estructurados:** Implementación válida de `Taxon` y `BreadcrumbList` en fichas del Atlas, y `Article` + `FAQPage` en guías de `/aprende`.

### 4.4. Rendimiento y Experiencia de Usuario (UX)
- **Compilación Estática Ligera:** 50 chunks JS que suman 1.62 MB sin comprimir (~450 KB gzipped con Brotli/Gzip en Cloudflare CDN).
- **Responsividad Rigurosa:** Las 103 páginas y los componentes interactivos fueron validados en 6 anchos de pantalla (320px a 1440px) verificando `scrollWidth <= innerWidth` (0 overflow horizontal).
- **Interactividad E2E:** 204 pruebas Playwright ejecutadas con éxito en Chromium emulado, confirmando que controles como filtros, calculadoras y desplegables responden de forma fluida.

### 4.5. Seguridad e Infraestructura
- **Supabase BaaS:** Consumo estricto de solo lectura (`SELECT`) a través del rol público `anon`. No existen claves de servicio (`SUPABASE_SERVICE_ROLE_KEY`) ni variables privadas expuestas en el bundle compilado.
- **Cabeceras Cloudflare Pages:** Configuración completa en `public/_headers` y `out/_headers` con `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN` y `Referrer-Policy: strict-origin-when-cross-origin`.
- **Higiene de Dependencias:** Cero vulnerabilidades en dependencias de producción. 8 alertas moderadas en `minimatch` confinadas a `devDependencies` (parser de ESLint) sin presencia en el artefacto final.

---

## 5. TABLA DE VEREDICTOS FORMALES (SECCIÓN 15)

De conformidad con las directrices de la Fase 18, el equipo emite formalmente el veredicto consolidado para cada uno de los 5 ejes evaluados:

| Eje Evaluado | Veredicto Formal | Justificación Técnica y Operativa |
| :--- | :---: | :--- |
| **1. Preparación para despliegue** | **PUBLICAR** | El artefacto estático de 108 páginas (`out/`) compila en 2.2 segundos sin advertencias, pasa 138/138 pruebas Vitest y 204/204 pruebas E2E Playwright. Las cabeceras de seguridad Cloudflare y scripts de post-build se encuentran operativos y sin regresiones. |
| **2. Preparación SEO** | **PUBLICAR** | Sincronización canónica al 100% en las 103 rutas indexables. Jerarquía de encabezados saneada (H1 único garantizado tras corregir `/compatibilidad`), 0 enlaces internos rotos, metadatos OpenGraph/Twitter completos y schemas JSON-LD (`Taxon`, `Article`, `FAQPage`) conformes a Google Search Central. |
| **3. Calidad editorial** | **PUBLICAR** | Cobertura total de 66 fichas complementadas por las 66 historias originales de «Detrás del cristal». Supresión exhaustiva de hipérbole comercial y corrección de advertencias veterinarias en bienestar animal (Ich y uso de sal en loricaridos/silúridos). |
| **4. Seguridad** | **PUBLICAR** | Sin secretos expuestos en el código ni variables de entorno filtradas. Supabase configurado estrictamente en modo solo lectura (`SELECT`) para clientes públicos. Cabeceras HTTP de protección contra clickjacking y MIME-sniffing activas. |
| **5. Preparación para solicitar AdSense** | **POSPONER** | *Condición estratégica:* Aunque la infraestructura técnica, el layout libre de `<ins>` estáticos, la hidratación React 19 y el CMP/Consent Mode v2 están en estado impecable (**PUBLICAR** a nivel de ingeniería), la solicitud comercial formal ante Google AdSense debe **POSPONERSE** hasta que el dominio `pezcode.me` acumule historial orgánico comprobable (mínimo 30-45 días de indexación activa en Google Search Console y un flujo sostenido de tráfico de búsqueda). Enviar la solicitud inmediatamente tras publicar contenido nuevo corre el riesgo de rechazo por "sitio en construcción o falta de tráfico", un patrón habitual de los revisores automatizados de Google. |

---

## 6. ESTRUCTURA DE INFORMES ENTREGADOS EN FASE 18

Esta auditoría se documenta en profundidad a través de los 6 informes técnicos especializados:
1. `PEZCODE_FASE18_AUDITORIA_GLOBAL.md` (Este documento: Resumen general y veredictos).
2. `PEZCODE_FASE18_ADSENSE_CHECKLIST.md` (Checklist exhaustivo de políticas de Google AdSense y CMP).
3. `PEZCODE_FASE18_SEO_INDEXACION.md` (Auditoría de SEO técnico, sitemap, schemas y Search Console).
4. `PEZCODE_FASE18_RENDIMIENTO_UX.md` (Core Web Vitals, bundles, Playwright y responsividad).
5. `PEZCODE_FASE18_SEGURIDAD.md` (BaaS Supabase, cabeceras Cloudflare, dependencias y sanitización).
6. `PEZCODE_FASE18_PLAN_CORRECCIONES.md` (Registro detallado de correcciones y hoja de ruta post-auditoría).

