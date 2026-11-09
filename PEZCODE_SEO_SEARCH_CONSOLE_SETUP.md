# PezCode — Protocolo Operativo de Configuración y Verificación en Google Search Console
## Fase 21: Vinculación de Propiedad de Dominio, Sitemap y Monitoreo de Indexación

**Fecha:** 8 de noviembre de 2026  
**Dominio Oficial:** `https://pezcode.me`  
**DNS Provider:** Cloudflare DNS  
**Hosting Frontend:** Cloudflare Pages  
**Sitemap Canónico:** `https://pezcode.me/sitemap.xml`  
**Robots Canónico:** `https://pezcode.me/robots.txt`  

---

## 1. Alcance y Tipo de Propiedad Recomendada

Para una cobertura exhaustiva que abarque subdominios (`www`, `api` si existieran en el futuro) y protocolos (`https://`), **se debe dar de alta una Propiedad de Dominio (Domain Property)** en Google Search Console (`search.google.com/search-console`):
- **Identificador de Propiedad:** `pezcode.me`
- **Método Obligatorio de Verificación:** Registro DNS TXT en Cloudflare.
- **Propiedad complementaria (opcional para pruebas de inspección rápida de URL):** Prefijo de URL `https://pezcode.me/`.

---

## 2. Paso a Paso: Verificación por Registro DNS en Cloudflare

1. **Obtener el Token de Google Search Console:**
   - Iniciar sesión en Google Search Console con la cuenta oficial de PezCode.
   - Seleccionar **Añadir propiedad** → **Dominio**.
   - Ingresar `pezcode.me` y pulsar **Continuar**.
   - Copiar la cadena de texto de verificación provista por Google:  
     `google-site-verification=XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX`

2. **Acceder a la Consola de Cloudflare:**
   - Entrar en `dash.cloudflare.com` y seleccionar la zona `pezcode.me`.
   - Ir al menú lateral **DNS** → **Records**.

3. **Crear el Registro TXT:**
   - Pulsar **Add record**.
   - **Type:** `TXT`
   - **Name:** `@` (o `pezcode.me`)
   - **Content:** `google-site-verification=XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX`
   - **TTL:** `Auto`
   - Guardar el registro.

4. **Confirmar en Search Console:**
   - Regresar a Google Search Console y pulsar **Verificar**.
   - Gracias a la propagación casi instantánea de la red anycast de Cloudflare, la verificación suele completarse en menos de 60 segundos.

---

## 3. Envío y Validación del Sitemap

Una vez verificada la propiedad, se debe enviar formalmente el sitemap dinámico pre-renderizado:

1. En el panel lateral de Search Console, navegar a **Indexación** → **Sitemaps**.
2. En el campo *Añadir un sitemap nuevo*, ingresar la ruta relativa:  
   `sitemap.xml`
3. Pulsar **Enviar**.
4. **Verificación de Respuesta:**
   - Estado esperado: **Correcto** (Color verde).
   - URLs descubiertas: **103**.
   - Si el crawler reporta "No se ha podido obtener", esperar 10 minutos o solicitar inspección directa de la URL `https://pezcode.me/sitemap.xml` para forzar la actualización de caché del rastreador.

---

## 4. Auditoría de las 103 URLs mediante Inspección de URL

### Flujo de Trabajo para Nuevos Despliegues:
1. Utilizar la barra superior de **Inspección de URLs** e ingresar la URL canónica (e.g., `https://pezcode.me/atlas/betta`).
2. Comprobar los 4 veredictos esenciales:
   - **Presencia en Google:** *La URL está en Google* (o *La URL no está en Google* si es nueva).
   - **Cobertura:** *Indexada, no enviada en sitemap* o *Enviada e indexada*.
   - **Canónica declarada por el usuario:** Debe coincidir exactamente byte a byte con `https://pezcode.me/atlas/betta`.
   - **Canónica seleccionada por Google:** Debe coincidir con la declarada por el usuario.
3. Para páginas recién publicadas o modificadas, pulsar **Solicitar Indexación**.

---

## 5. Matriz de Estados de Cobertura y Plan de Acción

| Estado en Search Console | Causa Técnica | Diagnóstico en PezCode | Acción Requerida |
| :--- | :--- | :--- | :--- |
| **Página indexada (Correcto)** | Googlebot rastreó y aceptó la página en su índice. | 103 URLs cumplen requisitos técnicos. | Monitorear impresiones y CTR en rendimiento. |
| **Rastreada: actualmente sin indexar** | Googlebot descargó el HTML pero decidió no indexarlo por baja calidad o similitud. | Mitigado en Fase 21: relatos únicos "Detrás del Cristal", parámetros verificados y títulos diferenciados. | Si ocurre, comprobar que la ficha tenga enlaces contextuales desde el Atlas y guías. |
| **Detectada: actualmente sin indexar** | Google conoció la URL (por sitemap o enlaces), pero aún no ha asignado presupuesto de rastreo para descargarla. | Común en sitios nuevos. | Aumentar enlaces internos desde las páginas más rastreadas (Home, `/atlas`, `/aprende`). |
| **Página alternativa con etiqueta canónica adecuada** | La URL apunta a otra mediante `rel="canonical"`. | Cero URLs duplicadas o paramétricas en producción. Si aparece en `*.pages.dev`, es el comportamiento esperado. | Comprobar que solo aparezca para dominios preview o slugs descontinuados. |
| **Excluida por la etiqueta 'noindex'** | Cabecera HTTP `X-Robots-Tag: noindex` o meta tag. | Implementado estrictamente en Cloudflare Preview (`_headers`). | Verificar que el dominio de producción `https://pezcode.me` **NUNCA** devuelva cabecera `noindex`. |
| **Error 404 (No encontrada)** | Enlace roto hacia una ruta inexistente. | Validado en Fase 21: 0 enlaces rotos sobre 109 comprobados. | Si un rastreador externo solicita una ruta antigua, revisar y asegurar fallback o redirección limpia. |

---

## 6. Monitoreo de Core Web Vitals y Rendimiento Móvil

En la sección **Experiencia** → **Métricas web principales**:
- **LCP (Largest Contentful Paint):** Objetivo `<= 2.5s`. Optimizado mediante `getOptimizedCloudinaryUrl`, Next.js `unoptimized: true` y formatos modernos WebP/AVIF servidos por CDN.
- **INP (Interaction to Next Paint):** Objetivo `<= 200ms`. Garantizado por hidratación limpia de React 19 y cero scripts bloqueantes en el hilo principal.
- **CLS (Cumulative Layout Shift):** Objetivo `<= 0.1`. Garantizado por contenedores con `aspect-ratio` explícito en imágenes y badges con coordenadas relativas seguras.

---

## 7. Protocolo de Inspección Periódica (Checklist Quincenal)

- [ ] **Semana 1:** Revisar informe de Cobertura de Páginas. Verificar que las 103 URLs permanezcan en estado *Válido*.
- [ ] **Semana 2:** Analizar informe de *Rendimiento*: Palabras clave con impresiones crecientes pero bajo CTR (oportunidades de mejora en meta title/description).
- [ ] **Semana 3:** Inspeccionar informe de *Datos Estructurados* (Taxon, Article, FAQPage, BreadcrumbList). Confirmar cero advertencias críticas.
- [ ] **Semana 4:** Verificar informe de *Seguridad y Acciones Manuales*. Confirmar "No se han detectado problemas".

