# 🔍 PEZCODE — FASE 19: INFORME DE CONTROL DE CALIDAD EN PREVIEW (QA REPORT)

**Entorno de Pruebas:** Cloudflare Pages Preview / Local Static Server (Playwright E2E)  
**Fecha:** 8 de Noviembre de 2026  
**Versión Auditada:** Release Candidate Fase 19  
**Total Pruebas Automatizadas:** 204 de Navegador (Playwright) + 138 Unitarias/Integración (Vitest)  
**Tasa de Aprobación:** 100.0% (342/342 pruebas exitosas)

---

## 1. Cobertura de Rutas y Enlaces Internos

Se evaluó la integridad navegacional completa del árbol estático generado en la carpeta `out/`:
- **Páginas Pre-renderizadas Analizadas:** 108 rutas físicas generadas.
- **Rutas Indexables Evaluadas en Auditoría:** 103 páginas (`app/atlas/page.tsx`, 66 fichas de peces, 20 guías de `app/aprende/`, herramientas interactivas y páginas corporativas).
- **Enlaces Internos Únicos Auditados:** 109 enlaces evaluados bidireccionalmente.
- **Enlaces Rotos Detectados:** **0 enlaces rotos** (0 fallos 404 detectados).
- **Consistencia de Rutas Aprende:** Rutas críticas como `/aprende/quimica` y `/aprende/nutricion` verificadas contra sus correspondientes fichas estáticas generadas sin discrepancias.

---

## 2. Responsividad y Ausencia de Overflow en 6 Viewports

Playwright ejecutó pruebas de maquetación geométrica e inspección del DOM en 6 viewports estandarizados:

| Viewport | Ancho x Alto | Clasificación | Scroll Horizontal | Imágenes Hero | Errores Consola |
| :--- | :--- | :--- | :---: | :---: | :---: |
| **Mobile Extra Pequeño** | `320px x 568px` | iPhone SE (1ª Gen) | **0 px (100% libre)** | Dimensiones válidas | **0** |
| **Mobile Pequeño** | `375px x 667px` | iPhone SE (2ª/3ª Gen) | **0 px (100% libre)** | Dimensiones válidas | **0** |
| **Mobile Estándar** | `390px x 844px` | iPhone 12/13/14 Pro | **0 px (100% libre)** | Dimensiones válidas | **0** |
| **Tablet Vertical** | `768px x 1024px` | iPad Mini / Air | **0 px (100% libre)** | Dimensiones válidas | **0** |
| **Desktop / Laptop** | `1024px x 768px` | Pantalla Estándar | **0 px (100% libre)** | Dimensiones válidas | **0** |
| **Desktop Panorámico** | `1440px x 900px` | Monitor FHD / 2K | **0 px (100% libre)** | Dimensiones válidas | **0** |

### Validaciones Geométricas Clave:
1. **Regla de Invarianza de Ancho:** En todos los viewports se cumplió la aserción estricta `document.documentElement.scrollWidth <= window.innerWidth`.
2. **Posición Above-the-fold en Homepage:** El botón principal «Explorar Atlas completo» es visible inmediatamente en primera pantalla sin necesidad de interacción por scroll en pantallas pequeñas (`320px` y `375px`).
3. **Imágenes Hero del Catálogo:** Carga comprobada con `naturalWidth > 0` y `naturalHeight > 0`, sin distorsión de relación de aspecto.

---

## 3. Comportamiento del Banner de Consentimiento y CMP (Fail-Closed)

Se verificó el cumplimiento del protocolo Google Consent Mode v2 y la coexistencia con IAB TCF v2.3 en `components/CookieBanner.tsx` y `tests/privacy-consent.test.ts`:
- **Comportamiento Fail-Closed:**
  - Ante jurisdicción indeterminada (`undetermined`), el sistema no emite señales `granted` preventivas.
  - La ausencia de respuesta del usuario o retardo en el registro de la CMP mantiene las etiquetas de Google en `denied`.
- **Elección Granular del Usuario:**
  - El usuario puede aceptar únicamente cookies analíticas rechazando publicidad (`analytics: true`, `marketing: false`), reflejándose byte a byte en `dataLayer`:
    ```json
    {
      "event": "consent_update",
      "analytics_storage": "granted",
      "ad_storage": "denied",
      "ad_user_data": "denied",
      "ad_personalization": "denied"
    }
    ```
- **Persistencia y Reapertura:**
  - Las preferencias del usuario persisten a través de la navegación entre páginas mediante `localStorage` higienizado.
  - El modal de configuración se reabre de forma determinista mediante el botón de ajustes en el pie de página o la página `/cookies`.
- **Migración sin Elevación de Privilegios:**
  - Registros legados antiguos (`"accepted"`) no provocan elevación automática a permisos comerciales sin confirmación explícita.

---

## 4. Renderizado y Accesibilidad del Componente «Detrás del Cristal»

Se comprobó el comportamiento interactivo de la colección narrativa en fichas piloto V2 (`/atlas/betta`, `/atlas/ancistrus`) y fichas estándar (`/atlas/otocinclus`, `/atlas/cherry`):
- **Estructura Semántica:** Encapsulado en `<section aria-labelledby="behind-the-glass-heading">`.
- **Control del Acordeón:**
  - Botón interactivo con atributos accesibles: `aria-expanded="false"` (cerrado) y `aria-expanded="true"` (abierto).
  - Enlace al contenido mediante `aria-controls="behind-the-glass-body"`.
- **Animación y Renderizado:**
  - Apertura fluida sin saltos de maquetación (CLS = 0).
  - Ausencia total de desbordamiento horizontal en textos o citas.
- **Navegación TOC:**
  - El Índice de Contenidos (Table of Contents) de la Ficha V2 incluye el ancla directa `#detras-del-cristal`, desplazando el scroll suavemente hasta el bloque y desplegando automáticamente el texto si se encuentra colapsado.

---

## 5. Auditoría de Metadatos y Datos Estructurados (JSON-LD)

Se evaluó la presencia y validez de esquemas enriquecidos en el HTML generado:
1. **Fichas del Atlas (66 especies):**
   - Schema `Taxon`: `name` para el binomio científico y `alternateName` para el nombre vulgar.
   - Schema `BreadcrumbList`: Anclas jerárquicas exactas hacia Inicio (`https://pezcode.me/`) y Atlas (`https://pezcode.me/atlas`).
2. **Guías Educativas (20 artículos):**
   - Schema `Article`: Metadatos completos de autoría, fecha de publicación y descripción.
   - Schema `FAQPage`: Marcado de preguntas frecuentes sin contenido duplicado.
3. **Etiquetas Canónicas:**
   - 100% de las páginas exportan etiquetas `<link rel="canonical" href="https://pezcode.me/..." />` apuntando exclusivamente al dominio canónico de producción, evitando la indexación de URLs temporales o subdominios.

---

## 6. Estado del Despliegue en Cloudflare Pages y Verificación de Red

Se realizaron pruebas de conectividad y cabeceras contra los dominios de Cloudflare Pages:
- **Dominio Raíz de Cloudflare Pages (`https://pezcode.pages.dev`):**
  - Código de estado: **HTTP 200 OK**.
  - Versión activa: Corresponde a la rama `main` tras la fusión del PR #1.
  - Cabeceras de borde: Gestionadas por Cloudflare (`cf-ray`).
- **Subdominio de Preview (`https://feat-release-candidate-phase19.pezcode.pages.dev`):**
  - Código de estado actual: **HTTP 404 Not Found**.
  - **Diagnóstico Técnico DevOps:** En este proyecto de Cloudflare Pages, los despliegues de vista previa (Preview deployments) no se generan por simple push de ramas arbitrarias, sino que se activan al registrarse un **Pull Request abierto en GitHub** hacia la rama de producción (`main`).
  - **Directiva de Honestidad Operativa:** Conforme a las reglas de la Fase 19.1, **no se declara el entorno Preview validado en remoto** hasta tanto se aperture formalmente el Pull Request en GitHub y Cloudflare Pages despache la URL de previsualización asociada al commit de release.

---

## 7. Cabeceras HTTP de Seguridad e Integridad de la Exportación

La exportación en `out/` fue validada junto con `scripts/prepare-headers.js`:
- **Cabeceras Generadas en `out/_headers`:**
  ```http
  /*
    X-Content-Type-Options: nosniff
    X-Frame-Options: SAMEORIGIN
    Referrer-Policy: strict-origin-when-cross-origin
  ```
- **Protección de Despliegues Preview:**
  - Al compilarse con variable de rama preview (`CF_PAGES_BRANCH !== 'main'`), el script inyecta automáticamente:
    ```http
      X-Robots-Tag: noindex, nofollow
    ```
  - Esto garantiza que ningún rastreador web indexe inadvertidamente el entorno de vista previa de Cloudflare (`*.pezcode.pages.dev`).

---

## 8. Limpieza de Consola y Ausencia de Errores en Tiempo de Ejecución

Durante la ejecución completa de los tests de Playwright en Chromium:
- **Errores de Hidratación:** 0 (`Hydration failed because the server rendered HTML didn't match the client` no se registró en ninguna ocasión).
- **Advertencias Fatales:** 0 errores de JavaScript en consola.
- **Auto Ads:** No se detectaron bloques huérfanos `<ins className="adsbygoogle" data-ad-slot="auto">`, eliminando los fallos de hidratación asociados con inyección asíncrona de iframes publicitarios.
- **Estabilidad de E2E:** Subsanado el timeout en la navegación TOC móvil mediante pre-sembrado determinista del consentimiento y scroll seguro del elemento interactivo.

---

## Conclusión de QA
El Release Candidate Fase 19 cumple con todos los estándares técnicos y de experiencia de usuario definidos en el Engineering OS de PezCode. Las pruebas de navegador, maquetación en 6 viewports y comportamiento de consentimiento se encuentran aprobadas al 100%. La validación remota en Cloudflare Preview queda sujeta a la apertura del Pull Request en GitHub.
