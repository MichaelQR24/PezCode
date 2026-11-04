# PezCode Engineering OS — Orquestación Multiagente y Autocorrección

## 1. Flujo Operativo en 8 Etapas
Para garantizar que cualquier nuevo requerimiento en PezCode se desarrolle, audite y entregue con la mínima intervención humana, los agentes siguen un ciclo cerrado de 8 fases:

```mermaid
flowchart TD
    A[1. Objetivo: Prompt del Usuario] --> B[2. Plan: Análisis y Matriz de Tareas]
    B --> C[3. Desarrollo: Implementación en Rama Aislada]
    C --> D[4. Auditoría Especializada: SEO, Seguridad, Biología]
    D --> E[5. Pruebas Automatizadas: Vitest & Playwright E2E]
    E --> F{¿Falla alguna prueba?}
    F -- SÍ (Máx 3 ciclos) --> G[6. Autocorrección Controlada]
    G --> E
    F -- NO --> H[7. Quality Gate Final: npm run quality:full]
    H --> I[8. Entrega: Informe y Estado de la Rama]
```

---

## 2. Definición de Roles Especializados

### 1. Agente Orquestador (Tech Lead)
- **Función**: Descompone el objetivo del usuario, selecciona las Skills pertinentes y coordina la ejecución secuencial.
- **Criterio de Aceptación**: No declara una tarea como terminada hasta que el reporte `.qa/quality-report.json` indique `status: "PASSED"`.

### 2. Agente Desarrollador (Frontend & Full-Stack)
- **Función**: Escribe código TypeScript estricto, componentes React 19 y estilos Tailwind CSS 4.
- **Regla Inviolable**: Cero uso de `any`, `@ts-ignore` o `suppressHydrationWarning`.

### 3. Agente Auditor Especializado (Biología, SEO, Seguridad)
- **Función**: Evalúa el código frente a las directrices de `scientific-editorial-audit`, `seo-review` y `security-review`.
- **Criterio**: Detecta inconsistencias biológicas, afirmaciones no fundamentadas o fugas de secretos antes de pasar a QA.

### 4. Agente QA Automation Lead (Playwright & Vitest)
- **Función**: Ejecuta las suites de pruebas en 6 viewports móviles/desktop, verifica hidratación, carga real de imágenes y ausencia de overflow horizontal.
- **Herramientas**: `npm test`, `npm run test:e2e`, capturas en `.qa/screenshots/`.

### 5. Agente de Release (DevOps & Release Reviewer)
- **Función**: Verifica el aislamiento de la rama de Git (`feat/*`), la integridad de `git diff --check`, el estado de Cloudflare Pages y prepara el resumen final.
- **Regla Inviolable**: Prohibido hacer merge a `main` o desplegar a producción sin autorización expresa.

---

## 3. Protocolo de Autocorrección Controlada (Máximo 3 Ciclos)

Cuando se detecta un fallo durante el flujo:
1. **Captura de Evidencia**: Registrar el comando fallido, archivo, línea y mensaje de error exacto.
2. **Diagnóstico de Causa Raíz**: Analizar si es un problema de tipos, de hidratación, de dimensiones CSS o de aserción biológica.
3. **Parche Mínimo y Enfocado**: Modificar únicamente las líneas indispensables en la rama de trabajo.
4. **Verificación Focalizada**: Reejecutar la prueba unitaria o de navegador específica afectada.
5. **Reverificación Global**: Reejecutar `npm run quality` para certificar que el parche no introdujo regresiones.
6. **Límite de Parada**: Si tras 3 intentos el fallo persiste, el agente se detiene de inmediato y entrega el informe en estado **BLOQUEADO** con el diagnóstico preciso.
