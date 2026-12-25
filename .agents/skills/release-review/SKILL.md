---
name: release-review
description: >-
  Audits git history, diff integrity, test evidence, branch isolation, and deployment targeting
  before preparing pull requests or releases.
  Use when closing a feature branch and preparing work for human review or preview release.
---

# Release Review Skill — PezCode

## Propósito y Cuándo Usar
Esta habilidad se activa antes de dar por terminada una rama de trabajo (`feat/*`, `fix/*`, `chore/*`, `seo/*`, `perf/*`) y presentar el informe final para revisión humana. Garantiza que el código esté verificado, que la memoria (`docs/STATE.md`) esté actualizada y que el árbol de Git esté en perfecto estado.

## Puntos de Control Obligatorios

### 1. Integridad del Historial de Git y Memoria
- Comprobar que la rama activa es la rama de trabajo correcta (no `main`).
- Verificar que los commits sean atómicos, tengan mensajes semánticos convencionales (`feat:`, `fix:`, `chore:`, `ci:`, `docs:`, `perf:`) y no contengan archivos generados o carpetas temporales (`out/`, `.next/`, `node_modules/`).
- Confirmar que `docs/STATE.md` (y `docs/DECISIONS.md` si aplica) refleja el estado real y verificado de la rama.
- Verificar que la rama de producción `main` no fue modificada.
- Ejecutar `git diff --check` para asegurar que no existan errores de espacio en blanco ni conflictos de fin de línea.

### 2. Evidencias de Quality Gate
- Confirmar que el comando `npm run quality` o `npm run quality:full` se ejecutó con código de salida `0`.
- Comprobar la presencia del reporte `.qa/quality-report.json`.
- Verificar que las pruebas unitarias (Vitest) y de navegador (Playwright) se encuentren al 100% aprobadas.

### 3. Entorno de Despliegue y Aislamiento
- Si la rama se publica en remoto para vista previa:
  - Confirmar que el despliegue es exclusivamente **Preview** en Cloudflare Pages (`*.pages.dev`).
  - Confirmar que el dominio de producción `https://pezcode.me` no se ve afectado.
  - Verificar que el preview responde con cabecera `X-Robots-Tag: noindex`.

### 4. Regla de Oro: Prohibición de Merges Automáticos
- El agente **NUNCA** ejecuta `git merge main`, `git push origin main` ni despliegues a producción sin autorización explícita.
- El agente entrega la rama lista, el hash del commit y el enlace de comparación/Pull Request para que el desarrollador humano realice la revisión final.

## Herramienta de Auditoría
```bash
node scripts/audit-release.js
```
Genera un resumen pre-release con el estado del árbol de Git, la lista de archivos modificados respecto a `main` y la confirmación de los Quality Gates.
