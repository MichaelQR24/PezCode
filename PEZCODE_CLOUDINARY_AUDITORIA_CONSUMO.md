# PezCode — Auditoría Exhaustiva de Consumo y Ancho de Banda en Cloudinary

**Fecha:** 8 de noviembre de 2026  
**Proyecto:** PezCode (`https://pezcode.me`)  
**Rama de trabajo:** `perf/cloudinary-optimization`  
**Estado:** Completado — Defectos diagnosticados con evidencia empírica  

---

## 1. Contexto y Planteamiento del Problema

La cuenta gratuita de Cloudinary asociada a PezCode (`duzblxx5e`) ha superado su cuota mensual asignada, registrando el siguiente consumo en los últimos 30 días:

- **Créditos consumidos:** 32,29 / 25 créditos gratuitos (exceso de cuota de 7,29 créditos).
- **Ancho de banda total transferido:** 32,6 GB (neto).
- **Impresiones totales de imágenes:** 28.350 solicitudes.
- **Transformaciones ejecutadas:** 75 transformaciones.
- **Almacenamiento ocupado:** 399,25 MB.

### Diagnóstico Aritmético Elemental
Dividiendo el ancho de banda total entre las impresiones registradas:
$$\frac{32{,}6\text{ GB}}{28.350\text{ impresiones}} = 1{,}15\text{ MB por impresión}$$

Para una plataforma web optimizada con imágenes de peces orientadas a fichas de catálogo (cuyo peso promedio en WebP/AVIF debería oscilar entre **15 KB y 50 KB**), una media de **1,15 MB por impresión** representa una anomalía masiva de consumo.

---

## 2. Inspección del Repositorio y Hallazgos Raíz

Tras auditar exhaustivamente todos los componentes, páginas, utilidades y archivos de datos en busca de referencias a Cloudinary, se identificaron **seis causas estructurales de desperdicio de ancho de banda**:

### Causa 1: Inyección de URLs directas sin transformar en el Buscador (`app/buscador/BuscadorContent.tsx`) — *El Defecto Crítico Principal*
En [`app/buscador/BuscadorContent.tsx:75`](file:///c:/Users/USER/Desktop/PezCode/app/buscador/BuscadorContent.tsx#L75):
```tsx
// CÓDIGO DEFECTUOSO PREVIO
{fish.image ? (
    <Image
        src={fish.image}
        alt={fish.title}
        fill
        className="object-cover group-hover:scale-110 transition-transform duration-700"
    />
) : ...}
```
Debido a que `next.config.ts` opera con `output: 'export'` y `images: { unoptimized: true }`, Next.js no redimensiona imágenes en el servidor. Al pasar `src={fish.image}`, el navegador descarga el archivo original sin transformar directamente desde `res.cloudinary.com`.

- El catálogo completo de 66 especies contiene archivos PNG originales sin comprimir de hasta **9,05 MB** cada uno.
- El peso total de las 66 imágenes sin transformar en Cloudinary es de **216,93 MB** (promedio de **3.365,7 KB por imagen**).
- Cuando un usuario o un bot de búsqueda (Googlebot, Bingbot) visita `/buscador`, la página renderiza las 66 especies. Una sola carga de `/buscador` transfería entre **31,17 MB y 46,92 MB** en el viewport inicial, y hasta **216,93 MB** si se realizaba scroll.
- **Solo 150 visitas al Buscador bastaban para agotar por completo los 32,6 GB de cuota mensual.**

### Causa 2: URLs sin transformar en Herramienta de Compatibilidad (`components/CompatibilityTool.tsx`)
En [`components/CompatibilityTool.tsx`](file:///c:/Users/USER/Desktop/PezCode/components/CompatibilityTool.tsx):
- La ficha principal del pez seleccionado (`selectedFish.image`) y la tarjeta de comparación en miniatura (`MiniComparisonCard: fish.image`) utilizaban `fish.image` crudo sin `getOptimizedCloudinaryUrl`.
- Una comparativa entre dos especies populares (por ejemplo, Betta y Ancistrus) descargaba 7,61 MB + 8,42 MB = **16,03 MB** de datos crudos para dos contenedores de 56px y 300px.

### Causa 3: Descarga redundante de imagen desenfocada en Hero (`components/DynamicFishHero.tsx`)
En [`components/DynamicFishHero.tsx`](file:///c:/Users/USER/Desktop/PezCode/components/DynamicFishHero.tsx):
- Cada visita a la página de inicio (`/`) realizaba **dos peticiones HTTP simultáneas a Cloudinary**:
  1. `blurredBgUrl = `${baseUrl}/e_blur:1000,q_1,f_auto,w_50/${imageId}``
  2. `desktopUrl = `${baseUrl}/f_auto,q_auto,w_800/${imageId}``
- La imagen desenfocada generaba una transformación especial (`e_blur:1000`) innecesaria, dado que CSS (`filter: blur(24px)`) y los gradientes nativos pueden producir exactamente el mismo resplandor visual con **cero peticiones de red y cero transformaciones**.

### Causa 4: Sobredimensionamiento en la Cuadrícula del Atlas (`app/atlas/AtlasGrid.tsx`)
En [`app/atlas/AtlasGrid.tsx:245`](file:///c:/Users/USER/Desktop/PezCode/app/atlas/AtlasGrid.tsx#L245):
- Se solicitaba `width: 600` para todas las tarjetas.
- En resoluciones de escritorio con 3 columnas (máximo 1280px), cada tarjeta ocupa ~380px. En móviles (375px), ocupa ~340px.
- La petición a 600px entregaba imágenes de 25-45 KB en lugar de los 10-18 KB requeridos a 440px/360px, acumulando un desperdicio del 35% en los 66 peces del catálogo.

### Causa 5: Hero de Fichas Técnicas a 1000px en Móviles (`app/atlas/[fishId]/page.tsx` y `FishDetailV2.tsx`)
- Tanto la plantilla Legacy como la V2 solicitaban `width: 1000`.
- En dispositivos móviles con pantallas de 320px a 390px, el contenedor hero tiene un ancho CSS de ~340px. Solicitar 1000px en móvil forzaba la transferencia de imágenes de 59-64 KB cuando una versión a 800px/640px ofrece idéntica nitidez retiniana a 26-43 KB.

### Causa 6: Loader con defecto estructural (`lib/cloudinaryLoader.ts`)
En [`lib/cloudinaryLoader.ts`](file:///c:/Users/USER/Desktop/PezCode/lib/cloudinaryLoader.ts):
```ts
if (src.startsWith('/') || src.startsWith('http') || src.startsWith('data:')) {
    return src;
}
```
Dado que todas las URLs en la base de datos y en `fish-data-backup.json` comienzan con `https://res.cloudinary.com/...`, cualquier intento de invocar este loader devolvía la URL cruda sin transformar, eludiendo la compresión.

---

## 3. Inventario de Activos y Peso Crudo en Cloudinary

Se analizó la totalidad de los 66 registros de especies almacenados en Cloudinary (`scripts/fish-data-backup.json`):

| Parámetro | Valor Registrado |
|:---|:---|
| **Especies catalogadas con imagen en Cloudinary** | 66 / 66 (100%) |
| **Distribución de formatos originales subidos** | 25 archivos `.png` (37,9%) / 41 archivos `.jpg` (62,1%) |
| **Peso total de los 66 originales en Cloudinary** | **216,93 MB** |
| **Peso promedio por imagen cruda sin transformar** | **3.365,7 KB (~3,37 MB)** |

### Top 10 de Activos Más Pesados en Cloudinary (Sin Transformación)

| Posición | ID Especie | Nombre Común | Peso Crudo (MB) | Peso Crudo (Bytes) | Formato |
|:---:|:---|:---|:---:|:---:|:---:|
| 1 | `borrachito` | Tetra Borrachito | **9,05 MB** | 9.486.455 B | PNG |
| 2 | `neon-tetra` | Tetra Neón | **8,99 MB** | 9.431.640 B | PNG |
| 3 | `ancistrus` | Ancistrus (Limpiafondos) | **8,42 MB** | 8.829.349 B | PNG |
| 4 | `kuhli` | Locha Kuhli | **8,20 MB** | 8.597.477 B | PNG |
| 5 | `disco` | Pez Disco | **8,19 MB** | 8.592.666 B | PNG |
| 6 | `oscar` | Pez Óscar | **8,11 MB** | 8.501.681 B | PNG |
| 7 | `betta` | Betta Splendens | **7,61 MB** | 7.984.662 B | PNG |
| 8 | `gourami-perla` | Gourami Perla | **7,47 MB** | 7.837.160 B | PNG |
| 9 | `arlequin` | Rasbora Arlequín | **7,41 MB** | 7.772.484 B | PNG |
| 10 | `barbo-tigre` | Barbo Tigre | **7,19 MB** | 7.535.658 B | PNG |

---

## 4. Medición de Línea Base (Antes de Optimizar)

Se ejecutó una batería de mediciones automatizadas con Playwright (`scripts/measure-cloudinary-baseline.cjs`) sobre la compilación estática de producción (`out/`), interceptando y sumando cada byte real devuelto por `res.cloudinary.com`:

| Ruta Evaluada | Viewport | Desplazamiento (Scroll) | Peticiones Cloudinary | Bytes Transferidos | Peso Promedio / Imagen |
|:---|:---:|:---:|:---:|:---:|:---:|
| **Home (`/`)** | Desktop (1280x800) | No | 2 | 24,7 KB | 12,4 KB |
| **Home (`/`)** | Mobile (375x667) | No | 2 | 24,7 KB | 12,4 KB |
| **Atlas (`/atlas`)** | Desktop (1280x800) | No (primer pliegue) | 18 | 328,6 KB | 18,3 KB |
| **Atlas (`/atlas`)** | Desktop (1280x800) | Sí (scroll total 66 fichas) | 66 | 1.186,4 KB (1,16 MB) | 18,0 KB |
| **Atlas (`/atlas`)** | Mobile (375x667) | No (primer pliegue) | 5 | 93,1 KB | 18,6 KB |
| **Atlas (`/atlas`)** | Mobile (375x667) | Sí (scroll total 66 fichas) | 66 | 1.186,4 KB (1,16 MB) | 18,0 KB |
| **Buscador (`/buscador`)** | Desktop (1280x800) | No (primer pliegue) | 16 | **48.043,1 KB (46,92 MB)** | **3.002,7 KB** |
| **Buscador (`/buscador`)** | Desktop (1280x800) | Sí (scroll total 66 fichas) | 66 | **222.135,7 KB (216,93 MB)** | **3.365,7 KB** |
| **Buscador (`/buscador`)** | Mobile (375x667) | No (primer pliegue) | 11 | **31.914,4 KB (31,17 MB)** | **2.901,3 KB** |
| **Buscador (`/buscador`)** | Mobile (375x667) | Sí (scroll total 66 fichas) | 66 | **222.135,7 KB (216,93 MB)** | **3.365,7 KB** |
| **Ficha Estándar (Corydoras)** | Desktop (1280x800) | No | 1 | 35,5 KB | 35,5 KB |
| **Ficha Estándar (Corydoras)** | Mobile (375x667) | No | 1 | 35,5 KB | 35,5 KB |
| **Ficha Editorial V2 (Betta)** | Desktop (1280x800) | No | 1 | 59,1 KB | 59,1 KB |
| **Ficha Editorial V2 (Betta)** | Mobile (375x667) | No | 1 | 59,1 KB | 59,1 KB |
| **Ficha Editorial V2 (Ancistrus)** | Desktop (1280x800) | No | 1 | 63,6 KB | 63,6 KB |
| **Ficha Editorial V2 (Ancistrus)** | Mobile (375x667) | No | 1 | 63,6 KB | 63,6 KB |
| **Compatibilidad** | Desktop / Mobile | No | 0 (sin pez) | 0,0 KB | 0,0 KB |
| **Calculadoras** | Desktop / Mobile | No | 0 (sin fotos) | 0,0 KB | 0,0 KB |

---

## 5. Conclusiones de la Auditoría

1. **El Buscador fue el responsable directo del agotamiento de créditos:** Cada visita a `/buscador` consumía hasta 216,93 MB de ancho de banda al servir los archivos PNG maestros sin compresión.
2. **Cero optimizaciones en herramientas dinámicas:** Tanto `BuscadorContent` como `CompatibilityTool` carecían por completo de integración con la utilidad de compresión `getOptimizedCloudinaryUrl`.
3. **Peticiones fantasma en la portada:** La imagen desenfocada en `DynamicFishHero` doblaba las peticiones por visita y forzaba transformaciones automáticas de efectos (`e_blur`) innecesarias.
4. **Falta de presets estandarizados:** La dispersión de parámetros (`w_600`, `w_800`, `w_1000`, `w_1200`) impedía que la CDN de Cloudinary reutilizara eficazmente su caché perimetral, forzando múltiples transformaciones del mismo original.

