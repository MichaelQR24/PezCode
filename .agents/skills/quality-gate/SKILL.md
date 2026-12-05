---
name: quality-gate
description: >-
  Executes comprehensive technical validation for PezCode before completing any code changes.
  Verifies TypeScript strict compilation, ESLint compliance, Vitest test suites,
  Next.js static export build (108 pages), and git cleanliness.
---

# Quality Gate Skill — PezCode

## Propósito y Cuándo Usar
Esta habilidad se aplica de forma **proporcional al alcance real** antes de finalizar cambios:
- Solo lectura (`NONE`): no requiere ejecución.
- Documentación (`DOCS`) o Skills/configuración (`SKILLS_CONFIG`): validación estructural/documental sin Playwright.
- Hooks y scripts QA (`HOOKS`): `node scripts/test-stop-hook.js`.
- Código funcional (`CODE`): `npm run quality`.
- Cambios relevantes de UI, páginas, CSS o E2E (`UI`): `npm run quality:full`.
- En cambios mixtos prevalece siempre el requisito más estricto.

## Comandos Principales
El proyecto provee ejecutores unificados en `package.json`:

```bash
# 1. Comprobación rápida (Desarrollo activo)
npm run quality:quick

# 2. Pruebas específicas de hooks (Cambios en .agents/hooks.json o scripts de hooks)
node scripts/test-stop-hook.js

# 3. Quality Gate técnico estándar (Cambios funcionales CODE / Pre-commit / CI)
npm run quality

# 4. Quality Gate integral incluyendo pruebas E2E de navegador (Cambios UI)
npm run quality:full
```

## Flujo de Validación Secuencial
1. **TypeScript Check**: `npx --no-install tsc --noEmit --pretty false`
   - Tolerancia: **0 errores**.
   - Prohibido suprimir con `any` o `@ts-ignore`.
2. **ESLint**: `npm run lint`
   - Tolerancia: **0 errores**.
3. **Vitest Unit & Integration**: `npm test -- --run`
   - Todas las pruebas deben aprobarse (9 suites / 145 pruebas registradas).
   - Verifica calculadoras, hidratación, consentimiento, imágenes, `fishService` y SEO canónico.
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
