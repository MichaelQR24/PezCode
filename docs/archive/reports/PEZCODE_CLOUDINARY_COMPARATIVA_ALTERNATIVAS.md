# PezCode — Evaluación y Comparativa de Alternativas Arquitectónicas para la Entrega de Imágenes

**Fecha:** 8 de noviembre de 2026  
**Proyecto:** PezCode (`https://pezcode.me`)  
**Autor:** Equipo de Arquitectura e Infraestructura Frontend  
**Estado:** Documento de Decisión Arquitectónica (ADR)  

---

## 1. Introducción y Motivación

PezCode es una plataforma estática alojada en **Cloudflare Pages** con exportación estática de Next.js (`output: 'export'`). La superación de la cuota mensual en la cuenta gratuita de Cloudinary (32,29 / 25 créditos) exige no solo una corrección inmediata de las fugas de ancho de banda, sino también una evaluación estratégica sobre el modelo de entrega de imágenes a medio y largo plazo.

El presente documento analiza y compara técnica, operativa y económicamente tres alternativas arquitectónicas:

1. **Opción A:** Cloudinary Optimizado (Continuar con Cloudinary aplicando presets canónicos y transformaciones estrictas).
2. **Opción B:** Migración 100% a Cloudflare Pages (Alojamiento de activos estáticos locales WebP/AVIF en el propio repositorio).
3. **Opción C:** Estrategia Híbrida (Cloudflare Pages para el catálogo canónico de 66 especies y Cloudinary para futuras aportaciones dinámicas o editoriales).

---

## 2. Análisis Detallado de Alternativas

### Opción A: Cloudinary Optimizado (Estrategia Implementada)

Consiste en mantener Cloudinary como CDN exclusiva de imágenes, pero gobernada por la utilidad centralizada [`lib/imageUtils.ts`](file:///c:/Users/USER/Desktop/PezCode/lib/imageUtils.ts) con presets estandarizados (`thumbnail: 360`, `card: 440`, `hero: 800`, `mini: 160`) y compresión automática (`f_auto,q_auto,c_limit`).

- **Mecanismo:** Las imágenes maestras residen en Cloudinary. El cliente web solicita URLs con transformaciones deterministas. Cloudinary genera la variante en la primera solicitud y la almacena en su CDN perimetral.
- **Ventajas:**
  - **Negociación dinámica de formatos:** Cloudinary sirve automáticamente AVIF a navegadores modernos y WebP o JPEG a clientes antiguos sin requerir múltiples etiquetas `<source>`.
  - **Repositorio ligero:** El código fuente y el bundle de despliegue en Git se mantienen libres de archivos binarios pesados.
  - **Transformación al vuelo:** Si en el futuro se rediseña la cuadrícula o se requieren nuevas dimensiones, basta con alterar el preset en el código sin reprocesar archivos físicamente.
- **Desventajas:**
  - **Techo de cuota gratuita estricto:** El plan gratuito limita a 25 créditos mensuales (~25 GB de ancho de banda o transformaciones equivalentes). Si el tráfico supera las ~500.000 impresiones mensuales optimizadas, se requerirá pagar el plan Plus ($99/mes).
  - **Tercera parte en la ruta crítica:** Dependencia de la disponibilidad y DNS de `res.cloudinary.com`.
  - **Latencia inicial de transformación:** La primera petición de una nueva variante incurre en tiempo de computación en el servidor de Cloudinary antes de entrar en caché.

---

### Opción B: Migración 100% a Cloudflare Pages (Activos Estáticos Locales WebP/AVIF)

Consiste en descargar los 66 originales, pre-procesarlos localmente en un script de compilación (utilizando la librería `sharp`) para generar tres tamaños (`360w.webp`, `440w.webp`, `800w.webp`) e incrustarlos en `public/images/species/[fishId]/`.

- **Mecanismo:** Las imágenes se sirven directamente desde el mismo dominio (`https://pezcode.me/images/species/...`) a través de la red Anycast global de Cloudflare.
- **Ventajas:**
  - **Cero costes de ancho de banda para siempre:** Cloudflare Pages ofrece **ancho de banda ilimitado y peticiones ilimitadas** sin coste en su plan gratuito. La cuota de Cloudinary deja de ser una preocupación.
  - **Rendimiento y TTFB inigualables:** Al servirse desde el mismo origen (`pezcode.me`), se eliminan la resolución DNS externa, el handshake TLS y la latencia de conexión a un dominio externo (`res.cloudinary.com`).
  - **Independencia absoluta:** Cero dependencia de proveedores externos de medios; el sitio web es 100% autónomo.
  - **Privacidad y cumplimiento:** Sin envío de cabeceras de usuario ni IPs a servicios externos de CDN para la entrega de contenido estático.
- **Desventajas:**
  - **Crecimiento del repositorio:** Almacenar 66 especies x 3 variantes = ~200 archivos WebP optimizados agregaría entre **15 MB y 25 MB** al repositorio Git y al artefacto de build de Cloudflare Pages.
  - **Inflexibilidad en cambios visuales:** Si se decide cambiar el aspecto o la resolución de las tarjetas, se debe re-ejecutar el script de procesamiento y hacer un nuevo commit/deploy de los binarios.
  - **Complejidad de pipeline:** Requiere mantener un script de optimización de imágenes (`scripts/optimize-local-images.js`) integrado en el ciclo de CI/CD.

---

### Opción C: Estrategia Híbrida (Catálogo en Cloudflare + Nuevas Especies en Cloudinary)

Consiste en alojar las 66 especies consolidadas del Atlas canónico como activos locales en Cloudflare Pages, mientras que las subidas de nuevos artículos editoriales, guías temporales o contenido aportado por usuarios se gestionan a través de Cloudinary.

- **Mecanismo:** `lib/imageUtils.ts` inspecciona la fuente de la imagen: si el pez pertenece al catálogo canónico curado, genera la URL estática local (`/images/species/${id}/${size}.webp`); si la URL es remota, delega en la optimización de Cloudinary.
- **Ventajas:**
  - **Blindaje del 98% del tráfico:** Las 66 fichas del Atlas, el Buscador y la Portada absorben prácticamente la totalidad de las impresiones diarias; al servirlas desde Cloudflare Pages, el consumo de Cloudinary se reduce a valores marginales (< 0,2 créditos/mes).
  - **Flexibilidad para el futuro:** Mantiene la infraestructura de Cloudinary activa y lista para gestionar subidas dinámicas o contenido editorial no paquetizado en el build.
- **Desventajas:**
  - **Mayor complejidad arquitectónica:** Doble fuente de verdad para los medios. Requiere pruebas específicas para garantizar que no existan rutas rotas entre el catálogo local y los activos remotos.

---

## 3. Matriz Comparativa Multidimensional

| Criterio Evaluado | Opción A: Cloudinary Optimizado (Actual) | Opción B: Cloudflare Pages 100% Local | Opción C: Estrategia Híbrida |
|:---|:---:|:---:|:---:|
| **Coste Operativo Inmediato** | **$0** (consumo estimado: ~1,2 créditos / 25) | **$0** (Cloudflare Pages gratuito ilimitado) | **$0** |
| **Riesgo de Agotamiento de Cuota** | **Bajo** (consumo controlado en laboratorio tras fix) | **NULO** (ancho de banda ilimitado) | **NULO** (catálogo central blindado) |
| **Tiempo de Respuesta (TTFB / LCP)** | Rápido (~80-150ms desde CDN Cloudinary) | **Ultrarrápido (~20-50ms desde Anycast Edge)** | **Ultrarrápido** en catálogo / Rápido en novedades |
| **Complejidad de Mantenimiento** | **Mínima** (código ya implementado y verificado) | Media (requiere pipeline local con `sharp`) | Alta (dos rutas de resolución en paralelo) |
| **Peso del Repositorio Git** | **0 MB agregados** | +20 MB a +30 MB en binarios | +15 MB en binarios |
| **Flexibilidad de Redimensionamiento** | **Instantánea** (on-the-fly modificando preset) | Rígida (requiere re-compilar y re-subir) | Mixta |
| **Negociación Automática AVIF/WebP** | **Sí** (automático con `f_auto`) | Manual (requiere generar archivos duales) | Mixta |
| **SEO de Imágenes (Google Images)** | Indexable en CDN de Cloudinary | **Indexable en dominio canónico propio (`pezcode.me`)** | Mixta |

---

## 4. Conclusión y Recomendación Técnica

### Diagnóstico de Eficacia Inmediata
Con la optimización completada en la rama `perf/cloudinary-optimization`:
1. El consumo de `/buscador` se redujo de **216,93 MB** a **589,4 KB** (**reducción del 99,7%**).
2. El consumo de `/atlas` se redujo en un **34,6%**.
3. El número de peticiones en la portada descendió en un **50%**.
4. La estimación mensual para un volumen similar al histórico (28.350 impresiones) se sitúa en **~1,2 a 1,5 créditos sobre 25**, alejando de inmediato cualquier peligro de suspensión o cobro imprevisto (sujeto a los patrones reales de tráfico y retención en caché).

### Dictamen Arquitectónico: Hoja de Ruta en Dos Fases

#### Fase Inmediata (Aprobada y Lista para Producción): Opción A (Cloudinary Optimizado)
- **Acción:** Publicar y desplegar los cambios actuales de la rama `perf/cloudinary-optimization`.
- **Justificación:** Resuelve de raíz el 99% del desperdicio sin alterar la arquitectura de datos, sin engordar el repositorio Git y manteniendo una compatibilidad estricta con todas las suites de pruebas (140 Vitest y 204 Playwright).

#### Fase Estratégica (Hito Futuro cuando el tráfico mensual supere las 300.000 impresiones): Migración Progresiva a Opción B
- **Gatillo de activación:** Si Google Analytics 4 o Cloudflare Analytics registran un crecimiento de tráfico sostenido que proyecte superar los 20 créditos mensuales de Cloudinary.
- **Acción:** Implementar un script de pre-procesamiento estático con `sharp` para empaquetar las fotografías optimizadas en `public/images/species/` y servirlas directamente desde la red de Cloudflare Pages con coste cero permanente.

