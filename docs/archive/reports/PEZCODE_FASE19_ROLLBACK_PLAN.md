# 🔄 PEZCODE — FASE 19: PLAN DE CONTINGENCIA Y ROLLBACK (ROLLBACK PLAN)

**Objetivo:** Definir las directivas operativas de recuperación inmediata ante incidentes críticos tras el despliegue a producción de la Fase 19 en Cloudflare Pages (`https://pezcode.me`).  
**Fecha:** 8 de Noviembre de 2026  
**RTO (Recovery Time Objective):** < 3 minutos  
**RPO (Recovery Point Objective):** 0 pérdida de datos (sitio de arquitectura estática pre-renderizada)  

---

## 1. Criterios de Activación del Rollback (Incident Triggers)

El procedimiento de reversión de emergencia se activará de forma obligatoria e inmediata si se presenta cualquiera de las siguientes condiciones tras el despliegue a producción:

- **Incidente Severidad 0 (P0 - Crítico):**
  - Caída total del sitio (códigos HTTP 500, 502, 520 en Cloudflare).
  - Bloqueo global de carga en el navegador o pantalla en blanco (White Screen of Death) por error de JavaScript crítico en el bundle principal.
  - Vulnerabilidad de seguridad de alta criticidad descubierta en producción.
- **Incidente Severidad 1 (P1 - Alto):**
  - Fallo masivo de hidratación de React 19 que inhabilite la navegación o la interactividad en el 50%+ de las páginas.
  - Regresión crítica en el banner de cookies / CMP que viole la política de privacidad (emisión de `granted` indiscriminado en la Unión Europea).
  - Desconfiguración grave de SEO que inyecte `noindex` accidental en la rama `main` o borre el `sitemap.xml`.

---

## 2. Procedimiento 1: Reversión Inmediata en Cloudflare Pages (1 Clic - Tiempo < 60s)

Cloudflare Pages genera un artefacto inmutable e independiente para cada despliegue. Este mecanismo permite restaurar una versión anterior de forma instantánea sin necesidad de esperar a que termine un nuevo ciclo de build:

```mermaid
flowchart LR
    A["Incidente P0/P1 Detectado"] --> B["Cloudflare Pages Dashboard"]
    B --> C["PezCode > Deployments"]
    C --> D["Seleccionar Despliegue Anterior Estable"]
    D --> E["Clic: Rollback to this deployment"]
    E --> F["Propagación Edge Instantánea (<60s)"]
```

### Instrucciones Paso a Paso:
1. Iniciar sesión en el panel de control de Cloudflare: [https://dash.cloudflare.com](https://dash.cloudflare.com).
2. Dirigirse a la sección **Workers & Pages** → Seleccionar el proyecto **PezCode**.
3. Acceder a la pestaña **Deployments** (Despliegues).
4. Localizar en la lista de despliegues el último estado de producción exitoso anterior a la Fase 19 (correspondiente al commit base previo).
5. En el menú de tres puntos (`...`) del despliegue objetivo, seleccionar la opción **Rollback to this deployment** (Revertir a este despliegue).
6. Confirmar la acción en el cuadro de diálogo emergente.
7. Cloudflare actualizará el enrutamiento del borde en todos sus centros de datos en menos de 30 a 60 segundos a nivel global.

---

## 3. Procedimiento 2: Reversión del Historial en Git

Una vez mitigada la emergencia en Cloudflare Pages, se debe sincronizar la rama `main` de Git para evitar que despliegues futuros reintroduzcan el código defectuoso:

1. **Creación de la Reversión en Git:**
   ```bash
   git checkout main
   git pull origin main
   # Revertir el commit de fusión de la Fase 19
   git revert -m 1 <MERGE_COMMIT_SHA> -m "revert: rollback de emergencia Fase 19"
   ```
2. **Validación Local Rápida:**
   ```bash
   npm run quality:quick
   ```
3. **Publicación del Revert:**
   ```bash
   git push origin main
   ```
4. **Desactivación del Pinning en Cloudflare:**
   - Una vez que Cloudflare Pages procese el commit de reversión en `main`, el estado de la rama coincidirá con la versión estable restaurada.

---

## 4. Procedimiento 3: Purga de Caché Global en Cloudflare Edge

Si se detectan activos estáticos residuales en navegadores o proxies intermedios:

1. En el panel de Cloudflare, acceder a **Caching** → **Configuration**.
2. Hacer clic en el botón **Purge Everything** (Purgar todo).
3. Confirmar la purga para limpiar los activos de CSS, JS y HTML cacheados en los nodos CDN.

---

## 5. Estabilidad de DNS y Configuración de Red

La arquitectura de PezCode utiliza exportación estática servida por Cloudflare Pages:
- Los registros DNS (`CNAME` hacia `pezcode.pages.dev`) **no deben modificarse** bajo ninguna circunstancia durante un incidente de código.
- Los certificados SSL/TLS administrados por Cloudflare se mantienen activos de forma continua, garantizando cero interrupciones de seguridad HTTPS.

---

## 6. Protocolo de Notificación y Plantilla de Post-Mortem

Tras la contención del incidente y la restauración del servicio, el equipo de ingeniería debe documentar el suceso utilizando la siguiente estructura:

### Plantilla de Post-Mortem de Incidente
- **Fecha y Hora del Incidente (UTC):**
- **Duración Total de la Interrupción:**
- **Severidad:** P0 / P1
- **Componente Afectado:** (e.g., Catálogo Atlas, Banner CMP, Páginas Aprende)
- **Causa Raíz (Root Cause Analysis):** Descripción técnica del defecto que no fue capturado por los entornos de pre-producción.
- **Acción de Mitigación Inmediata:** Despliegue de rollback ejecutado (ID de despliegue Cloudflare).
- **Medidas Preventivas a Implementar:** Nuevas pruebas unitarias, de integración o validaciones en el Quality Gate para evitar la recurrencia del error.
