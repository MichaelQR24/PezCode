# 📋 PEZCODE — FASE 19: PLAN DE DESPLIEGUE A PRODUCCIÓN (DEPLOYMENT PLAN)

**Objetivo:** Establecer un procedimiento ordenado, predecible y seguro para transferir los cambios de las Fases 16, 17, 18, 18.1 y 19 a la rama `main` y desplegarlos en el entorno de producción de Cloudflare Pages (`https://pezcode.me`).  
**Fecha:** 8 de Noviembre de 2026  
**Responsable:** DevOps Lead & Release Engineer  

---

## 1. Requisitos Previos al Despliegue (Pre-flight Checklist)

Antes de iniciar cualquier acción sobre la rama `main`, deben cumplirse todas las siguientes condiciones:

- [x] **Working Tree Limpio:** Repositorio local sin archivos modificados huérfanos ni cambios sin confirmar.
- [x] **Calidad Técnica Aprobada:** Ejecución exitosa de `npm run quality` (TypeScript 0 errores, ESLint 0 errores, Vitest 138/138, Build SSG 108 páginas).
- [x] **Pruebas de Navegador Aprobadas:** Ejecución exitosa de `npm run test:e2e` (204/204 pruebas Playwright en 6 viewports).
- [x] **Auditorías Específicas Superadas:**
  - `npm run audit:scientific` (0 regresiones zoológicas ni dosis farmacológicas universales).
  - `npm run audit:seo` (8/8 validaciones de sitemap, canonical y robots).
  - `npm run audit:security` (0 fugas de claves, cliente anon verificado).
  - `npm run audit:rls` (PostgreSQL RLS 42501 verificado).
- [x] **Vista Previa Verificada:** La URL de Cloudflare Pages Preview (`*.pezcode.pages.dev`) debe haber sido validada visualmente y en consola.

---

## 2. Flujo de Git y Creación de Pull Request

El despliegue a producción se realiza a través de un Pull Request auditado, **nunca mediante push directo a `main`**:

1. **Creación y Publicación de la Rama de Release:**
   ```bash
   git checkout -b feat/release-candidate-phase19
   git push -u origin feat/release-candidate-phase19
   ```
2. **Creación del Pull Request en GitHub:**
   - **Repositorio:** `MichaelQR24/PezCode`
   - **Base Branch:** `main`
   - **Compare Branch:** `feat/release-candidate-phase19`
   - **Título:** `Release Candidate Fase 19: 66 Historias «Detrás del Cristal», Corrección Científica y Preparación de Producción`
   - **Cuerpo del PR:** Enlazar a los 5 reportes generados de la Fase 19 (`PEZCODE_FASE19_RELEASE_CANDIDATE.md`, `PEZCODE_FASE19_PREVIEW_QA.md`, etc.).
3. **Validación de GitHub Actions (CI):**
   - El workflow automatizado en `.github/workflows/ci.yml` debe finalizar en verde (status: `Success`).
4. **Fusión (Merge Strategy):**
   - Utilizar **Squash and Merge** o **Rebase and Merge** en la interfaz de GitHub para condensar el conjunto de commits de forma atómica.

---

## 3. Proceso Automatizado en Cloudflare Pages

Una vez fusionado el Pull Request a `main`, Cloudflare Pages inicia automáticamente el pipeline de despliegue:

1. **Detección de Evento:** Cloudflare recibe el webhook `push` en la rama `main`.
2. **Instalación de Dependencias:** Ejecución de `npm ci` bajo Node.js 22 LTS / 26 LTS.
3. **Compilación Estática:**
   ```bash
   npm run build
   ```
   - Compila las 108 páginas HTML mediante Webpack (`next build --webpack`).
   - El hook `postbuild` (`node scripts/prepare-headers.js`) genera el archivo `out/_headers` omitiendo la directiva `X-Robots-Tag: noindex` (permitiendo indexación para `main`).
4. **Distribución en el Edge:** Cloudflare propaga los activos estáticos a sus centros de datos globales en menos de 60 segundos.

---

## 4. Pruebas de Humo en Producción (Post-Deployment Smoke Tests)

Inmediatamente después de que Cloudflare Pages complete el despliegue a `https://pezcode.me`, se deben ejecutar las siguientes verificaciones manuales y automatizadas:

| Verificación | URL / Recurso | Resultado Esperado |
| :--- | :--- | :--- |
| **Página de Inicio** | `https://pezcode.me/` | Código HTTP 200, hero visible sin saltos, AdSense script en `<head>`. |
| **Catálogo del Atlas** | `https://pezcode.me/atlas` | Código HTTP 200, cuadrícula de 66 especies con fotos y filtros funcionales. |
| **Ficha Editorial V2** | `https://pezcode.me/atlas/betta` | Código HTTP 200, checklist de ciclado funcional, historia «Detrás del Cristal» desplegable. |
| **Ficha Editorial Estándar**| `https://pezcode.me/atlas/neon-tetra` | Código HTTP 200, simulador de cardumen, historia «Detrás del Cristal» visible. |
| **Guía de Ciclado** | `https://pezcode.me/aprende/ciclado` | Código HTTP 200, esquema `Article` y `FAQPage` presentes en DOM. |
| **Calculadoras** | `https://pezcode.me/calculadoras` | Código HTTP 200, cálculo de volumen de acuario y sustrato interactivo. |
| **Matriz de Compatibilidad**| `https://pezcode.me/compatibilidad` | Código HTTP 200, matriz interactiva de especies. |
| **Diagnóstico de Salud** | `https://pezcode.me/diagnostico` | Código HTTP 200, enlaces a `/aprende/quimica` y `/aprende/nutricion` navegables. |
| **Sitemap XML** | `https://pezcode.me/sitemap.xml` | Código HTTP 200, XML válido con 103 URLs indexables con formato https. |
| **Robots TXT** | `https://pezcode.me/robots.txt` | Código HTTP 200, `Allow: /`, enlace a sitemap.xml. |
| **Cabeceras de Producción** | `curl -I https://pezcode.me/` | `X-Frame-Options: SAMEORIGIN`, `nosniff`, ausencia de `noindex`. |
| **Consentimiento de Cookies**| `https://pezcode.me/` | Banner visible para visitantes sin consentimiento previo, rechazo fail-closed. |

---

## 5. Acciones Post-Despliegue y Estrategia de Google AdSense

1. **Actualización en Google Search Central (Search Console):**
   - Acceder a [Google Search Console](https://search.google.com/search-console).
   - Enviar la URL del sitemap actualizado: `https://pezcode.me/sitemap.xml`.
   - Solicitar indexación prioritaria de las páginas clave (`/`, `/atlas`, `/aprende`, `/atlas/betta`).
2. **Clarificación Normativa sobre Google AdSense:**
   - **Políticas Oficiales de Google:** Google AdSense **NO** establece en sus directrices oficiales requisitos de antigüedad mínima del dominio (e.g. 6 meses), cifras mínimas de tráfico diario ni una cantidad predeterminada de páginas indexadas.
   - **Exigencias Oficiales Reales de Google AdSense:**
     1. Contenido propio, de alta calidad y con verdadero valor diferencial para los visitantes.
     2. Sitio web 100% terminado, operativo y con navegación transparente (sin enlaces rotos ni páginas en construcción).
     3. Ausencia total de infracciones de las políticas de editores de Google (consentimiento GDPR/TCF v2.3, respeto a derechos de autor, veracidad).
3. **Recomendaciones Operativas Internas de Prudencia (No oficiales de Google):**
   - Como buena práctica recomendada por el equipo técnico para evitar rechazos automatizados por «contenido de bajo valor» o «sitio no preparado»:
     - Se aconseja un periodo de observación interna tras el despliegue para verificar la correcta indexación de las páginas en Search Console.
     - Constatar que las 66 fichas del Atlas y las 20 guías no presenten incidencias de cobertura o usabilidad móvil.
     - Permitir que las métricas de Core Web Vitals en Search Console maduren antes de cursar la solicitud definitiva en la consola de AdSense.
