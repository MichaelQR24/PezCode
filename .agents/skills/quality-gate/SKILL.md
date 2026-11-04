---
name: quality-gate
description: >-
  Executes comprehensive technical validation for PezCode before completing any code changes.
  Verifies TypeScript strict compilation, ESLint compliance, Vitest test suites,
  Next.js static export build (108 pages), and git cleanliness.
---

# Quality Gate Skill — PezCode

## Propósito y Cuándo Usar
Esta habilidad debe activarse de forma obligatoria antes de finalizar cualquier tarea o pull request que modifique código fuente TypeScript/TSX, dependencias o configuración del proyecto.

## Comandos Principales
El proyecto provee ejecutores unificados en `package.json`:

```bash
# 1. Comprobación rápida (Desarrollo activo)
npm run quality:quick

# 2. Quality Gate técnico completo (Pre-commit / CI)
npm run quality

# 3. Quality Gate integral incluyendo pruebas E2E de navegador
npm run quality:full
```

## Flujo de Validación Secuencial
1. **TypeScript Check**: `npx --no-install tsc --noEmit --pretty false`
   - Tolerancia: **0 errores**.
   - Prohibido suprimir con `any` o `@ts-ignore`.
2. **ESLint**: `npm run lint`
   - Tolerancia: **0 errores**.
3. **Vitest Unit & Integration**: `npm test -- --run`
   - Todas las pruebas deben aprobarse (mínimo 36 pruebas).
   - Verifica calculadoras, hidratación y aserciones editoriales.
4. **Next.js Static Export**: `npm run build`
   - Ejecuta `next build --webpack`.
   - Verifica la generación completa de las 108 páginas estáticas en `out/`.
   - Verifica que no existan errores de `output: 'export'`.
5. **Git Tree Check**: `git diff --check` y `git status -sb`
   - Verifica ausencia de espacios en blanco problemáticos o cambios accidentales.

## Evidencias a Entregar
Al ejecutar el script `scripts/quality-gate.js`, se genera un informe visual en consola y un archivo estructurado en `.qa/quality-report.json` que contiene:
- `timestamp`: Marca de tiempo de ejecución.
- `status`: `"PASSED"` o `"FAILED"`.
- `summary`: Conteos de pruebas pasadas/fallidas, duración total.
- `steps`: Detalle individual de cada paso con código de salida y tiempo.
