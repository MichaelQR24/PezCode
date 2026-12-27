# PezCode — Estado Operativo Actual (`STATE.md`)

**Última actualización:** 2026-12-25
**Proyecto:** PezCode (`https://pezcode.me`)
**Objetivo comercial:** Desarrollar progresivamente cada sección sobre el diseño original de PezCode, consolidando tráfico orgánico y futura monetización con Google AdSense con presupuesto adicional **S/ 0**.

---

## 1. Estado Git y Etapa Actual

- **Etapa actual:** **Etapa 02.2 — Visibilidad condicional de la barra promocional** (implementada y publicada en la rama de desarrollo `feat/pezcode-peces`: oculta en `/` incluyendo anclas/query, visible en `/peces`, `/peces/[slug]` y demás páginas con actualización automática vía `usePathname`).
- **Rama activa:** `feat/pezcode-peces` (worktree `C:\Users\USER\Desktop\PezCode-original`), conservando intactas `feat/pezcode-inicio` (`a91f1db`) y `restore/pezcode-original` (`28d6a0f`).
- **Respaldo histórico preservado intacto:**
  - `restore/pezcode-original` @ `28d6a0f` (PezCode original completo antes de Etapa 01).
  - `feat/pezcode-v2-aqua-lab` @ `4e9b2f7` (worktree `C:\Users\USER\Desktop\PezCode`; preserva Fases 25–28A en `1d89054` con las 12 fotografías reales verificadas + 36 WebP + manifiesto de licencias + `sync-supabase-storage.js`).
  - `main` permaneció en `d9f2700` según el diagnóstico previo; el propietario publicó únicamente la rama de desarrollo en `eeccdf9`. No se autorizó merge ni despliegue de producción.

---

## 2. Alcance Implementado en Etapa 01 (Inicio)

- **Identidad visual original preservada al 100 %:** barra promocional superior naranja-rosa (ahora dirigida al ancla `/#calculadora-litraje`), logotipo `iconopezcode.svg`, cabecera blanca sticky, pill azul `Inicio`, hero azul océano `#020617` con cáusticas/burbujas/ondas, tarjetas `glass` inferiores y pie de página `#0f172a`.
- **Navegación (escritorio y móvil):** exclusivamente **`Inicio`** (`/`) en `components/Navbar.tsx`; pie de página limpio con enlaces activos e institucionales/legales sin enlaces muertos.
- **Calculadora interactiva de litraje integrada en la portada azul (`#calculadora-litraje`):**
  - Motor matemático puro y determinista (`lib/volumeCalculator.ts`, implementado en paralelo por **Codex CLI** en worktree aislado + 49 pruebas unitarias en `lib/volumeCalculator.test.ts`).
  - Componente integrado (`components/HeroVolumeCalculator.tsx`): largo, ancho, alto, cambio `cm`/`in`, capacidad bruta (`L` y `gal US`), nivel de llenado ajustable (`10 %–100 %`, defecto `90 %`), volumen estimado de agua (`L` y `gal US`), diagrama SVG 3D interactivo con cotas vivas, validación de vacíos/negativos/inválidos y guía breve de medición interior (`L = largo × ancho × alto ÷ 1000`). Sin registro y sin dependencia de Supabase.
- **Secciones inferiores de Inicio conservadas sin enlaces ni imágenes rotas:** pilares (`Química Pro`, `Biblioteca`, `Convivencia`), `Ciencia y Bienestar`, `Conocimiento Experto` (`Ciclado del Acuario`, `Sistemas de Filtración`), `Claves Técnicas por Familia` (6 tarjetas) y barra institucional inferior. `FishOfTheDayCard` retirada temporalmente del render de Inicio (código preservado en `components/FishOfTheDayCard.tsx`) eliminando el 100 % de peticiones rotas a Cloudinary (`HTTP 401`).
- **Retirada temporal reversible de 95 rutas funcionales:** 11 entrypoints renombrados vía `git mv` a `_staged.page.tsx` (`atlas`, `atlas/[fishId]`, `aprende`, `aprende/[articleId]`, `calculadoras`, `compatibilidad`, `buscador`, `diagnostico`, `faq`, `glosario`, `trucos-y-ahorro`), preservando todo el código, 66 fichas, 66 relatos, 20 guías y pruebas. Inventario y estrategia SEO en [docs/ETAPA01_INVENTARIO_RUTAS.md](ETAPA01_INVENTARIO_RUTAS.md).
- **Decisión futura registrada:** el antiguo Atlas pasará a llamarse **Peces** (ruta objetivo `/peces` con migración SEO controlada desde `/atlas`), sin implementarse ni añadirse al menú todavía.
- **AdSense y Privacidad:** `public/ads.txt`, `<meta name="google-adsense-account">`, GA4, Consent Mode v2 y CMP intactos; añadido `lib/adsenseConfig.ts` para no cargar publicidad real en previews.
- **Pulido visual Etapa 01.1 (`HeroVolumeCalculator.tsx`, `WaveSeparator.tsx`, `app/page.tsx`):**
  - Integración nativa en el hero azul: gradiente glass translúcido con brillo especular cian superior, selector pill `cm`/`in` con degradado cian-azul, inputs con unidad integrada, barra de progreso luminosa en el slider, tarjetas de resultado limpias y diagrama 3D flotante con halo subacuático, reflejo de vidrio y burbujas sutiles sin cajas oscuras pesadas.
  - Olas inferiores corregidas (`WaveSeparator.tsx`): SVG periódico sin costuras (`2880×120`, dos ciclos exactos de `1440px`) con 3 capas oceánicas (brillo cian posterior, ola translúcida intermedia y frente `#f8fafc` continuo con `-mb-px`) y mayor respiro vertical en el hero (`pb-20 sm:pb-24 md:pb-28`).
- **Contenido inferior de Inicio y preparación del Pez del día (Etapa 01.2):**
  - Jerarquía inferior renovada en `app/page.tsx` sin tocar hero, calculadora ni olas: introducción breve a la acuariofilia, 3 pilares visuales (`Calidad del agua`, `Bienestar animal`, `Equilibrio del ecosistema`), ubicación protagonista para `<FishOfTheDayCard />`, bloque de fundamentos con diagrama SVG del ciclo del nitrógeno + 4 bloques prácticos (`Ciclado`, `Filtración`, `Alimentación`, `Mantenimiento`) y presentación breve de PezCode con enlaces institucionales activos.
  - Motor determinista `lib/fishOfTheDay.ts` (rotación diaria en `America/Lima` sin IA, sin Supabase por visita y sin reconstrucciones diarias) + `components/FishOfTheDayCard.tsx` (hidratación segura en React 19, demo claramente diferenciada solo en `NODE_ENV === 'development'`, oculto limpiamente en producción hasta publicar `Peces`).
- **Etapa 02.1 — Catálogo y Explorador de Peces (`/peces` y `/peces/[slug]`):**
  - Navegación principal (escritorio y móvil) actualizada a **`Inicio`** (`/`) y **`Peces`** (`/peces`).
  - Catálogo interactivo (`components/PecesExplorer.tsx` + `lib/pecesCatalog.ts`) basado en `PezCode-Peces-Prototipo-01.html`: buscador instantáneo (nombre común, científico y familia), 6 filtros combinables (familia, litraje orientativo, temperatura, tamaño adulto, comportamiento, dificultad respaldada), chips de grupo de cuidado, contador, ordenamiento, estado sin resultados, diferenciación estricta de datos desconocidos (`null`) y avisos de bienestar animal.
  - Transferencia local de volumen estimado desde Inicio (`lib/volumeTransfer.ts` + acceso discreto en `HeroVolumeCalculator.tsx`) mediante query `?litros=...&origen=estimado` y `sessionStorage`, modificable y removible por el visitante sin registro ni cambios a la lógica de la calculadora.
  - 6 fichas de referencia SSG (`/peces/betta`, `/peces/guppy`, `/peces/neon-tetra`, `/peces/barbo-tigre`, `/peces/ancistrus`, `/peces/cory`) en `components/PezDetailView.tsx` reutilizando el contenido científico verificado de Editorial V2 (respetando alcance taxonómico de género/subfamilia en `Ancistrus sp.` y `Corydoradinae`, sin historias ficticias ni fotos pendientes en producción). Las otras 60 especies siguen preservadas en `scripts/fish-data-backup.json` (66 totales).
  - Pez del día conectado al catálogo mediante `getApprovedFishOfTheDayEntries()` (devuelve `[]` mientras las fotos estén pendientes) y actualización automática tras medianoche `America/Lima` (`getMsUntilNextLimaMidnight`).
  - Migración SEO selectiva 1-a-1 preparada en `public/_redirects` (`/atlas` → `/peces` y 6 especies equivalentes) y `app/sitemap.ts` actualizado a **15 URLs activas** con cero referencias a Cloudinary en `out/`.

---

## 3. Validaciones Ejecutadas (Etapa 01 — 2026-12-06)

- **Colaboración autónoma Modalidad C (Antigravity + Codex CLI):** Codex implementó `lib/volumeCalculator.ts` y `lib/volumeCalculator.test.ts` (49/49 pruebas, 0 `any`, TS strict OK) en worktree aislado `PezCode-codex-calc` (eliminado tras integración); Antigravity ejecutó la integración UI, retirada reversible de rutas, SEO, AdSense preview guard y QA completo.
- **Suite completa (`npm run quality:full`) en `C:\Users\USER\Desktop\PezCode-original`:** TypeScript strict (`0` errores), ESLint (`0` errores), Vitest (**216 pruebas** en 11 suites: 165 preservadas + 49 calculadora + 2 AdSense config), Next.js SSG (**8 páginas activas indexables** + `robots.txt` + `sitemap.xml` + `_not-found`, cero rutas retiradas en `out/`), Playwright E2E en 6 viewports (`320px` a `1440px`, **66/66 pruebas**).
- **Auditorías:** `node scripts/audit-seo.js` (**APROBADO**: 8/8 canónicos y sitemap bidireccional, 0 rutas retiradas, 0 Cloudinary, 0 `<ins>`), `node scripts/audit-security.js` (**APROBADO**).
- **Capturas reales Antes vs Después inspeccionadas** en escritorio (`1440×900`) y móvil (`390×844` + menú móvil).

---

## 4. Estado de Plataformas Externas

| Plataforma | Estado en `feat/pezcode-inicio` | Nota operativa |
| :--- | :--- | :--- |
| **Cloudinary** | **0 peticiones / 0 referencias en `out/`** | Retirado completamente de Inicio y `<head>` |
| **Supabase** | Único backend configurado (`SELECT` + fallback offline + `.github/workflows/supabase-health.yml`) | Inicio y la calculadora funcionan 100 % sin Supabase; RLS remoto pendiente de inspección directa |
| **Cloudflare Pages** | Alojamiento objetivo estático (`output: 'export'`, `_headers` con `noindex` en no-`main`) | Sin despliegues realizados |
| **Google AdSense / GSC** | `ads.txt`, `<meta>`, Consent Mode v2, CMP y `lib/adsenseConfig.ts` listos | Sin publicidad en preview, sin nueva solicitud a AdSense y sin eliminaciones en GSC |

---

## 5. Siguiente acción y flujo vigente

1. Etapas 01, 02.1 y 02.2 implementadas; verificar su estado actual mediante CI y preview antes de ampliar el alcance. Los resultados históricos anteriores no prueban el HEAD actual.
2. El propietario autorizó continuar la misión documental de migración a agentes web. Usar ChatGPT/Gemini Web y GitHub como flujo principal; agentes locales solo bajo demanda. Base verificada antes de esta edición: `eeccdf9b60a0a95b29f3c062203e8d8bd99af46b`.
3. CI #49 falló; CI #55 (run 49060327351, `244f66e`) completó todos los controles exitosamente. Cloudflare Preview y escritura de Gemini pendientes de verificar.
4. Supabase Health integrado con autorización en `main` por PR #4 (`cd365cc`); ejecución manual #2 (49065714249) devolvió HTTP 200. Cron cada seis horas configurado; ejecución programada aún no verificada. RLS pendiente. No garantiza ausencia de pausas en Free.
5. No modificar `main`, producción, DNS, RLS ni generar gastos sin autorización expresa. Nuevas funcionalidades requieren alcance definido por Michael.

## 6. Incidencia CI #49 — adaptación de auditorías (2026-12-12)
- Evidencia del propietario: 230/230 Vitest, 14/14 archivos, build y Playwright aprobados; auditoría científica falló por exigir la tarjeta Atlas retirada del hero. Pasos posteriores omitidos.
- Corrección: comprobar presencia de HeroVolumeCalculator y su ancla sin retirar controles de honestidad editorial ni científicos. Adaptar los ensayos de rutas exportadas y canónicos a `/peces`; conservar la inyección de hidratación en su ubicación fuente histórica.
- CI #55 confirmó éxito completo en `244f66e`; los cambios posteriores requieren una nueva validación. No se modifican UI, datos, main ni Supabase.

## 7. Sincronización de infraestructura y revisión previa a publicación (2026-12-12)
- Se sincronizan exclusivamente los dos archivos de monitoreo de Supabase desde `main` hacia `feat/pezcode-peces`, sin integrar código antiguo ni modificar producción.
- El propietario confirmó que las imágenes antiguas de Cloudinary se perdieron. No restaurar Cloudinary; mantener espacios de fotografía pendiente en Peces y añadir imágenes nuevas con licencias y comprobación de carga. No usar imágenes falsas como fotografías científicas.
- CI de main #59 (49065497927): 180 pruebas E2E aprobadas, 24 fallidas por fotografías de cuatro especies en seis viewports. No desactivar controles ni publicar la nueva versión solo para borrar el indicador rojo.
- Próximo: confirmar CI de la rama de desarrollo tras sincronización, verificar Cloudflare Preview (rama de producción main, rama de preview feat/pezcode-peces), revisar visualmente y obtener autorización específica antes de fusionar a main.

## 8. Home 2.0 — fases 2.0.1 y 2.0.2 (2026-12-13)
- Michael aprobó la referencia Ocean Editorial de navbar oscura, portada con presentación a la izquierda y calculadora a la derecha, olas y contenido inferior claro. Exige buena experiencia móvil. Sin fotografías nuevas todavía; fondo CSS oceánico provisional, no imágenes inventadas. Solo Inicio y Peces están activos en navegación.
- Base anterior: `816879c`, CI #62 exitoso (49068418790) y Cloudflare Preview confirmado, alias `https://feat-pezcode-peces.pezcode.pages.dev`. Supabase acceso SQL verificado, 66 peces y 1 experiencia; RLS activado en ambas tablas, roles públicos solo SELECT en fish y sin acceso a experiences. Gemini queda opcional. No se modifica backend, producción ni DNS.
- Alcance: navbar oscura con logo original, búsqueda real de especies vía `/peces?q=...`, menú móvil, hero responsive (apilado hasta 1279 px), calculadora más compacta sin cambiar fórmulas, unidades, llenado, validación ni transferencia de volumen. Enlaces solo a rutas existentes. Prueba E2E añadida para geometría y búsqueda en los seis viewports. CI y revisión visual de esta versión pendientes. Pilares, Pez del día, categorías y guías quedan para subetapas posteriores.

## 9. Home 2.0 — fases 2.0.3 a 2.0.5 (2026-12-13)
- Base `65258a3`: CI #64 (49074158209) aprobado en todos los controles y Cloudflare Preview `fe8a0006` exitoso. El commit intermedio `143c522` falló por sintaxis de la prueba; corregido antes de validar #64.
- Implementación: cuatro pilares compactos, centro de descubrimiento responsive, tarjeta oscura Pez del día en Preview con rotación Lima y seis referencias reales, fotografía marcada pendiente. Se preserva la regla de ocultar el Pez del día en producción sin aprobaciones editoriales. No se habilitan imágenes ficticias ni se cambian los datos científicos.
- Cuatro categorías reales enlazan al catálogo mediante filtros de dificultad, grupo y litraje. Se usa Cuidados específicos en vez de un filtro de acuarios plantados que el catálogo todavía no soporta. Se mantiene advertencia de que no garantizan compatibilidad.
- Se añaden pruebas unitarias y E2E. Nuevo CI y despliegue pendientes de comprobación. Guías, footer y fotografía del hero quedan pendientes. Sin cambios en main, Supabase, Cloudflare ni gastos adicionales.

## 10. Home 2.0 — fases 2.0.6 y 2.0.7 (2026-12-13)
- Base `dcc1470`: Cloudflare confirmó Preview exitoso `76dd8f7d`. CI #65 (49075667389) aprobó TypeScript, ESLint, Vitest, build y Playwright; al último control aún ejecutaba auditorías finales.
- Guías esenciales: cuatro tarjetas editoriales con iconos, explicación desplegable nativa (details/summary), ciclo de nitrógeno adaptable y presentación institucional simplificada. Contenido en Inicio, no se restauran rutas /aprende ni se inventan enlaces a artículos. No hay fotos nuevas.
- Footer global compacto y consistente con navegación azul marino, logo original, enlaces a rutas activas y anclas, Facebook, créditos y preferencias de cookies preservados. Se añade prueba E2E en seis tamaños para guías y footer.
- CI/Preview del nuevo commit y revisión visual final pendientes. Fase 2.0.8: verificar regresiones, móvil real, accesibilidad, rendimiento y noindex; no publicar main hasta autorización específica.

## 11. Home 2.0 — fase 2.0.8, pulido técnico (2026-12-13)
- Base `b5c167c`: Cloudflare Preview `b002e9b1` exitoso; CI #66 aprobó TypeScript, ESLint, Vitest y compilación; Playwright aún en curso al último control. El CI #65 anterior sí finalizó exitosamente. Un nuevo push puede cancelar #66 por concurrencia, sin equivaler a aprobación.
- Retirar únicamente del Home la capa decorativa aleatoria WaterBackground (se conserva el componente histórico). Fondo claro coherente con olas, movimiento de olas solo en pantallas grandes y sin preferencia de movimiento reducido. CSS respeta prefers-reduced-motion; navegación y footer usan fuente existente, enlaces táctiles más amplios, slider 44px, foco visible, cierre de menú con Escape y acceso directo al contenido.
- Se añaden pruebas E2E de interacción accesible, movimiento reducido, medidas extremas y archivo exportado _headers. No se cambian fórmulas, catálogo, rutas activas, permisos, ni configuración Cloudflare. No se añade dependencia.
- Acceso directo HTTP desde el entorno de trabajo al alias Preview no disponible (DNS); verificación del encabezado servido y Lighthouse/Core Web Vitals reales pendientes. Nuevo CI y despliegue pendientes. Se requiere revisión visual real y fotografías aprobadas; producción permanece intacta.

## 12. Home 2.0 — fase 2.0.9, portada decorativa (2026-12-13)
- Base `590d001`: CI #67 (49076653965) exitoso y Preview `93f2408c` desplegado. Michael aprobó la vista previa local con el recurso de Betta proporcionado por él y su recorte móvil.
- Se prepara la integración responsive en Home mediante picture/source, degradados de contraste y espacio móvil para el pez. No se muestran etiquetas de origen en la portada; uso estrictamente decorativo, no como evidencia científica. Se preservan cálculo y olas.
- Bloqueo: el conector GitHub no recibe directamente los archivos binarios del chat. El propietario debe subir ambos WebP a `public/images/home/` en `feat/pezcode-peces`. Nombres exactos: `pezcode-home-hero-desktop.webp` (42208 bytes) y `pezcode-home-hero-mobile.webp` (32942 bytes). El fondo previo permanece activo hasta que ambos archivos estén presentes. No afirmar que el recurso está desplegado antes de confirmar el upload y el build.
- Se añade prueba E2E de selección responsive y fallback. Nuevo CI/Preview pendientes; sin cambios en main, Supabase ni configuración de Cloudflare.

- Validación de carga: el propietario subió ambos WebP en `608b16d`, con sufijo `(2)` añadido al nombre. GitHub devolvió formato WebP y tamaños esperados (42208 y 32942 bytes). Se normalizan los nombres reutilizando exactamente los mismos blobs Git, sin recomprimir. CI #68 cancelado por el nuevo push; validar el commit de normalización y su Preview antes de cerrar la fase.

## 13. Home — imágenes de guías esenciales (2026-12-13)
- Base 44d2e44: CI #70 exitoso (49079672242), Cloudflare Preview 042a721d desplegado y alias activo; imágenes de portada verificadas.
- Michael entregó cuatro recursos de Gemini para ilustrar las guías (ciclado, filtración, alimentación y mantenimiento). Originales recibidos WebP 1536×864, 733168 bytes. Copias WebP 960×540 preparadas con calidad 86, 400258 bytes totales; originales sin alterar. Uso decorativo, no evidencia fotográfica científica.
- Se integra carga diferida, aspecto 16:9, dimensiones reservadas y fallback de icono individual si el recurso falta. Se amplían pruebas E2E de carga de imágenes sin eliminar controles previos. Subida manual requerida en public/images/home/ de feat/pezcode-peces con nombres exactos home-guia-ciclado.webp, home-guia-filtracion.webp, home-guia-alimentacion.webp y home-guia-mantenimiento.webp. Los binarios aún no se han cargado. CI y Preview del nuevo commit pendientes. No se modifica main, Supabase ni configuración Cloudflare.

## 14. Home — Pez del día, recursos ilustrativos (2026-12-13)
- Base fb2c4e7: CI #72 exitoso (49126973736), Cloudflare Preview ae6c5517 desplegado según último control. Cuatro guías cargadas con nombres y tamaños correctos.
- Michael entregó seis recursos visuales generados con Gemini. Originales recibidos WebP 1536×864, 1071134 bytes; copias 960×540 calidad 86, 619296 bytes, originales intactos. ZIP verificado. Integración preparada solo en Pez del día de Preview; no se alteran photoStatus ni approvedForProduction, ni se confunden ilustraciones con fotografías verificadas. Mapeo cory -> corydoras-paleatus.webp sin cambiar ruta ni alcance taxonómico del grupo.
- Pendiente carga manual de los seis WebP en public/images/peces/ilustraciones/ de feat/pezcode-peces, CI y despliegue. Se comprueba existencia en build estático y conserva placeholder si falta un recurso. Se añaden pruebas unitarias y E2E. Catálogo y fichas permanecen como estaban, reutilización posterior del manifiesto en Preview prevista tras revisión de Home. No se modifica main, Supabase ni configuración Cloudflare.

## 15. Home — fase 2.0.10, pulido visual responsive (2026-12-13)
- Base 2acedae: seis ilustraciones verificadas (619296 bytes), CI #74 exitoso (49138645162), Cloudflare Preview cca9ed5b desplegado. Rama feat/pezcode-peces confirmada en la base antes de editar.
- Ajustes: degradado de portada delimitado al área real de imagen en móvil/tablet, espacio proporcional para el Betta, dimensiones de source móvil, reducción moderada de espacios verticales, categorías más compactas con texto legible, Pez del día con columnas equilibradas y placeholder inicial de geometría similar, CTA móvil de ancho completo, controles de calculadora ajustados y menor decoración blur en pantallas pequeñas. Se preservan fotos, datos, cálculos, enlaces, restricciones de Preview y rutas.
- Nueva prueba E2E de correspondencia de imagen/degradado, controles dentro de calculadora, proporción 16:9 de guías y ausencia de scroll horizontal. CI y Preview de este cambio pendientes; no afirmar aprobación visual sin revisar render real.
- Intento HTTP directo al alias falló por resolución DNS en entorno de trabajo. No se pudo medir Lighthouse ni cabeceras servidas. Fase 2.0.11: auditoría real y revisión visual escritorio/celular. Sin cambios en main, Supabase, configuración Cloudflare o dependencias.

## 16. Home — fase 2.0.11, auditoría de laboratorio del Preview (2026-12-13)
- Base 9435b43: CI #75 (49140454463) aprobado y Cloudflare Preview a95bf2bf confirmado exitoso. Rama feat/pezcode-peces sin commits posteriores al inicio. Producción no modificada.
- El acceso directo HTTP desde el contenedor falla por DNS; tampoco se pudo acceder al Preview ni a PageSpeed API desde búsqueda web. Se prepara un workflow independiente y limitado a esta rama para auditar el despliegue inmutable https://a95bf2bf.pezcode.pages.dev/ del commit 9435b43, con Lighthouse 13.8.0 temporal en runner, una medición móvil y una desktop, cabeceras HTTP, resumen y JSON como artefactos. No se agregan dependencias al proyecto ni se modifica Home. Workflow no usa secretos ni publica producción. Utiliza minutos del runner existente; no se ha contratado un servicio ni autorizado sobrecostos.
- El resultado de la auditoría está pendiente de ejecución y lectura. SEO bruto puede bajar por noindex intencional, no se omiten auditorías para maquillar la puntuación. INP de campo no se mide con Lighthouse de navegación; TBT es indicador de laboratorio distinto. Revisión visual humana pendiente.

## 17. PUB-01 / PUB-02 — Preparación para posible repositorio público (2026-12-13)
- Auditoría preliminar de solo lectura: 19 ramas remotas, 449 blobs únicos en sus árboles actuales, ninguna ruta típica de archivos de credenciales detectada en las puntas; 136 commits enumerados en main y 173 en desarrollo (enumeración, no escaneo de contenido). Tres logs recientes examinados sin coincidencias de patrones de secreto. main sin protección detectada, sin rulesets ni licencia declarada; lectura administrativa limitada. No autorizar visibilidad pública todavía.
- Supabase: RLS en fish y experiences, lectura de fish intencional y sin permisos de escritura para anon/authenticated; experiences sin acceso. Asesor: 2 advertencias de visibilidad de catálogo y 1 aviso de RLS sin política (experiences); 0 errores críticos. Cloudflare: main producción, previews automáticos, dos variables públicas Supabase, producción intacta en cd365cc. Revisar documentación histórica, licencias, protección main, configuración de Actions y alertas nativas antes de publicar.
- PUB-02: workflow independiente de Gitleaks 8.30.1 con binario SHA-256 fijado, permisos contents:read, historial no superficial, ramas/tags/PR refs, parches de merges, sin excepciones del repositorio ni baseline. Salida agregada sin credenciales, reporte bruto temporal eliminado, sin artefactos. Resultado pendiente; cualquier coincidencia requiere clasificación y cualquier fallo impide declarar aprobación. No reescribir historial, eliminar ramas, cambiar visibilidad, permisos ni producción. La cobertura no incluye objetos inaccesibles/no alcanzables, todos los binarios, logs históricos o datos externos. Consumo del runner privado sujeto a cuota; no contratar servicios.

## 18. PUB-02.1 — Clasificación de coincidencias históricas (2026-12-13)
- PUB-02 #1 (49146279115), base 564099d: 178 commits alcanzables, 19 ramas, 4 referencias PR, 0 tags; checksum y escaneo correctos. Tres coincidencias (generic-api-key: 1, jwt: 2) en tres commits. Gate de publicación bloqueado deliberadamente; CI #77 aprobado. No es evidencia de intrusión ni confirma tres credenciales privadas activas.
- Se amplía el workflow existente para clasificar en runner privado: ruta/linea/commit, pertenencia a main, número de ramas, claims JWT categóricos y comparación exacta con la clave anon pública configurada, si está disponible. Reporte sin redacción exclusivamente temporal, permisos restrictivos, sin stdout bruto, sin artefactos, eliminación al salir; nunca imprimir valores ni ejecutar código histórico. No se probarán credenciales contra servicios. Resultado pendiente. No cambiar visibilidad, revocar claves o reescribir historial.

## 19. PUB-02.2 — Excepciones verificables y gate estricto (2026-12-13)
- PUB-02 #2 (49149790615), base 9bd700e: 179 commits, 19 ramas, 4 refs PR, 0 tags; tres coincidencias. Dos JWT de vitest.setup.ts línea 12 (commits 08ba413 y c30d2d4) coinciden exactamente con anon pública configurada, issuer Supabase, rol anon, proyecto correcto. Tercera coincidencia: docs/PEZCODE_ENV_SETUP.md línea 159, commit 8529803; se inspeccionó directamente el literal, solo cabecera JWT seguida de puntos suspensivos, no token válido. CI #78 aprobado. No se identificó secreto privado confirmado en estos hallazgos.
- Se mantiene Gitleaks completo sin supresiones. Gate posterior acepta exclusivamente las tres identidades históricas exactas (regla/commit/ruta/línea) si se verifica valor, rol/proyecto/issuer o ejemplo histórico exacto; una nueva coincidencia, valor distinto, referencia ausente o duplicado bloquea. Se agregan 13 pruebas de política positivas/negativas en el runner. No imprimir valores ni persistir reporte bruto. CI y nuevo escaneo pendientes. No rotar claves, reescribir historia, cambiar permisos/visibilidad ni producción. Aún pendientes PUB-03 a PUB-08.

## 20. PUB-02 a PUB-05 — Preparación de publicación (2026-12-13)
- PUB-02 #3 (49152482866), base 11885b4: aprobado, 180 commits alcanzables, 19 ramas, 4 referencias PR, 0 tags, 3 excepciones verificadas, 0 hallazgos pendientes, 13/13 pruebas de política. CI #79 aprobado. No se detectaron secretos privados confirmados dentro del alcance del escaneo.
- PUB-03: revisión de 70 archivos documentales/datos de desarrollo y metadatos de 136 commits de main y 176 de desarrollo. Se detectaron direcciones de correo ajenas al dominio del proyecto, rutas locales e informes internos de SEO, monetización y seguridad. Sin certificar todas las versiones históricas, logs ni archivos binarios. El propietario decidió conservar el mismo repositorio e historial; la exposición pública de esos datos debe considerarse antes de cambiar visibilidad. No crear copia pública nueva ni reescribir historia por defecto.
- PUB-04: ruleset 29429977, Protect main., activo, verificado por API: rama por defecto protegida, sin bypass, bloquea eliminaciones y force push, exige PR y conversaciones resueltas, cero aprobaciones obligatorias, Quality Gate & E2E Testing de GitHub Actions y actualización estricta de rama. Rama de desarrollo no protegida. Workflows examinados con contents:read; ajustes administrativos de Actions solo parcialmente comprobados por capturas, sin acceso de administración API.
- PUB-05: inventario en puntas de 19 ramas: 18 recursos gráficos únicos, sin manifiesto general de derechos. Lockfile de desarrollo: 603 entradas de paquetes, principales MIT/Apache-2.0/ISC; también licencias transitivas LGPL/MPL y otras. Catálogo histórico: 66 referencias de imágenes sin campos de licencia fotográfica. Se incorpora NOTICE.md y enlace en README.md, reservando solo derechos que correspondan al proyecto, sin licencia general open source, respetando términos de GitHub, excepciones legales y derechos de terceros. No afirmar marca registrada. Pendiente acreditar procedencia y permisos de fotos históricas, no equivale a aprobación de redistribución. No cambiar imágenes, rutas, políticas de producción ni dependencias. El commit documental queda sujeto a CI; main no se modifica. PUB-06 a PUB-08 pendientes; visibilidad privada verificada previamente.

## 21. PUB-06 a PUB-08 — Repositorio público y corrección CI (2026-12-13)
- CI #80 (49158308012) aprobado para 0945c71. Reejecución PUB-02 #3, intento 2 (49152482866): 185 commits, 23 ramas, 8 refs PR, 0 tags, 3 excepciones verificadas, 0 pendientes, 13/13 pruebas; aprobado. El propietario autorizó conservar el historial y cambiar visibilidad; repositorio público confirmado por API, main cd365cc intacta y protegida por ruleset activo 29429977.
- Capturas del propietario: Dependency graph, Dependabot alerts/security updates/grouped updates, Malware alerts, Secret Protection, Push Protection y private vulnerability reporting activos; AI Scan, Copilot Autofix y Agentic autofix desactivados. CodeQL inicial 49192440804: análisis Actions y JS/TS completados, resultados SARIF subidos. No se pudo consultar listado de alertas CodeQL/secret scanning vía conector; ejecución exitosa no implica cero alertas. Supabase Health Check 49162857476 aprobado; validación externa de Cloudflare pendiente.
- Dependabot PR #5–#8: CI falló en build, faltan variables Supabase y falla /sitemap.xml; no demuestra incompatibilidad de dependencias. Corrección aislada desde main en fix/ci-public-pr-offline, HEAD 8bbbd308a23a7fca7f06170a25673153f7a44168, PR #9 abierto. Incluye modo de catálogo local para unit tests y PR sin credenciales, configuración real obligatoria fuera del modo aislado, checkout sin persistencia de credenciales, 4 pruebas adicionales. Push CI 49193128704 en progreso y PR CI 49193134138 en cola al verificar. No fusionado ni aplicado aún a la rama de desarrollo. Integrar solo tras resultados y autorización del propietario; luego sincronizar desarrollo y reevaluar Dependabot. No conceder permisos write a CI ni usar pull_request_target. PUB-08 pendiente; PUB-05 mantiene pendiente procedencia de imágenes y aviso en main.

### PUB-08.1 — Segundo ciclo de corrección CI (2026-12-13)
- CI de desarrollo 49193193520 aprobado para 7c1e4cb. PR #9, HEAD anterior 8bbbd308: push 49193128704 y pull_request 49193134138 aprobaron instalación, TypeScript, lint, Vitest y exportación SSG; PR aislado generó 108/108 páginas. Ambos fallaron E2E: push 180 aprobadas/24 fallidas (4 imágenes hero × 6 viewports); PR 168 aprobadas/35 fallidas/1 flaky (imágenes y portada). Auditorías posteriores omitidas por fallo E2E. CodeQL PR inicial exitoso, no equivale a ausencia de alertas.
- Se identificó que el pez del día importa fishService desde cliente; las variables CI/PEZCODE_CI_OFFLINE no se incorporaban al bundle del navegador. HEAD correctivo cf8c2d8: Next configura PEZCODE_CATALOG_OFFLINE en servidor y navegador a partir del modo CI explícito; pruebas de resolución del flag y configuración normal. Diagnóstico CDN de cuatro recursos del respaldo (HTTP/tipo MIME sin credenciales) si falla E2E; no se sustituyen imágenes ni se relajan aserciones. Causa de fallo CDN todavía no confirmada; no se pudo verificar URL desde navegador externo de consulta. Push 49209416843 en progreso y PR 49209422665 en cola al verificar. PR #9 abierto, main cd365cc protegida e intacta; no fusionar hasta aprobación y resultados. No cambiar datos, dependencias, producción o RLS.

## 22. Correcciones de comparador y grava (2026-12-25)
- Michael autorizó continuar en `feat/pezcode-peces` y traer aquí las correcciones del PR #11 (dirigido a `main`, sin fusionar). Base verificada: `3aaa371`.
- Comparador: reglas en `lib/compatibility.ts` por grupos de ID basados en las advertencias de las fichas; ya no aprueba Óscar con peces pequeños ni gambas. Grava: capa de 5 cm × 1,5 kg/L (antes unas 4 veces inferior). En ese momento ambas herramientas seguían retiradas; se restauran en la sección 23.

## 23. Recuperación de las 95 rutas retiradas (2026-12-25)
- Michael aprobó recuperarlas en `feat/pezcode-peces` con sus mismas direcciones y no publicar en `main` sin su aprobación. Esto reemplaza lo indicado en las secciones 1 y 2 sobre la retirada temporal y la navegación limitada a Inicio y Peces. Ver ADR-32.
- Activas de nuevo: `/atlas` y 66 fichas, `/aprende` y 20 guías, calculadoras, compatibilidad, buscador, diagnóstico, FAQ, glosario y trucos. Se eliminan las 7 redirecciones de `public/_redirects`. Sitemap: 104 URLs.
- Las 6 fichas `/peces/[slug]` siguen visibles, pero declaran como canónica la ficha equivalente de `/atlas` y salen del sitemap.
- Fotos: las 66 de Cloudinary responden HTTP 401. `getSpeciesImageSrc` ya no las solicita; se muestra «Fotografía pendiente» hasta marcar `available: true` en `lib/localImageManifest.ts` con los WebP locales. La prueba E2E de foto principal acepta ahora la foto cargada o ese aviso visible; una imagen rota sigue fallando.
- Corregido el buscador del Atlas: ignora tildes («oscar» y «neon» no devolvían resultados).
- Las imágenes pendientes se tratan en la sección 24. Falta la aprobación de Michael antes de fusionar con `main`.

## 24. Imágenes de especies creadas con IA (2026-12-25)
- Michael decidió hacer las imágenes con Gemini (ADR-33). Las seis que ya estaban en `public/images/peces/ilustraciones/` se usan ahora en `/atlas` y `/peces`: betta, guppy, neon-tetra, barbo-tigre, cory y ancistrus. Faltan 60.
- Los textos que anunciaban fotografías reales ahora indican imágenes ilustrativas creadas con IA. El marcador dice «Imagen pendiente».
- Se retiró de `/peces/[slug]` la galería de tres espacios vacíos.
- Originales nuevos: 16:9, 1536 × 864 px o más, con el ID de la especie como nombre de archivo.

## 25. Atlas agrupado por especie (2026-12-25) — sustituido por la sección 26
- Michael aprobó agrupar el Atlas: 35 especies y 31 variedades (`lib/speciesGroups.ts`, según el nombre científico del catálogo). `/atlas` muestra una tarjeta por especie; cada ficha tiene arriba la galería de sus variedades y, aparte, las especies cercanas (`components/AtlasVarietyNav.tsx`).
- Las 66 direcciones y el sitemap no cambian. Las variedades nuevas empiezan dentro de la ficha de su especie; solo tendrán página propia con contenido suficiente.
- Orden de las imágenes: primero las especies y después las variedades. Completas: 66 de 66.
- 2026-12-25: colocada la tanda 1 de Gemini (12 especies). Después, 16 de la tanda 2. Hay 34 de 66 imágenes, todas rotuladas como IA (ADR-33). La de `neon-verde` no se colocó: su franja no llegaba a la base de la cola.
- 2026-12-25: colocadas las 32 restantes (`neon-verde` corregida y las 31 variedades), generadas con Google Flow desde la cuenta del propietario. Hay 66 de 66 imágenes, todas rotuladas como IA. La revisión de rasgos fue visual, no de un especialista. Las pruebas exigen ahora que ninguna ficha muestre "Imagen pendiente".
- Las fichas muestran la imagen principal en 16:9 para no recortar la cola de los peces largos.

## 26. El Atlas se une a Peces (2026-12-25)
- Michael pidió eliminar el Atlas y aprobó el boceto. `/peces` muestra 35 especies; cada ficha de especie enseña sus variedades (31 en total) y cada variedad vuelve a su especie (`components/VarietyNav.tsx`, `components/FichaBackLink.tsx`).
- Las 66 fichas completas están en `/peces/[slug]` y sus datos, relatos y guías V2 en `app/peces/`. La ficha breve anterior de `/peces` se retiró. `public/_redirects` envía `/atlas` y `/atlas/x` a Peces con 301. Hay 103 direcciones indexables (antes 104, por `/atlas`).
- El catálogo (`lib/pecesCatalog.ts`) se genera desde el respaldo. Las seis especies de referencia conservan sus datos contrastados; los filtros viven en `lib/pecesFilters.ts`, sin datos, para no cargar el respaldo en el navegador. El tamaño adulto solo se muestra si la ficha lo indica.
- Verificación: 271 pruebas unitarias, las tres auditorías y 414 pruebas e2e en seis tamaños; una (`/buscador` a 320 px, carga de imágenes) pasó al segundo intento.
- Pendiente: aprobación de Michael para fusionar con `main`; después, revisión de AdSense.

## 27. Guías renovadas (2026-12-25)
- Michael pidió arreglar las guías. `/aprende` tiene temas, buscador e imágenes (`components/GuidesExplorer.tsx`); cada guía tiene índice, tiempo de lectura calculado con su texto, fichas y guías relacionadas (`lib/guides.ts`, `app/aprende/guideConfig.ts`).
- Se corrigieron datos erróneos o sin respaldo en las 20 guías: punto blanco (inmunidad, cuarentena de 30 días, desinfección con lejía), enfermedad del guppy, aclimatación tras viajes largos, ajo como antiparasitario, eclosión de cíclidos, incubación de gambas, números L y madera en loricáridos, entre otros. Los parámetros del guppy y los litros mínimos coinciden con sus fichas.
- Las fuentes genéricas, que enlazaban a portadas o citaban obras no verificables, se sustituyeron por páginas concretas (UF/IFAS, Merck, SRAC, FishBase, Seriously Fish y artículos científicos). Se retiró el rótulo «Protocolo veterinario verificado» porque ningún veterinario revisó las guías.
- La revisión la hizo Claude contrastando los puntos dudosos con esas fuentes; no es una revisión de un especialista. Prueba nueva: `lib/guides.test.ts`.

## 28. Calculadoras renovadas (2026-12-25)
- Michael pidió mejorar las calculadoras. `/calculadoras` tiene cinco: litros, grava y peso; calentador y filtro; cambio de agua; qué peces caben; y CO2 (`components/calculators/`, fórmulas en `lib/calculatorUtils.ts`). Los resultados se actualizan al escribir y los litros pasan de una a otra. `?tab=equipo|agua|peces|co2` abre cada una.
- Correcciones: los litros descuentan la grava y el espacio sin llenar; el calentador depende de la temperatura de la habitación, no de 1 W por litro; el CO2 no deja huecos entre rangos y muestra el margen de error de los tests; se quitaron un enlace a una guía inexistente, marcas de código visibles y afirmaciones de experiencia sin respaldo.
- La carga biológica se sustituyó por «Qué peces caben», que usa el litraje mínimo de las fichas (ADR-36).
- La página de preguntas frecuentes ya no anuncia calculadoras que no existen ni «cientos de especies».

## 29. Acuario 3D en las calculadoras (2026-12-25)
- Michael pidió una imagen 3D que cambie con los datos. `components/calculators/AquariumScene.tsx` dibuja un acuario en canvas con cámara en perspectiva propia (`lib/aquarium3d/`), sin dependencias nuevas. Se gira arrastrando o con botones, se puede pausar y respeta `prefers-reduced-motion`.
- Cada dato tiene campo y barra deslizante. La escena responde en las cinco calculadoras: medidas y grava, calentador y filtro, vaciado del cambio de agua, especie elegida y burbujas e indicador de CO2.
- Los dibujos de los peces (`fishStyles.ts`) son orientativos. Solo se muestran a escala las especies cuya ficha indica el tamaño adulto; la página lo aclara.

## 30. Explicaciones en cada barra de las calculadoras (2026-12-25)
- Michael pidió que cada interacción explique qué hace y por qué no puede subir o bajar más. `lib/calculatorFields.ts` define los límites y el texto de cada barra; hay tres tipos de nota: dato, aviso y límite.
- Los límites dependen unos de otros: la grava no llega a la superficie y el objetivo de nitrato no baja del que trae el agua nueva. El texto distingue un límite real de un tope de la barra que se puede superar escribiendo el número.
- La escena 3D queda a la vista mientras se mueven las barras y se suelta al escribir, para no tapar el campo con el teclado del móvil.

## 31. Compatibilidad renovada (2026-12-25)
- Michael pidió mejorar Compatibilidad. `/compatibilidad` empieza por un pez y reparte las otras 34 especies en «Se llevan bien», «Con cuidado» y «No los juntes», cada una con su motivo (`components/compatibility/`). El acuario 3D muestra la pareja y pone un cristal en medio si no pueden convivir. `?pez=betta&con=cory` abre una pareja.
- Reglas en `lib/compatibility.ts` (ADR-37). Correcciones: el Pez Cebra, el Cola de Espada y el Zorro Volador Siamés salían como territoriales con todos por una palabra suelta de su ficha; Betta con Guppy y Goldfish con peces tropicales ya se desaconsejan, como dicen sus fichas; el Barbo tigre avisa con peces tranquilos; se compara también la dureza del agua.
- Se retiraron de la página un análisis de «ritmo metabólico» que no existía y afirmaciones sin fuente.
- Tras la revisión de Michael: la página abre sin peces y el usuario elige los dos. Los rangos del agua pasaron a ser barras que se mueven (`WaterSimulator.tsx`): cada pez dice si está bien, tiene frío, etc., y la zona verde es la que sirve a los dos. En el 3D las parejas llevan su nombre y se dibujan ampliadas, sin la lata.
- Segunda revisión de Michael: la página tiene que entenderla alguien que no sabe de peces ni de páginas web. Ahora son tres pantallas, una cada vez: tu pez, su compañero («Elegiste Betta. Ahora elige el compañero») y el resultado, que responde «Sí» o «No», dice qué hace falta para esa pareja u ofrece otros compañeros. El botón «Atrás» vuelve al paso anterior. Los textos generales se cambiaron por parejas de ejemplo con fotos; las fuentes quedan en un desplegable.

## 32. Variedades nuevas y elección de variedad (2026-12-25)
- Michael pidió más variedades con su foto. Hay 17 nuevas (48 en total) en `scripts/short-varieties.json`: imagen, cómo reconocerla y un dato útil. Se ven dentro de la ficha de su especie y no tienen página propia (ADR-38). 20 de las 35 especies tienen variedades.
- Imágenes creadas con IA en el Google Flow del propietario, sin gastar créditos. Son capturas de la vista grande de Flow (unos 1200 px) recortadas a 16:9. Originales en la carpeta del proyecto, `originales-tanda-4`. La revisión de rasgos fue visual, no de un especialista.
- En Compatibilidad, un pez con variedades pregunta cuál es, con fotos y la opción «No lo sé». La variedad elegida aparece en el resultado con su nombre y su imagen; la respuesta es la de su especie y la página lo dice. Direcciones: `?pez=guppy-cobra&con=cory` y `?elige=guppy`.

## 33. Diagnóstico renovado (2026-12-25)
- Michael pidió mejorar Diagnóstico. Son tres pantallas: en qué parte del pez, qué se ve y qué hacer. Cada señal tiene un dibujo (`components/diagnosis/FishDrawing.tsx`) y las elegidas se juntan en el dibujo del pez. Se pueden combinar señales de varias partes, algo que antes no se podía.
- `lib/diagnosis.ts` ordena los problemas por parecido y urgencia y da pasos concretos, sin dosis de medicamentos. La página recuerda mirar el agua primero y avisa de que no sustituye a un veterinario. Se añadieron falta de oxígeno, mordidas, estrés e infección por bacterias.
- Fuentes: Merck Veterinary Manual, UF/IFAS y Chewy, enlazadas en la página. No la ha revisado un veterinario.

## 34. Diagnóstico como guía veterinaria (2026-12-25)
- Michael rechazó los dibujos de §33: la página debe ser profesional e informativa. Se quitó `FishDrawing.tsx`. Cada una de las 28 señales tiene una imagen realista creada con IA (`public/images/diagnostico/`, 440 y 880 px, `scripts/optimize-symptom-images.js`), siempre con aviso visible.
- Los 20 problemas de `lib/diagnosis.ts` tienen ficha completa: agente, causa, señales, contagio, qué hacer y prevención. El resultado muestra esa ficha y la página incluye la guía entera agrupada por causa, además de los valores del agua, cuándo ir al veterinario y las fuentes.
- Se mantienen los tres pasos y la dirección `?parte=&senales=&ver=si`. No la ha revisado un veterinario.

## 35. Preparación para AdSense y publicación (2026-12-25)
- Michael pidió hacer las mejoras para monetizar, reemplazar `main` con esta rama y que una pausa de Supabase no deje la web vacía.
- La web ya no usa Supabase (ADR-40). Al quitarlo también dejaron de publicarse textos de comportamiento más antiguos que los del repositorio. El aviso cada seis horas (`supabase-health.yml`) se conserva para que el proyecto no se pause.
- `/buscador` se unió a `/peces` con un 301: repetía su función y casi no tenía texto propio. Quedan 102 páginas indexables.
- Seguridad, Preguntas frecuentes, Glosario, Inicio y Sobre nosotros ya no prometen revisiones de expertos; explican el uso de IA y los límites. Los relatos de «Detrás del Cristal» llevan el aviso de ficción también en la cabecera.
- Pendiente de Michael: activar en AdSense el mensaje para Europa y pedir la revisión del sitio.

## 36. Sobre nosotros con la historia de Michael (2026-12-26)
- Michael contó su experiencia: cría peces desde los 12 años, más de una década; empezó con guppys y siguió con goldfish, corydoras, cebras y ancistrus. La página empieza por esa historia y enlaza esas cinco fichas.
- Confirmó que estudia ingeniería de sistemas. Se quitó «perdió a sus primeros peces» porque no lo ha confirmado. No añadir datos de su vida que él no haya dicho.

## 37. AdSense: «Contenido de bajo valor» (2026-12-26)
- El motivo que muestra AdSense en «Sitios» es «Contenido de bajo valor». No se sabe la fecha del rechazo.
- Se borró `app/loading.tsx`. En las 102 páginas el `<main>` del HTML solo tenía «Preparando tu ecosistema...» y el contenido quedaba oculto hasta ejecutar JavaScript. `scripts/audit-seo.js` falla si vuelve a pasar.
- Medición de las 66 fichas: cerca del 28 % de sus palabras son la sección de ficción «Detrás del Cristal» y 60 fichas repiten las mismas frases generales.

## 38. Fichas unidas y reescritas (2026-12-26)
- De 66 fichas a 35 (ADR-41). El sitemap tiene 71 URLs. Las 48 variedades están en `scripts/short-varieties.json` y se ven dentro de su especie.
- Se borraron los relatos «Detrás del Cristal», `fishUniqueContent.ts` y la plantilla que repetía párrafos. 29 especies usan `components/SpeciesFicha.tsx` con el texto de `lib/speciesGuides`; las otras 6 conservan su guía especializada (`FishDetailV2`), ya sin ficción.
- Se corrigieron con las fuentes citadas los litros, tamaños o temperaturas de 15 especies en `scripts/fish-data-backup.json`. Los filtros y Compatibilidad usan esos valores.
- Los textos los redactó una IA a partir de las fuentes enlazadas en cada ficha. No los ha revisado un veterinario ni un biólogo.
- Publicado el 2026-12-26 (PR 15).

## 39. Experiencia de Michael en las fichas (2026-12-27)
- `lib/ownerExperience.ts` guarda lo que él cuenta, con la ortografía corregida y sin hechos añadidos. Las aclaraciones van aparte, en «Nota de la ficha».
- Guppy: contada por él el 2026-12-27; confirma que sus primeros guppys murieron por usar agua del caño. Faltan goldfish, corydoras, cebra y ancistrus.
