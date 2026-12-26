# PezCode — Registro de Decisiones Técnicas (`DECISIONS.md`)

Registro compacto de decisiones arquitectónicas y operativas vigentes. Consultar antes de proponer cambios estructurales para evitar revertir garantías ya consolidadas.

---

## ADR-01 — Exportación 100 % estática (`output: 'export'`)
- **Fecha:** Registrada desde arquitectura base (verificada 2026-10-31).
- **Decisión:** Compilar Next.js App Router como sitio estático puro (`output: 'export'`, `images: { unoptimized: true }`, build `--webpack`) alojado en Cloudflare Pages.
- **Motivo:** Costo cero, latencia mínima en edge, alta resiliencia para SEO/Core Web Vitals y cero mantenimiento de servidor backend.
- **Restricciones:** No crear API Routes (`app/api/`), Server Actions ni middleware de servidor; todas las rutas dinámicas deben pre-renderizarse con `generateStaticParams`.

## ADR-02 — Supabase estrictamente en modo solo lectura (`SELECT`)
- **Fecha:** Consolidada en auditorías de seguridad y retiro de comentarios (2026-10-31).
- **Decisión:** El frontend y el build consumen únicamente `SELECT` sobre `public.fish` usando `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
- **Motivo:** Eliminar superficie de ataque de escritura pública y proteger la base de datos sin backend intermedio.
- **Restricciones:** Prohibido exponer `SUPABASE_SERVICE_ROLE_KEY`, agregar mutaciones desde frontend o modificar políticas RLS remotas sin autorización explícita.

## ADR-03 — Fallback determinista del catálogo de 66 especies
- **Fecha:** Consolidada en Fase 12 (`lib/fishService.ts`).
- **Decisión:** Reconciliar campo por campo los registros de Supabase contra `scripts/fish-data-backup.json` (66 especies curadas), usando el respaldo si Supabase falla, se pausa o entrega campos vacíos.
- **Motivo:** Garantizar disponibilidad 100 % en build y runtime, evitar publicación de especies no curadas y jamás inventar parámetros biológicos por defecto.
- **Restricciones:** Mantener las 66 especies canónicas y su reconciliación estricta en `lib/fishService.ts`.

## ADR-04 — Retiro intencional de comentarios y experiencias anónimas
- **Fecha:** 2026-10-31 (`docs/archive/legacy-docs/PEZCODE_RETIRO_COMENTARIOS.md`).
- **Decisión:** Retirar completamente `ExperienceForm` y `experienceService` del frontend; página `/contacto` solo informativa sin formulario.
- **Motivo:** Evitar spam, riesgos de seguridad/moderación y costes de antispam o backend en una plataforma estática.
- **Restricciones:** No reintroducir formularios de escritura anónima a Supabase desde el cliente.

## ADR-05 — Arquitectura Editorial V2 progresiva con fallback Legacy
- **Fecha:** Fases editoriales piloto y ola 2 (verificada con 6 especies en `app/atlas/[fishId]/v2/data/index.ts`).
- **Decisión:** Migrar especies prioritarias (`betta`, `barbo-tigre`, `ancistrus`, `neon-tetra`, `guppy`, `cory`) a componentes interactivos V2 manteniendo las 60 especies restantes en plantilla Legacy enriquecidas con los 66 relatos «Detrás del Cristal».
- **Motivo:** Elevar profundidad editorial y E-E-A-T para SEO/AdSense sin romper URLs ni reescribir de golpe todo el catálogo.
- **Restricciones:** Preservar las 66 URLs `/atlas/[fishId]`, hidratación determinista en React 19 y cero overflow horizontal en 6 viewports.

## ADR-06 — Optimización centralizada de imágenes Cloudinary por presets
- **Fecha:** 2026-11-08 (PR #3, `perf/cloudinary-optimization`).
- **Decisión:** Centralizar todas las URLs de Cloudinary en `lib/imageUtils.ts` con 5 presets tipados (`thumbnail`, `card`, `hero`, `heroMobile`, `mini`) aplicando `f_auto,q_auto,c_limit` y eliminando fondos desenfocados por red (`e_blur`).
- **Motivo:** Corregir la fuga de ancho de banda (~32.6 GB / 32.29 créditos) que superó la cuota gratuita de 25 créditos/mes.
- **Restricciones:** Prohibido renderizar `fish.image` crudo en `<Image />`; toda imagen nueva de Cloudinary debe pasar por `getOptimizedCloudinaryUrl`.

## ADR-07 — Google AdSense Auto Ads con `<script async>` nativo sin `<ins>`
- **Fecha:** Consolidada en Fases 13–18 (`app/layout.tsx`).
- **Decisión:** Cargar AdSense únicamente mediante `<meta name="google-adsense-account">` y `<script async>` directo en `<head>` de `app/layout.tsx`, delegando ubicaciones a Auto Ads.
- **Motivo:** Evitar fallos fatales de hidratación en React 19 provocados por mutaciones asíncronas de AdSense sobre etiquetas `<ins className="adsbygoogle">` en JSX, y asegurar detección estática por bots.
- **Restricciones:** Prohibido incrustar `<ins className="adsbygoogle">` o reimportar `components/AdContainer.tsx` tal como está.

## ADR-08 — Google Consent Mode v2 y coexistencia soberana con CMP/TCF
- **Fecha:** Consolidada en Fase 13 (`lib/consentValidator.ts`, `components/CookieBanner.tsx`).
- **Decisión:** Inicializar Consent Mode v2 en estado denegado por defecto mediante script inline en `<head>` antes de AdSense/GA4, y ceder soberanía publicitaria a la CMP certificada (TCF `__tcfapi`) en tráfico EEE.
- **Motivo:** Cumplimiento RGPD/EEE sin señales contradictorias ni doble banner.
- **Restricciones:** Mantener el orden de carga en `<head>` y no sobrescribir decisiones de la CMP en jurisdicción EEE.

## ADR-09 — Protección estricta de `main` y entornos preview `noindex`
- **Fecha:** Consolidada en Engineering OS y `scripts/prepare-headers.js`.
- **Decisión:** Prohibir ediciones, merges y pushes directos a `main`; inyectar `X-Robots-Tag: noindex, nofollow` en `out/_headers` cuando la rama no sea `main` o el entorno sea preview.
- **Motivo:** Proteger producción y evitar indexación duplicada de despliegues `*.pages.dev`.
- **Restricciones:** Toda tarea se desarrolla en rama dedicada; `main` solo se actualiza mediante integración autorizada.

## ADR-10 — Ecosistema de agentes sobrio: Antigravity principal + Codex bajo demanda + ChatGPT estrategia
- **Fecha:** 2026-12-05 (Fase 22).
- **Decisión:** Optimizar el Engineering OS existente con `AGENTS.md` compartido, memoria compacta (`docs/STATE.md`, `docs/DECISIONS.md`), hooks proporcionales con contador persistente (máx. 3 ciclos) y delegación puntual a `codex-cli` (solo lectura por defecto, máx. 2 invocaciones/tarea).
- **Motivo:** Reducir consumo de contexto/tokens, eliminar falsos positivos de hooks en sesiones de lectura/documentación y evitar infraestructura paralela redundante.
- **Restricciones:** No crear `.ai/`, AI Development Center ni reglas duplicadas por herramienta; mantener `AGENTS.md` como contrato único.

## ADR-11 — Política de gastos adicionales cero (S/ 0)
- **Fecha:** 2026-12-05 (Fase 22).
- **Decisión:** Operar exclusivamente con suscripciones ya disponibles (ChatGPT Plus vía Codex `auth_mode: chatgpt`, Google AI Pro/Antigravity) y capas gratuitas (Cloudflare Pages, Supabase Free, Cloudinary Free, GitHub Actions).
- **Motivo:** Mantener viabilidad económica mientras crece el tráfico orgánico y se consolida la monetización AdSense.
- **Restricciones:** Prohibido usar API keys facturables como respaldo automático, contratar APIs, añadir servicios pagos o instalar Ollama/servidores MCP adicionales.

## ADR-12 — Colaboración autónoma en 3 modalidades (A/B/C) con Codex CLI y Git worktrees
- **Fecha:** 2026-12-05 (Fase 22.1).
- **Decisión:** Operar con 3 modalidades seleccionadas automáticamente por Antigravity sin confirmaciones rutinarias: **A** (individual Antigravity), **B** (delegación especializada a `codex.cmd -a never exec -s read-only --ephemeral`) y **C** (desarrollo paralelo coordinado usando Git worktrees temporales aislados con `-s workspace-write`).
- **Motivo:** Aprovechar ambas suscripciones sin colisiones de escritura, sin modificar `ExecutionPolicy` global de PowerShell y manteniendo a Antigravity como único integrador, validador y consolidador de `docs/STATE.md`/`docs/DECISIONS.md`.
- **Restricciones:** Máximo 2 invocaciones reales a Codex por tarea ordinaria, prohibido `danger-full-access` o bypass de sandbox, prohibida la recursión Codex → Antigravity y obligatorio validar localmente cualquier cambio integrado desde worktrees.

## ADR-13 — Entrega estática local de imágenes WebP en Cloudflare Pages (independencia de Cloudinary)
- **Fecha:** 2026-12-05 (Fase 24).
- **Decisión:** Migrar la entrega de fotografías de especies hacia archivos estáticos WebP alojados en `public/images/species/` y servidos por Cloudflare Pages Free (ancho de banda ilimitado, máx. 20,000 archivos y 25 MiB/archivo), con 3 variantes por especie (`hero` 800 px, `card` 440 px, `mini` 160 px → 198 archivos totales), manifiesto centralizado `lib/localImageManifest.ts`, resolución transparente en `lib/imageUtils.ts` y pipeline reutilizable `scripts/optimize-species-images.js` basado en el `sharp` ya instalado.
- **Motivo:** La cuenta externa `duzblxx5e` de Cloudinary devolvió `HTTP 401 Unauthorized` (`X-Cld-Error: cloud_name duzblxx5e is disabled`), bloqueando imágenes en producción y 24 pruebas E2E de CI. Alojar WebP estáticos en Cloudflare Pages elimina el punto único de fallo y las cuotas de créditos con gasto S/ 0.
- **Restricciones:** No sustituir fotografías científicas faltantes por imágenes generadas con IA ni placeholders ocultos; marcar `available: true` en `lib/localImageManifest.ts` únicamente cuando existan las 3 variantes WebP decodificables; preservar compatibilidad de lectura con las URLs históricas de Supabase sin mutar la base remota.

## ADR-14 — Restauración definitiva del diseño original de PezCode y preservación histórica de Aqua Lab / Aqua Studio
- **Fecha:** 2026-12-06.
- **Decisión:** Por decisión definitiva del propietario (Michael), abandonar los rediseños visuales **Aqua Lab** (Fases 25–28A) y **Aqua Studio** (Fase 28A.1) y continuar el desarrollo sobre el **diseño original de PezCode**, restaurado en la rama local `restore/pezcode-original` (worktree aislado `C:\Users\USER\Desktop\PezCode-original`) a partir del commit verificado `b26fed3`. Conservar intacta la rama `feat/pezcode-v2-aqua-lab` (commit `80ebba0`, con Fase 28A limpia en `1d89054`) como respaldo histórico que incluye las 12 fotografías reales verificadas, sus 36 variantes WebP, el manifiesto de licencias y utilidades reutilizables. Incorporar de forma selectiva únicamente `.github/workflows/supabase-health.yml` sin alterar la UI ni las funcionalidades originales.
- **Motivo:** El diseño visual original de PezCode representa fielmente la identidad y experiencia de usuario que desea mantener el propietario, mientras que el commit `b26fed3` ya conserva intactas todas las mejoras técnicas compatibles (SEO Fase 21, ecosistema autónomo Antigravity + Codex + Skills + Hooks de Fases 22–22.1, `next@16.4.6` Fase 23 y pipeline local de imágenes + `ws@8.23.1` de Fase 24).
- **Restricciones:** No reintroducir diseños Aqua Lab ni Aqua Studio ni rediseñar la interfaz sin autorización explícita; no re-adoptar Cloudinary como dependencia permanente pese al `HTTP 401` actual de `duzblxx5e`; no ejecutar `git reset --hard`, `git clean`, `force push`, eliminación de ramas ni `merge`/`push` hacia `main` sin autorización expresa.

## ADR-15 — Etapa 01 (Inicio): calculadora en portada original, retirada reversible de rutas y renombrado futuro a Peces
- **Fecha:** 2026-12-06.
- **Decisión:**
  1. Desarrollar progresivamente cada sección sobre el diseño original de PezCode empezando exclusivamente por **Inicio** en la rama local `feat/pezcode-inicio` (creada desde `restore/pezcode-original` @ `28d6a0f`).
  2. Integrar una calculadora interactiva de litraje (`lib/volumeCalculator.ts` + `components/HeroVolumeCalculator.tsx`, con `cm`/`in`, volumen bruto, galones US, nivel de llenado ajustable, volumen estimado de agua y diagrama SVG interactivo) dentro del recuadro principal del hero azul original, enlazada desde la barra promocional superior mediante `/#calculadora-litraje`.
  3. Dejar exclusivamente `Inicio` en la navegación principal (escritorio y móvil) y retirar temporalmente de la exportación pública (`out/`) y `sitemap.xml` las 9 secciones funcionales restantes (95 URLs) renombrando únicamente sus entrypoints `page.tsx` → `_staged.page.tsx` para preservar intactos el 100 % de código, datos, fichas, historias y pruebas.
  4. Registrar el renombrado definitivo del antiguo **Atlas** a **Peces** (ruta objetivo `/peces` con futura estrategia SEO `301` desde `/atlas` y reutilización de las 66 fichas + 12 fotografías reales verificadas y licencias preservadas en `feat/pezcode-v2-aqua-lab`), sin implementarlo hasta aprobación visual de Inicio.
  5. Desactivar la carga del script de AdSense en previews mediante `lib/adsenseConfig.ts` y eliminar todo enlace/preconnect hacia `res.cloudinary.com` en el sitio publicado.
- **Motivo:** Permitir validar y perfeccionar cada sección paso a paso sobre la identidad visual original sin imágenes rotas, sin enlaces a páginas inactivas, sin dependencia de Cloudinary ni Supabase en Inicio y sin degradar el SEO de producción (sin redirecciones masivas a `/` ni bajas en GSC).
- **Restricciones:** No implementar **Peces** ni otras secciones sin aprobación visual previa de Michael; no modificar `main` ni producción; mantener las rutas retiradas preservadas de forma reversible (ver `docs/ETAPA01_INVENTARIO_RUTAS.md`).

## ADR-16 — Desarrollo desde chats web y GitHub como memoria compartida
- **Fecha:** 2026-12-12.
- **Decisión:** Priorizar ChatGPT Web y Gemini Web para desarrollo y revisión de PezCode sobre `feat/pezcode-peces`; utilizar GitHub para código y memoria, CI para validación y Cloudflare Preview para revisión si está disponible. Antigravity y Codex quedan como respaldo bajo demanda. AI Bridge y APIs adicionales no son necesarios para esta prueba.
- **Motivo:** Reducir el uso de cuotas de agentes especializados y permitir continuidad entre conversaciones sin depender de la PC local.
- **Restricciones:** Escrituras remotas solo dentro de una misión autorizada; nunca modificar `main` ni producción sin permiso explícito. No declarar pruebas aprobadas sin evidencia ni asumir permisos de Gemini. Presupuesto adicional S/ 0 como objetivo, sujeto a cuotas de servicios. Mantener el monitoreo Supabase de solo lectura separado de cambios funcionales; activar su cron en la rama predeterminada requiere autorización independiente.

## ADR-17 — Home 2.0 Ocean Editorial y diseño antes de código
- **Fecha:** 2026-12-13.
- **Decisión:** Michael seleccionó la referencia visual Ocean Editorial: navbar azul marino, hero en dos columnas con calculadora, transición de olas a fondo claro, pilares compactos y futuro bloque Pez del día/categorías. Adoptar diseño aprobado por etapas; móvil primero, preservar logo y funcionalidad, no publicar fotografías sin aprobación. Búsqueda real limitada a catálogo activo. ChatGPT Web principal; Gemini opcional, agentes locales bajo demanda.
- **Restricciones:** sin recuperar Cloudinary ni publicar imágenes generadas como fotografías científicas; fondo CSS provisional hasta disponer de fotos reales; no restaurar rutas inactivas; sin dependencias nuevas ni gastos; no tocar main ni configuración de servicios. Mantener pruebas de seis viewports, seguridad y SEO; aprobación visual previa a nuevas etapas/publicación.

## ADR-18 — Descubrimiento Home 2.0 sin imágenes ni categorías ficticias
- **Fecha:** 2026-12-13.
- **Decisión:** Franja de cuatro pilares y centro de descubrimiento compacto, responsivo. Mostrar referencias reales del Pez del día solo en Preview mientras no se aprueben para producción; conservar rotación America/Lima y enlace a fichas activas. Usar marcador visual claramente etiquetado. Categorías con filtros existentes: dificultad fácil, grupo comunitario, volumen 60 L y cuidados específicos. Plantados queda como pilar informativo hasta disponer de un campo validado.
- **Restricciones:** Sin inventar compatibilidad ni aprobación científica/fotográfica; no reactivar Cloudinary ni rutas retiradas. Sin cambios de permisos o de datos remotos. Validar mediante CI y Preview.

## ADR-19 — Guías de Inicio y footer editorial
- **Fecha:** 2026-12-13.
- **Decisión:** Presentar los fundamentos educativos existentes con cuatro tarjetas de lectura expandible mediante HTML nativo y diagrama de nitrógeno legible en móvil. No reactivar aún páginas de guías. Footer compartido con identidad aprobada, mantener rutas legales, preferencias de cookies, contacto, Facebook y autoría.
- **Restricciones:** sin dependencias, imágenes ficticias, cambios de datos remotos, permisos, DNS o producción; nuevas guías completas requieren fase editorial posterior.

## ADR-20 — Pulido accesible y rendimiento sin nuevas dependencias
- **Fecha:** 2026-12-13.
- **Decisión:** Reducir decoración animada del Home, respetar preferencias de movimiento, mejorar controles táctiles y navegación por teclado, mantener el encabezado noindex existente y comprobar el archivo generado en CI. Medir antes de afirmar mejoras cuantitativas.
- **Restricciones:** conservar identidad Ocean Editorial, resultados de calculadora y controles de calidad; no modificar producción, datos remotos ni contratar servicios. La revisión en dispositivo físico y medición del sitio desplegado quedan pendientes.

## ADR-21 — Arte decorativo de portada local
- **Fecha:** 2026-12-13.
- **Decisión:** Adoptar el recurso de portada aprobado por Michael, generado con Gemini, exclusivamente como decoración de Home, sin rótulos visibles. Conservar bytes del archivo de escritorio; usar recorte WebP móvil preparado y aprobado en vista previa. Servir desde Cloudflare Pages como estáticos de GitHub, sin Storage externo. El build activa el fondo solo con ambos recursos y conserva fallback en su ausencia.
- **Restricciones:** No tratar este recurso como fotografía científica ni alterar aprobaciones editoriales de especies. No publicar main ni modificar servicios.

## ADR-22 — Recursos decorativos de guías en Home
- **Fecha:** 2026-12-13.
- **Decisión:** Integrar los cuatro recursos proporcionados por Michael como ilustraciones decorativas locales 16:9, WebP de 960×540, con carga diferida y fallback de iconos. Conservar texto educativo y acordeones, sin nuevas rutas. No mostrar etiquetas de origen en las tarjetas ni presentar los recursos como prueba científica. Originales sin cambios.
- **Restricciones:** validar los cuatro archivos y su carga tras el commit manual. No modificar producción ni contratar almacenamiento.

## ADR-23 — Ilustraciones de especies separadas de fotografías científicas
- **Fecha:** 2026-12-13.
- **Decisión:** Guardar los seis recursos proporcionados por Michael en public/images/peces/ilustraciones/, con un manifiesto explícito reutilizable. Mostrarlos como ilustraciones de referencia en Pez del día exclusivamente en Preview. La ficha Corydoras mantiene slug cory y alcance de subfamilia; el recurso no acredita una identificación taxonómica. No cambiar aprobaciones editoriales, créditos ni estados de fotografías. Una sola copia por especie y respaldo ante ausencias.
- **Restricciones:** No habilitar en producción ni restaurar rutas históricas; catálogo/fichas se integrarán posteriormente en su propia revisión visual. Sin cambios de base de datos, servicios ni gastos.

## ADR-24 — Pulido responsive conservador de Home
- **Fecha:** 2026-12-13.
- **Decisión:** Conservar composición Ocean Editorial aprobada; ajustar gradiente a la altura de la imagen, espacios móviles proporcionales, legibilidad, tarjetas y controles táctiles. Mantener el bloque de Pez del día ilustrativo únicamente en Preview, sin alterar el estado científico. Medir geometría mediante E2E; no confundir cambios CSS o CI con medición de experiencia real.
- **Restricciones:** no reemplazar imágenes, cambiar fórmulas, rutas, servicios, dependencias o producción. Auditoría real pendiente por DNS.

## ADR-25 — Auditoría independiente de Home en Preview
- **Fecha:** 2026-12-13.
- **Decisión:** Medir la versión inmutable validada 9435b43 con Lighthouse CLI 13.8.0 temporal en GitHub Actions y comprobar cabeceras realmente servidas. Una medición inicial por perfil móvil/escritorio, JSON y resumen recuperables. No añadir dependencias persistentes ni modificar el Quality Gate principal.
- **Restricciones:** no cambiar noindex, datos científicos, producción, secretos ni facturación. No presentar puntuaciones hasta disponer de los resultados; INP de campo y revisión visual física permanecen independientes.

## ADR-26 — Escaneo histórico previo al cambio de visibilidad
- **Fecha:** 2026-12-13.
- **Decisión:** ejecutar Gitleaks CLI 8.30.1 temporal, con checksum SHA-256 fijado, sobre todas las referencias alcanzables del repositorio y PR heads que el servidor entregue. No confiar en el auditor de código vigente para certificar el historial. No aplicar supresiones locales; separar coincidencias de credenciales confirmadas.
- **Restricciones:** no emitir secretos ni guardar artefactos brutos, no realizar modificaciones destructivas, no cambiar visibilidad ni permisos. Requerir aprobación explícita del propietario tras clasificación, revisión de documentación/licencias, protección de rama y controles administrativos.

## ADR-27 — Clasificación local de hallazgos Gitleaks
- **Fecha:** 2026-12-13.
- **Decisión:** conservar el gate estricto; identificar metadatos mínimos de coincidencias y comparar JWT con clave anon pública del proyecto dentro del runner efímero. Claims no verificados no prueban validez. No emitir coincidencias brutas ni artefactos. Cualquier secreto privado o coincidencia no resuelta mantiene el bloqueo.
- **Restricción:** ninguna revocación, modificación remota de permisos o reescritura de historial sin decisión explícita posterior del propietario.

## ADR-28 — Excepciones históricas acotadas tras clasificación
- **Fecha:** 2026-12-13.
- **Decisión:** Mantener escaneo sin exclusiones y aprobar después de evaluar cada hallazgo. Solo se admiten las dos identidades históricas de anon pública exactamente coincidente y una de cabecera JWT truncada comprobada en su línea histórica. Se bloquean hallazgos distintos, duplicados, discrepancias o imposibilidad de verificar; 13 pruebas de política. No usar allowlist global por tipo, archivo o clave.
- **Restricción:** aprobar este gate no autoriza publicación. Mantener confidencialidad de reportes brutos y conservar los controles restantes.

## ADR-29 — Conservar repositorio e historial; proteger rama principal
- **Fecha:** 2026-12-13.
- **Decisión:** El propietario elige mantener el repositorio existente, sin migración a una copia ni reescritura de historia por defecto. Ruleset activo 29429977 protege la rama por defecto con PR, resolución de conversaciones, Quality Gate obligatorio y actualización estricta; cero revisiones obligatorias para preservar trabajo individual.
- **Restricciones:** No interpretar Gitleaks aprobado como certificación de ausencia absoluta de secretos o consentimiento automático para publicar datos personales/históricos. No merge a main, cambios de visibilidad o seguridad adicionales sin aprobación correspondiente.

## ADR-30 — Aviso de derechos reservados y respeto a licencias de terceros
- **Fecha:** 2026-12-13.
- **Decisión:** Añadir NOTICE.md y referencia en README; no conceder licencia general open source. Reservar exclusivamente los derechos que correspondan al titular, preservar términos GitHub y excepciones legales, licencias y avisos de terceros. No afirmar registro marcario ni titularidad exclusiva de recursos ajenos.
- **Restricciones:** Inventario de activos y lockfile no sustituye acreditación de procedencia ni revisión de obligaciones de distribución. Fotografías históricas pendientes; no cambiar aprobaciones editoriales, contenido visual o producción. No realizar gastos.

## ADR-31 — CI público aislado de Supabase
- **Fecha:** 2026-12-13.
- **Decisión:** Proponer PR #9 aislado desde main para que unit tests y builds de pull_request usen el respaldo canónico de 66 especies sin conexión a Supabase; modo de build explícito CI=true y PEZCODE_CI_OFFLINE=1. Builds normales y push confiables conservan configuración real obligatoria; Health Check programado independiente. No utilizar pull_request_target ni distribuir secretos de Actions a Dependabot o forks. Mantener Quality Gate completo, permisos contents:read y no persistir credenciales de checkout.
- **Restricciones:** Pendiente CI push/PR y autorización de merge. No modificar RLS, dependencias, producción ni reglas de rama; sincronizar desarrollo una vez autorizada la integración. Pruebas offline no sustituyen la verificación real de salud de Supabase.

### Aclaración ADR-31 — Consistencia del modo offline en el navegador
- El flag de ejecución CI debe resolverse en next.config.ts e incorporarse al bundle como configuración no sensible; no depender de variables de entorno del runner en el cliente. Mantener errores de configuración normal y pruebas E2E reales. Los fallos de recursos externos se investigan con diagnósticos de solo lectura, sin ocultar resultados, simular fotografías ni reducir Quality Gate.

## ADR-32 — Recuperar las rutas históricas y mantener `/atlas` como canónica
- **Fecha:** 2026-12-25.
- **Decisión:** Michael aprueba recuperar las 95 rutas retiradas con sus direcciones originales. Sustituye la retirada temporal de la Etapa 01. Mientras coexistan `/peces/[slug]` y `/atlas/[fishId]`, la canónica es `/atlas`, que es la dirección ya publicada.
- **Fotografías:** no solicitar las fotos perdidas de Cloudinary; mostrar «Fotografía pendiente» y usar solo archivos locales con licencia verificada.
- **Restricciones:** no fusionar con `main` sin aprobación explícita de Michael. Una futura migración a `/peces` requiere redirecciones 301 una a una.

## ADR-33 — Imágenes de especies creadas con IA y rotuladas
- **Fecha:** 2026-12-25.
- **Decisión:** Michael hará las imágenes de las especies con Google Gemini. Sustituye la prohibición anterior de usar imágenes de IA en las fichas y la espera de fotografías con licencia (ADR-32).
- **Condiciones:** importar con `node scripts/optimize-species-images.js --input <carpeta> --ai`, que marca `aiGenerated` y guarda el metadato IPTC `trainedAlgorithmicMedia`. El sitio indica que la imagen está creada con IA y no la llama fotografía. Revisar los rasgos de cada especie antes de importarla.

## ADR-34 — Unir el Atlas con Peces
- **Fecha:** 2026-12-25.
- **Decisión:** Michael elimina la sección Atlas. `/peces/[slug]` es la única ficha y la canónica de las 66 entradas; `/atlas/*` redirige con 301. Sustituye la canónica de ADR-32. Se dice «variedad», no «raza».
- **Restricciones:** conservar las redirecciones mientras `/atlas` figure en buscadores o enlaces externos. No fusionar con `main` sin aprobación explícita de Michael.

## ADR-35 — Fuentes y rótulos de las guías
- **Fecha:** 2026-12-25.
- **Decisión:** cada guía cita páginas o artículos concretos en `app/aprende/guideConfig.ts`, nunca portadas genéricas. El tiempo de lectura se calcula con el texto real.
- **Restricciones:** no mostrar rótulos como «verificado» o «revisado por un veterinario» sin una revisión real. Los parámetros de una guía deben coincidir con los de la ficha de la especie.

## ADR-36 — Sustituir la carga biológica por el litraje de las fichas
- **Fecha:** 2026-12-25.
- **Decisión:** se retira el porcentaje de «carga biológica». Sus litros por pez no tenían fuente y contradecían los ejemplos de la propia página (10 neones y 4 Corydoras en 60 L daban 150 %, el texto decía 60 %). La pestaña «Qué peces caben» compara los litros con el mínimo de cada ficha. `?tab=poblacion` abre esa pestaña.
- **Restricciones:** cada constante de una calculadora necesita una fuente o figurar como aproximada en la página.

## ADR-37 — Compatibilidad por especie y según las fichas
- **Fecha:** 2026-12-25.
- **Decisión:** el comparador trabaja con las 35 especies de `PECES_CATALOG`, no con las 66 fichas; las variedades siguen a su especie y la página avisa de que alguna puede pedir algo distinto. Cada regla de convivencia se declara por especie a partir de lo que dice su ficha y siempre muestra el motivo.
- **Restricciones:** no deducir agresividad buscando palabras en los textos. Si cambia una ficha, revisar `SPECIES_GROUPS`.

## ADR-38 — Variedades breves dentro de la ficha de su especie
- **Fecha:** 2026-12-25.
- **Decisión:** las variedades que solo cambian de color o forma se guardan en `scripts/short-varieties.json` y se muestran en la página de su especie. No se crea una página por cada una, para no publicar fichas casi iguales. En Compatibilidad heredan los datos y las reglas de su especie (ADR-37).
- **Restricciones:** cada variedad necesita imagen rotulada como IA y un rasgo comprobado. Una variedad con cuidados distintos debe tener ficha completa.

## ADR-39 — Imágenes de síntomas creadas con IA
- **Fecha:** 2026-12-25.
- **Decisión:** Diagnóstico usa imágenes realistas creadas con IA en lugar de dibujos. Ilustran una señal, no un caso real.
- **Restricciones:** el aviso de IA debe verse junto a las imágenes y nunca se llaman fotografías. No se dan dosis de medicamentos. Cada dato de una ficha debe salir de una fuente enlazada en la página o de una guía del sitio.

## ADR-40 — La web no depende de Supabase
- **Fecha:** 2026-12-25.
- **Decisión:** las fichas se publican desde `scripts/fish-data-backup.json`. Ni la construcción ni el navegador consultan Supabase, que se pausa por inactividad y guardaba textos más antiguos. `/buscador` redirige a `/peces`.
- **Restricciones:** para cambiar una ficha se edita el JSON del repositorio; un cambio hecho en Supabase no se publica. Los scripts de administración (`seed-*`, `export-fish`) siguen usando sus propias credenciales.

## ADR-41 — Una ficha por especie, sin ficción y con texto propio
- **Fecha:** 2026-12-26. Aprobada por Michael antes de construirla.
- **Decisión:** las 31 variedades que tenían página pasan a la ficha de su especie, con su imagen, cómo reconocerlas y un dato útil. Quedan 35 fichas. Las direcciones antiguas (`/peces/{variedad}` y `/atlas/{variedad}`) redirigen con 301 a `/peces/{especie}#{variedad}`. Sustituye a ADR-38 y a la parte de ADR-34 sobre las páginas de variedades.
- **Motivo:** AdSense rechazó el sitio por «Contenido de bajo valor». Las páginas de variedades repetían la de su especie y cerca del 28 % del texto era ficción.
- **Condiciones:** no añadir relatos inventados ni frases generales repetidas (hay una prueba que lo impide). Cada ficha cita sus fuentes. Una especie nueva necesita su texto en `lib/speciesGuides`; sin él, la compilación falla.
