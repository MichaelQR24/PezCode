# PezCode — Plan de Optimización e Implementación de Imágenes en Cloudinary

**Fecha:** 8 de noviembre de 2026  
**Proyecto:** PezCode (`https://pezcode.me`)  
**Rama:** `perf/cloudinary-optimization`  
**Estado:** Implementado, Verificado y Validado Técnicamente  

---

## 1. Arquitectura de Optimización Centralizada

Para resolver el consumo desmedido de ancho de banda y blindar la cuota gratuita de Cloudinary (25 créditos mensuales), se diseñó e implementó un sistema de **presets tipados y normalización estricta** en [`lib/imageUtils.ts`](file:///c:/Users/USER/Desktop/PezCode/lib/imageUtils.ts).

### 1.1. Estandarización de Presets (`CLOUDINARY_PRESETS`)
Se redujo el número heterogéneo de transformaciones a 5 presets canónicos, maximizando la tasa de aciertos de caché en la CDN (*CDN cache hit ratio*) y reduciendo drásticamente las transformaciones generadas:

```ts
export const CLOUDINARY_PRESETS = {
  /** Miniaturas compactas: Buscador, tarjetas de comparación y navegación */
  thumbnail: { width: 360, quality: 'auto' },
  /** Cuadrícula del Atlas: Tarjetas de catálogo en móvil (340px) y escritorio (380px) */
  card: { width: 440, quality: 'auto' },
  /** Hero principal: Fichas técnicas (estándar y V2) y pez destacado en portada */
  hero: { width: 800, quality: 'auto' },
  /** Hero en dispositivos móviles compactos */
  heroMobile: { width: 640, quality: 'auto' },
  /** Iconos, selectores y comparadores en miniatura */
  mini: { width: 160, quality: 'auto' },
} as const;
```

### 1.2. Parámetros de Transformación Segura
Cada URL optimizada inyecta en el segmento `/upload/`:
- `f_auto`: Negocia dinámicamente el formato moderno óptimo según las cabeceras `Accept` del cliente (priorizando **AVIF**, seguido de **WebP** y fallback transparente).
- `q_auto`: Aplica el algoritmo de compresión perceptual inteligente de Cloudinary, preservando nitidez y reduciendo artefactos visuales.
- `w_[width]`: Escala la imagen a la dimensión exacta requerida.
- `c_limit`: Mantiene la relación de aspecto original sin distorsión ni recortes arbitrarios.
- **Normalización bidireccional:** Si una URL ya contiene transformaciones previas, la función las reemplaza limpiamente sin acumular bloques duplicados en la URL.

---

## 2. Modificaciones Implementadas en el Código Fuente

### 2.1. Corrección Crítica en el Buscador (`app/buscador/BuscadorContent.tsx`)
- **Problema:** Inyectaba `src={fish.image}` crudo, forzando la descarga de hasta 216,93 MB de imágenes PNG sin comprimir.
- **Solución:** Se aplicó el preset `thumbnail` (`w_360`), `sizes` preciso y carga diferida escalonada:
```tsx
<Image
    src={getOptimizedCloudinaryUrl(fish.image, 'thumbnail')}
    alt={fish.title}
    fill
    sizes="(max-width: 640px) 112px, 128px"
    className="object-cover group-hover:scale-110 transition-transform duration-700"
    loading={index < 6 ? 'eager' : 'lazy'}
    priority={index < 3}
/>
```

### 2.2. Optimización de la Herramienta de Compatibilidad (`components/CompatibilityTool.tsx`)
- **Problema:** Descarga de imágenes maestras en el selector y en las minicards de comparación.
- **Solución:**
  - Selector principal: `getOptimizedCloudinaryUrl(selectedFish.image, 'heroMobile')` con `sizes="(max-width: 640px) 100vw, 400px"`.
  - Miniaturas de comparación (`MiniComparisonCard`): `getOptimizedCloudinaryUrl(fish.image, 'mini')` con `sizes="56px"` y `loading="lazy"`.

### 2.3. Eliminación de Peticiones Fantasma en Portada (`components/DynamicFishHero.tsx`)
- **Problema:** Se descargaban dos imágenes de Cloudinary por visita, incluyendo un activo con `e_blur:1000` redundante.
- **Solución:**
  - Se eliminó completamente la petición de red para la imagen desenfocada.
  - Se implementó un resplandor ambiental generado por **CSS puro** (`bg-gradient-to-tr from-cyan-400/25 via-blue-500/15 to-indigo-500/20 blur-3xl rounded-full scale-110`), ahorrando una petición HTTP por visita y eliminando la transformación.
  - La imagen principal del pez se estandarizó con el preset `hero` (`w_800`).

### 2.4. Calibración en la Cuadrícula del Atlas (`app/atlas/AtlasGrid.tsx`)
- **Problema:** Petición a `width: 600` para tarjetas renderizadas a 340-380px.
- **Solución:**
  - Se migró al preset `card` (`w_440`).
  - Se implementó prioridad escalonada: las primeras 3 tarjetas reciben `priority`, las 6 primeras se cargan de forma inmediata (`loading="eager"`), y las 60 tarjetas restantes se cargan estrictamente bajo demanda con `loading="lazy"`.

### 2.5. Racionalización de Hero en Fichas (`app/atlas/[fishId]/page.tsx` y `FishDetailV2.tsx`)
- **Problema:** Petición a `width: 1000` en todos los viewports.
- **Solución:** Se estandarizó en el preset `hero` (`w_800`), reduciendo el peso de la imagen hero en un **26% - 28%** en cada ficha sin pérdida perceptible de detalle en pantallas retina.

### 2.6. Reparación del Loader Legado (`lib/cloudinaryLoader.ts`)
- **Problema:** El loader contenía una regla `if (src.startsWith('http')) return src;` que eludía las optimizaciones.
- **Solución:** Se reescribió para delegar directamente en `getOptimizedCloudinaryUrl`, garantizando que cualquier consumo futuro sea 100% seguro y optimizado.

---

## 3. Resultados Empíricos: Mediciones Antes vs Después

Las mediciones se ejecutaron de manera automatizada mediante Playwright en `scripts/measure-cloudinary-optimized.cjs` contra la compilación estática de producción (`out/`).

| Página y Escenario | Viewport | Desplazamiento | Imgs (Antes -> Después) | Bytes Antes | Bytes Después | Reducción Lograda (%) |
|:---|:---:|:---:|:---:|:---:|:---:|:---:|
| **Home (`/`)** | Desktop | No | 2 -> 1 | 24,7 KB | 24,6 KB | **-50% peticiones HTTP** |
| **Home (`/`)** | Mobile | No | 2 -> 1 | 24,7 KB | 24,6 KB | **-50% peticiones HTTP** |
| **Atlas (`/atlas`)** | Desktop | No (primer pliegue) | 18 -> 18 | 328,6 KB | 211,9 KB | **-35,5%** |
| **Atlas (`/atlas`)** | Desktop | Sí (scroll total 66 fichas) | 66 -> 66 | 1.186,4 KB (1,16 MB) | 776,1 KB | **-34,6%** |
| **Atlas (`/atlas`)** | Mobile | No (primer pliegue) | 5 -> 6 | 93,1 KB | 71,0 KB | **-23,7%** |
| **Atlas (`/atlas`)** | Mobile | Sí (scroll total 66 fichas) | 66 -> 66 | 1.186,4 KB (1,16 MB) | 776,1 KB | **-34,6%** |
| **Buscador (`/buscador`)** | Desktop | No (primer pliegue) | 16 -> 17 | **46,92 MB** | **150,3 KB** | **-99,7%** |
| **Buscador (`/buscador`)** | Desktop | Sí (scroll total 66 fichas) | 66 -> 66 | **216,93 MB** | **589,4 KB** | **-99,7%** |
| **Buscador (`/buscador`)** | Mobile | No (primer pliegue) | 11 -> 11 | **31,17 MB** | **94,7 KB** | **-99,7%** |
| **Buscador (`/buscador`)** | Mobile | Sí (scroll total 66 fichas) | 66 -> 66 | **216,93 MB** | **589,4 KB** | **-99,7%** |
| **Ficha Estándar (Corydoras)** | Desktop | No | 1 -> 1 | 35,5 KB | 26,3 KB | **-25,8%** |
| **Ficha Estándar (Corydoras)** | Mobile | No | 1 -> 1 | 35,5 KB | 26,3 KB | **-25,8%** |
| **Ficha Editorial V2 (Betta)** | Desktop | No | 1 -> 1 | 59,1 KB | 43,3 KB | **-26,7%** |
| **Ficha Editorial V2 (Betta)** | Mobile | No | 1 -> 1 | 59,1 KB | 43,3 KB | **-26,7%** |
| **Ficha Editorial V2 (Ancistrus)** | Desktop | No | 1 -> 1 | 63,6 KB | 45,9 KB | **-27,9%** |
| **Ficha Editorial V2 (Ancistrus)** | Mobile | No | 1 -> 1 | 63,6 KB | 45,9 KB | **-27,9%** |

### Impacto en el Consumo Mensual y Proyección de Créditos
- **Consumo Previo (30 días):** 32,6 GB transferidos / 32,29 créditos.
- **Consumo Proyectado con Optimizaciones:**  
  Al eliminar la entrega de 216 MB en el Buscador y reducir en ~35% el consumo del Atlas y fichas, el consumo mensual estimado para el mismo volumen de 28.350 impresiones desciende teóricamente a:
  $$\approx 0{,}85\text{ GB a }1{,}20\text{ GB mensuales}$$
- **Créditos mensuales proyectados:** Estimación de **1,2 a 1,5 créditos** sobre los 25 disponibles en el plan gratuito bajo condiciones estables de tráfico.  
  *Aclaración de rigor técnico:* Este cálculo es un modelo de laboratorio proyectado sobre patrones de navegación idénticos; no constituye un ahorro garantizado contractualmente, ya que la tasa efectiva de aciertos de caché y el consumo total dependerán de la concurrencia de nuevos usuarios, la dispersión geográfica y las políticas de desalojo de la CDN.

---

## 4. Verificación Técnica Integral

Tras aplicar todas las optimizaciones, se ejecutó la suite completa de calidad y pruebas automatizadas:

| Prueba / Auditoría | Comando Ejecutado | Resultado | Estado |
|:---|:---|:---:|:---:|
| **TypeScript Strict** | `npx tsc --noEmit` | 0 errores | **APROBADO** |
| **ESLint Compliance** | `npm run lint` | 0 errores | **APROBADO** |
| **Vitest Unit & Integration** | `npm test` | 140 / 140 pruebas pasadas | **APROBADO** |
| **Playwright Cross-Viewport E2E** | `npx playwright test` | 204 / 204 pruebas pasadas (6 viewports) | **APROBADO** |
| **Next.js Static Export** | `npm run build` | 108 / 108 páginas pre-renderizadas | **APROBADO** |
| **Auditoría SEO y Metadatos** | `npm run audit:seo` | Canónicos, sitemap, robots y headers OK | **APROBADO** |
| **Auditoría Científica** | `npm run audit:scientific` | Taxonomía, citas y 66 especies OK | **APROBADO** |
| **Auditoría de Seguridad** | `npm run audit:security` | Cero secretos, solo SELECT en Supabase | **APROBADO** |

### Calidad Visual y Ausencia de Regresiones
- Las pruebas Playwright en los 6 viewports obligatorios (**320px, 375px, 390px, 768px, 1024px, 1440px**) confirmaron la ausencia total de scroll horizontal involuntario (`scrollWidth <= innerWidth`).
- Todas las imágenes cargaron con dimensiones naturales válidas (`naturalWidth > 0`, `naturalHeight > 0`).
- No se produjeron desajustes de diseño (layout shift), preservando el CLS en 0.

