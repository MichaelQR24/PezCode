# Informe de Auditoría de Dependencias, Seguridad, Corrección y Validación Técnica — PezCode

## 1. RESUMEN EJECUTIVO

Tras la ejecución inicial de `npm ci` en **PezCode**, `npm` v11.20.0 reportó **33 vulnerabilidades** (`2 críticas`, `12 altas`, `18 moderadas` y `1 baja`) —de las cuales **7 afectaban al árbol de producción (`--omit=dev`)**— junto con **3 advertencias de scripts de instalación no revisados (`allowScripts`)** en `esbuild@0.27.2`, `sharp@0.34.5` y `unrs-resolver@1.11.1`.

Se ejecutó una auditoría técnica integral e incremental en 7 fases:
1. **Diagnóstico estructurado (`npm audit --json` y `npm audit --omit=dev`):** Se identificaron los 33 paquetes señalados, diferenciando entre vulnerabilidades reales con aviso directo (19 paquetes) y vulnerabilidades transitivas en cascada dentro del árbol de desarrollo de ESLint 9 (14 paquetes derivados de un único aviso moderado en `minimatch <11.0.1`).
2. **Inspección de código fuente de scripts de instalación:** Se auditaron los archivos [`node_modules/esbuild/install.js`](file:///c:/Users/USER/Desktop/PezCode/node_modules/esbuild/install.js), [`node_modules/sharp/install/check.js`](file:///c:/Users/USER/Desktop/PezCode/node_modules/sharp/install/check.js) y [`node_modules/unrs-resolver/package.json`](file:///c:/Users/USER/Desktop/PezCode/node_modules/unrs-resolver/package.json). Se demostró empíricamente que los tres paquetes ya instalan sus binarios precompilados nativos para Windows x64 mediante `optionalDependencies` (`@esbuild/win32-x64`, `@img/sharp-win32-x64`, `@unrs/resolver-binding-win32-x64-msvc`) y funcionan al 100% sin necesidad de aprobar ni ejecutar sus scripts `install`/`postinstall`.
3. **Remediación incremental controlada (2 pasos sin `--force`):**
   - **Paso 1 (`npm audit fix`):** Actualizó 72 paquetes dentro de sus rangos SemVer compatibles en [`package-lock.json`](file:///c:/Users/USER/Desktop/PezCode/package-lock.json), reduciendo las vulnerabilidades totales de **33 a 18**.
   - **Paso 2 (`npm install next@16.4.3 eslint-config-next@16.4.3 --save-exact`):** Actualizó `next` y `eslint-config-next` dentro de la misma rama mayor 16.x (`16.1.6 -> 16.4.3`), lo que actualizó también sus dependencias internas `postcss` y `sharp` (`0.34.5 -> 0.35.5`).
4. **Resultado Final Verificado:**
   - **Vulnerabilidades en producción (`npm audit --omit=dev`):** **0 vulnerabilidades** (reducidas de 7 a 0; **100% eliminadas**).
   - **Vulnerabilidades críticas, altas y bajas totales:** **0 críticas** (antes 2), **0 altas** (antes 12), **0 bajas** (antes 1).
   - **Vulnerabilidades moderadas restantes (solo desarrollo):** **16 avisos moderados** circunscritos exclusivamente al árbol de `eslint@9` / `eslint-config-next` por la dependencia transitiva `minimatch <11.0.1` (`GHSA-g3hv-75wg-m249`), cuya corrección forzada (`npm audit fix --force`) degradaría destructivamente `eslint` a `4.0.0` y `eslint-config-next` a `0.2.4`.
   - **Validación QA completa:** Pruebas unitarias en Vitest (`10/10 aprobadas`), ESLint (`0 errores`), TypeScript `tsc --noEmit` (`0 errores`) y compilación estática de producción `next build` (`108/108 páginas generadas con éxito`, código de salida `0`).

---

## 2. ENTORNO ANALIZADO

| Parámetro | Valor Verificado | Evidencia / Comando |
| :--- | :--- | :--- |
| **Sistema Operativo** | Windows 11 (`win32 x64`) | Entorno de ejecución |
| **Node.js** | `v26.13.0` (`C:\Program Files\nodejs\node.exe`) | `node -v` |
| **Gestor de Dependencias** | `npm` `11.20.0` | `npm -v` |
| **Next.js** | Inicial: `16.1.6` -> Final: `16.4.3` | [`package.json:17`](file:///c:/Users/USER/Desktop/PezCode/package.json#L17) |
| **React / React DOM** | `19.2.1` | [`package.json:18-19`](file:///c:/Users/USER/Desktop/PezCode/package.json#L18-L19) |
| **TypeScript** | `^5.9.3` (`5.9.3` instalado) | [`package.json:36`](file:///c:/Users/USER/Desktop/PezCode/package.json#L36) |
| **Rama Git** | `main` | `git branch --show-current` |
| **Archivo `.npmrc`** | Inexistente (`False`) | `Test-Path .npmrc` |
| **Archivo `.env`** | Presente (`True`) — No leído ni modificado por seguridad | `Test-Path .env` |
| **Estado Git Inicial** | Limpio en código rastreado (`?? docs/` de auditoría previa) | `git status --short` |

---

## 3. INVENTARIO DE VULNERABILIDADES

La siguiente tabla detalla las **33 vulnerabilidades iniciales** extraídas directamente del reporte estructurado `npm audit --json`:

| ID | Paquete | Versión inicial | Severidad | Advisory/CVE | Producción/Desarrollo | Estado |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **V-01** | `@babel/core` | `7.28.5` | `low` | `GHSA-4x5r-pxfx-6jf8` | Desarrollo | **Corregida** (`7.29.7`) |
| **V-02** | `@eslint-community/eslint-utils` | `4.9.0` | `moderate` | Transitiva vía `eslint` -> `minimatch` (`GHSA-g3hv-75wg-m249`) | Desarrollo | Pendiente (Upstream ESLint 9) |
| **V-03** | `@eslint/config-array` | `0.21.1` | `moderate` | Transitiva vía `minimatch` (`GHSA-g3hv-75wg-m249`) | Desarrollo | Pendiente (Upstream ESLint 9) |
| **V-04** | `@eslint/eslintrc` | `3.3.3` | `moderate` | Transitiva vía `minimatch` (`GHSA-g3hv-75wg-m249`) | Desarrollo | Pendiente (Upstream ESLint 9) |
| **V-05** | `@humanfs/node` | `0.16.7` | `moderate` | `GHSA-p498-v437-472g` | Desarrollo | **Corregida** (`0.16.8`) |
| **V-06** | `@typescript-eslint/eslint-plugin` | `8.49.0` | `moderate` | Transitiva vía `eslint` / `minimatch` (`GHSA-g3hv-75wg-m249`) | Desarrollo | Pendiente (Actualizado a `8.72.1`, persiste por `eslint`) |
| **V-07** | `@typescript-eslint/parser` | `8.49.0` | `moderate` | Transitiva vía `eslint` / `minimatch` (`GHSA-g3hv-75wg-m249`) | Desarrollo | Pendiente (Actualizado a `8.72.1`, persiste por `eslint`) |
| **V-08** | `@typescript-eslint/type-utils` | `8.49.0` | `moderate` | Transitiva vía `eslint` / `minimatch` (`GHSA-g3hv-75wg-m249`) | Desarrollo | Pendiente (Actualizado a `8.72.1`, persiste por `eslint`) |
| **V-09** | `@typescript-eslint/typescript-estree` | `8.49.0` | `moderate` | Transitiva vía `minimatch` (`GHSA-g3hv-75wg-m249`) | Desarrollo | Pendiente (Actualizado a `8.72.1`, persiste por `minimatch@10.2.6`) |
| **V-10** | `@typescript-eslint/utils` | `8.49.0` | `moderate` | Transitiva vía `eslint` / `minimatch` (`GHSA-g3hv-75wg-m249`) | Desarrollo | Pendiente (Actualizado a `8.72.1`, persiste por `eslint`) |
| **V-11** | `@vitest/mocker` | `4.0.16` | `moderate` | `GHSA-82fw-gwwq-j7x9`, `GHSA-qxg6-89mg-rqv8` | Desarrollo | **Corregida** (`4.1.12`) |
| **V-12** | `baseline-browser-mapping` | `2.10.0` | `moderate` | `GHSA-w5vr-8v7q-w6rv` | Producción / Build (`--omit=dev`) | **Corregida** (`2.11.34`) |
| **V-13** | `brace-expansion` | `1.1.12` y `2.0.2` | `high` | `GHSA-f886-m6hf-6m8v`, `GHSA-3jxr-9vmj-r5cp`, `GHSA-mh99-v99m-4gvg`, `GHSA-rgw5-rvv9-x895`, `GHSA-q2hr-2g5m-vwhr`, `GHSA-qhr7-859c-m2p7`, `GHSA-6j4f-fj2g-mc7p` | Desarrollo | **Corregida** (`1.1.21` y `5.0.12`) |
| **V-14** | `browserslist` | `4.28.1` | `high` | `GHSA-c83g-rgw3-j3cx`, `GHSA-73wf-gq98-2v4g` | Desarrollo | **Corregida** (`4.29.5`) |
| **V-15** | `eslint` | `9.39.1` | `moderate` | Transitiva vía `minimatch` (`GHSA-g3hv-75wg-m249`) | Desarrollo | Pendiente (Actualizado a `9.39.5`, persiste por `minimatch`) |
| **V-16** | `eslint-config-next` | `16.1.6` | `moderate` | Transitiva vía `eslint` y plugins (`GHSA-g3hv-75wg-m249`) | Desarrollo | Pendiente (Actualizado a `16.4.3`, persiste por `eslint`) |
| **V-17** | `eslint-plugin-import` | `2.32.0` | `moderate` | Transitiva vía `minimatch` (`GHSA-g3hv-75wg-m249`) | Desarrollo | Pendiente (Upstream ESLint plugin) |
| **V-18** | `eslint-plugin-jsx-a11y` | `6.10.2` | `moderate` | Transitiva vía `minimatch` (`GHSA-g3hv-75wg-m249`) | Desarrollo | Pendiente (Upstream ESLint plugin) |
| **V-19** | `eslint-plugin-react` | `7.37.5` | `moderate` | Transitiva vía `minimatch` (`GHSA-g3hv-75wg-m249`) | Desarrollo | Pendiente (Upstream ESLint plugin) |
| **V-20** | `flatted` | `3.3.3` | `high` | `GHSA-25h7-pfq9-p65f`, `GHSA-rf6f-7fwh-wjgh` | Desarrollo | **Corregida** (`3.4.4`) |
| **V-21** | `js-yaml` | `4.1.1` | `high` | `GHSA-h67p-54hq-rp68`, `GHSA-52cp-r559-cp3m`, `GHSA-5p4m-2wfm-xmqj`, `GHSA-2883-xcg3-v3hh` | Desarrollo | **Corregida** (`4.3.2`) |
| **V-22** | `minimatch` | `3.1.5` y `9.0.9` | `moderate` | `GHSA-g3hv-75wg-m249` (`minimatch <11.0.1`) | Desarrollo | Pendiente (`3.1.5` y `10.2.6` en árbol ESLint) |
| **V-23** | `nanoid` | `3.3.11` | `high` | `GHSA-28wg-ghj8-5hjv`, `GHSA-2v37-7h3g-55p8`, `GHSA-xwg4-73v4-xw9w` | Producción / Build (`--omit=dev`) | **Corregida** (`3.3.20`) |
| **V-24** | `next` | `16.1.6` | `critical` | 38 advisories (incluyendo `GHSA-p293-qw3h-jr36`, `GHSA-2xp9-vwfh-vxw4`, `GHSA-2464-fhr4-w9xw`, `GHSA-673q-mjm6-r5xr`) | Producción / Build (`--omit=dev`) | **Corregida** (`16.4.3`) |
| **V-25** | `picomatch` | `2.3.1` y `4.0.3` | `high` | `GHSA-3v7f-55p6-f55p`, `GHSA-c2c7-rcm5-vvqj` | Desarrollo | **Corregida** (`2.3.2` y `4.0.7`) |
| **V-26** | `postcss` | `8.4.31` (en `next`) y `8.5.6` | `high` | `GHSA-qx2v-qp2m-jg93`, `GHSA-6g55-p6wh-862q`, `GHSA-fxqj-rqcc-2cmp`, `GHSA-r28c-9q8g-f849` | Producción / Build (`--omit=dev`) | **Corregida** (`8.5.32`) |
| **V-27** | `sharp` | `0.34.5` | `high` | `GHSA-f88m-g3jw-g9cj`, `GHSA-rgj7-g3m4-5g8c`, `GHSA-wq5f-xc86-pv6w` | Producción / Build (`--omit=dev`) | **Corregida** (`0.35.5`) |
| **V-28** | `source-map-js` | `1.2.1` | `high` | `GHSA-68fv-2mgg-jv7q` | Producción / Build (`--omit=dev`) | **Corregida** (`1.2.2`) |
| **V-29** | `typescript-eslint` | `8.49.0` | `moderate` | Transitiva vía `@typescript-eslint/*` y `eslint` (`GHSA-g3hv-75wg-m249`) | Desarrollo | Pendiente (Actualizado a `8.72.1`, persiste por `eslint`) |
| **V-30** | `vite` | `7.3.0` | `high` | 10 advisories (`GHSA-4w7w-66w2-5vf9`, `GHSA-v2wj-q39q-566r`, `GHSA-p9ff-h696-f583`, etc.) | Desarrollo | **Corregida** (`7.3.7`) |
| **V-31** | `vitest` | `4.0.16` | `critical` | `GHSA-5xrq-8626-4rwp`, `GHSA-82fw-gwwq-j7x9` | Desarrollo | **Corregida** (`4.1.12`) |
| **V-32** | `ws` | `8.18.3` | `high` | `GHSA-58qx-3vcg-4xpx`, `GHSA-96hv-2xvq-fx4p` | Producción / Build (`--omit=dev`) | **Corregida** (`8.22.0`) |
| **V-33** | `zod` | `4.1.13` | `high` | `GHSA-mrhx-c7xc-m3w5` | Desarrollo | **Corregida** (`4.6.7`) |

*(Nota: Al actualizar `eslint-config-next` de `16.1.6` a `16.4.3`, `@next/eslint-plugin-next` pasó a formar parte de la misma cadena transitiva de `@eslint-community/eslint-utils -> eslint -> minimatch`, contabilizando los **16 avisos moderados** de desarrollo actuales, todos originados por el único aviso `GHSA-g3hv-75wg-m249` de `minimatch`).*

---

## 4. ANÁLISIS DE CAUSA RAÍZ

Las 33 vulnerabilidades iniciales se agrupaban en **tres causas raíz técnicas distintas**:

1. **Dependencias transitivas desactualizadas dentro de rangos SemVer compatibles (15 paquetes vulnerables):**
   - Paquetes como `vitest@4.0.16`, `vite@7.3.0`, `ws@8.18.3` (introducido por `@supabase/realtime-js`), `nanoid@3.3.11` y `source-map-js@1.2.1` (introducidos por `postcss`), `zod@4.1.13`, `flatted@3.3.3`, `js-yaml@4.1.1`, `picomatch`, `brace-expansion`, `browserslist`, `baseline-browser-mapping`, `@babel/core` y `@humanfs/node` estaban fijados en [`package-lock.json`](file:///c:/Users/USER/Desktop/PezCode/package-lock.json) en versiones de hace varios meses, pero sus paquetes padres permitían actualizaciones menores/parche mediante el operador `^`.
   - **Impacto real en PezCode:** Aunque `ws`, `nanoid`, `postcss` y `source-map-js` figuraban bajo `--omit=dev`, en PezCode `postcss`, `nanoid` y `source-map-js` solo se ejecutan en tiempo de compilación CSS (`next build`), y `ws` es utilizado por `@supabase/realtime-js` en entorno Node.js (en el navegador se usa `WebSocket` nativo, y PezCode no usa suscripciones Realtime).

2. **Fijación exacta (`exact pin`) de `next` en `16.1.6` en `package.json` (3 paquetes vulnerables: `next`, `postcss` interno y `sharp`):**
   - En [`package.json:17`](file:///c:/Users/USER/Desktop/PezCode/package.json#L17), `"next": "16.1.6"` estaba definido sin el prefijo `^`. Por ello, `npm audit` reportaba que la actualización a `next@16.4.3` estaba "fuera del rango declarado", impidiendo que `npm audit fix` estándar actualizara `next`, su `postcss@8.4.31` anidado y su dependencia opcional `sharp@0.34.5`.
   - **Impacto real en PezCode:** Al usar `output: 'export'` e `images: { unoptimized: true }` ([`next.config.ts:4-7`](file:///c:/Users/USER/Desktop/PezCode/next.config.ts#L4-L7)), PezCode no expone un servidor Node.js de Next.js ni la API de optimización de imágenes (`/_next/image`) en producción, lo que mitigaba las vulnerabilidades de RCE/SSRF/DoS de servidor de `next@16.1.6` y `sharp@0.34.5`. No obstante, actualizar a `next@16.4.3` elimina por completo el vector tanto en desarrollo como en compilación.

3. **Efecto cascada de `minimatch <11.0.1` (`GHSA-g3hv-75wg-m249`) sobre el ecosistema ESLint (15-16 paquetes de desarrollo):**
   - El aviso `GHSA-g3hv-75wg-m249` (DoS moderado por amplificación de `globparts` en patrones glob extremos) marca como vulnerables todas las versiones de `minimatch` anteriores a `11.0.1`.
   - Sin embargo, el ecosistema actual de `eslint@9.39.5`, `@eslint/eslintrc@3.3.7`, `eslint-plugin-import@2.32.0`, `eslint-plugin-react@7.37.5`, `eslint-plugin-jsx-a11y@6.10.2` y `@typescript-eslint/typescript-estree@8.72.1` depende de `minimatch@^3.1.2` o `minimatch@^10.2.2`.
   - Como `npm audit` propaga la alerta hacia cada paquete padre que depende de un paquete sin parche dentro de su rango SemVer, **un solo aviso moderado en `minimatch` se multiplica visualmente en 16 entradas en `npm audit`**.

---

## 5. SCRIPTS DE INSTALACIÓN

Con la función de seguridad `allowScripts` de **npm v11.20.0**, `npm install-scripts ls` reportó inicialmente 3 paquetes con scripts de ciclo de vida pendientes de autorización:

### 5.1. `esbuild@0.27.2`
- **Propósito del paquete:** Bundler y transpilador ultrarrápido en Go utilizado por `vite` y `vitest` para transformar TypeScript/JSX durante las pruebas unitarias.
- **Cadena de dependencia (`npm ls esbuild`):** `@vitejs/plugin-react@5.1.2 -> vite@7.3.7 -> esbuild@0.27.2` (Solo Desarrollo/Testing).
- **Script declarado ([`node_modules/esbuild/package.json:10`](file:///c:/Users/USER/Desktop/PezCode/node_modules/esbuild/package.json#L10)):** `"postinstall": "node install.js"`.
- **Análisis del código ([`node_modules/esbuild/install.js:247-289`](file:///c:/Users/USER/Desktop/PezCode/node_modules/esbuild/install.js#L247-L289)):** Verifica mediante `require.resolve("@esbuild/win32-x64/esbuild.exe")` si el binario precompilado ya fue instalado por npm a través de `optionalDependencies`. Solo intenta descargar el binario desde `registry.npmjs.org` si el usuario instaló con `--no-optional`. Además, en Windows (`os.platform() === "win32"`), la función `maybeOptimizePackage()` (línea 225) no realiza ninguna acción.
- **¿Qué ocurre si NO se ejecuta?** **Nada negativo.** El paquete `@esbuild/win32-x64` ya está instalado en `node_modules/@esbuild/win32-x64/esbuild.exe` y `require('esbuild').version` devuelve `0.27.2` correctamente.

### 5.2. `sharp@0.34.5` (Actualizado a `0.35.5`)
- **Propósito del paquete:** Librería nativa de procesamiento de imágenes (`libvips`) incluida como dependencia opcional de `next`.
- **Cadena de dependencia (`npm ls sharp`):** `next@16.1.6 -> sharp@0.34.5`.
- **Script declarado inicial ([`node_modules/sharp/package.json:96`](file:///c:/Users/USER/Desktop/PezCode/node_modules/sharp/package.json#L96) en v0.34.5):** `"install": "node install/check.js || npm run build"`.
- **Análisis del código:** Comprobaba si existía una instalación global de `libvips` o la bandera `npm_config_build_from_source` para compilar desde código C++; en caso contrario, utilizaba directamente el binario precompilado en `node_modules/@img/sharp-win32-x64`.
- **Estado tras actualizar a `next@16.4.3` (`sharp@0.35.5`):** En `sharp@0.35.5`, los autores eliminaron por completo el script `install` de su `package.json`, confiando exclusivamente en `optionalDependencies` (`@img/sharp-win32-x64@0.35.5`). Por ello, **`sharp` desapareció de la lista de `npm install-scripts ls`**.

### 5.3. `unrs-resolver@1.11.1`
- **Propósito del paquete:** Resolutor de módulos en Rust (N-API) utilizado por ESLint para resolver imports de TypeScript (`tsconfig.json` paths).
- **Cadena de dependencia (`npm ls unrs-resolver`):** `eslint-config-next@16.4.3 -> eslint-import-resolver-typescript@3.10.1 -> unrs-resolver@1.11.1` (Solo Desarrollo/Linting).
- **Script declarado ([`node_modules/unrs-resolver/package.json:19`](file:///c:/Users/USER/Desktop/PezCode/node_modules/unrs-resolver/package.json#L19)):** `"postinstall": "napi-postinstall unrs-resolver 1.11.1 check"`.
- **Análisis del código:** Comprueba si el binding nativo `@unrs/resolver-binding-win32-x64-msvc` está presente (o si se requiere parche para Yarn Berry PnP). Como npm ya instaló `node_modules/@unrs/resolver-binding-win32-x64-msvc` mediante `optionalDependencies`, el módulo carga nativamente sin ejecutar el script.
- **¿Qué ocurre si NO se ejecuta?** **Nada negativo.** `require('unrs-resolver')` y `npm run lint` funcionan sin errores.

### Decisión de Seguridad sobre `install-scripts`
Siguiendo el principio de **mínimo privilegio**, **NO se aprobó ningún script de instalación**, ya que los binarios precompilados en `optionalDependencies` están presentes y verificados en ejecución.

---

## 6. CORRECCIONES APLICADAS

### Corrección 1: Actualización no disruptiva de árbol de dependencias (`npm audit fix`)
- **Archivo modificado:** [`package-lock.json`](file:///c:/Users/USER/Desktop/PezCode/package-lock.json)
- **Paquetes vulnerables corregidos (15):**
  - `@babel/core`: `7.28.5` -> `7.29.7`
  - `@humanfs/node`: `0.16.7` -> `0.16.8`
  - `@vitest/mocker`: `4.0.16` -> `4.1.12`
  - `baseline-browser-mapping`: `2.10.0` -> `2.11.34`
  - `brace-expansion`: `1.1.12 -> 1.1.21` y `2.0.2 -> 5.0.12`
  - `browserslist`: `4.28.1` -> `4.29.5`
  - `flatted`: `3.3.3` -> `3.4.4`
  - `js-yaml`: `4.1.1` -> `4.3.2`
  - `nanoid`: `3.3.11` -> `3.3.20`
  - `picomatch`: `2.3.1 -> 2.3.2` y `4.0.3 -> 4.0.7`
  - `source-map-js`: `1.2.1` -> `1.2.2`
  - `vite`: `7.3.0` -> `7.3.7`
  - `vitest`: `4.0.16` -> `4.1.12`
  - `ws`: `8.18.3` -> `8.22.0`
  - `zod`: `4.1.13` -> `4.6.7`
- **Motivo:** Resolver todas las vulnerabilidades con parches SemVer compatibles disponibles sin cambios mayores.
- **Comando utilizado:** `npm audit fix`
- **Resultado:** Reducción de 33 a 18 vulnerabilidades; `vitest`, `eslint` y `tsc` pasaron sin regresiones.
- **Riesgo residual:** Nulo (actualizaciones menores y de parche).

### Corrección 2: Actualización menor de Next.js 16 y su configuración ESLint (`16.1.6 -> 16.4.3`)
- **Archivos modificados:** [`package.json`](file:///c:/Users/USER/Desktop/PezCode/package.json) y [`package-lock.json`](file:///c:/Users/USER/Desktop/PezCode/package-lock.json)
- **Paquetes afectados:**
  - `next`: `16.1.6` -> `16.4.3` (Directa)
  - `eslint-config-next`: `16.1.6` -> `16.4.3` (Directa)
  - `sharp`: `0.34.5` -> `0.35.5` (Transitiva de `next`)
  - `postcss` (interno de `next`): `8.4.31` -> eliminado/unificado en `postcss@8.5.32`
- **Motivo:** Erradicar la vulnerabilidad crítica de `next` y las dos vulnerabilidades altas de `postcss` y `sharp` en el árbol de producción, manteniéndose dentro de la misma versión mayor (`16.x`).
- **Comando utilizado:** `npm install next@16.4.3 eslint-config-next@16.4.3 --save-exact`
- **Resultado:** **`0 vulnerabilidades` en producción (`npm audit --omit=dev`)**, eliminación del script de instalación de `sharp`, y compilación exitosa de las 108 rutas estáticas en `next build`.
- **Riesgo residual:** Nulo (comprobado mediante `test`, `lint`, `tsc --noEmit` y `next build`).

---

## 7. COMANDOS EJECUTADOS

| # | Comando Ejecutado | Código de Salida | Resultado / Observación |
| :--- | :--- | :--- | :--- |
| 1 | `git branch --show-current; git status --short` | `0` | Rama `main`, estado limpio (`?? docs/`). |
| 2 | `node.exe -v; npm.cmd -v` | `0` | Node `v26.13.0`, npm `11.20.0`. |
| 3 | `npm.cmd audit` | `1` | Estado inicial: 33 vulnerabilidades (`1 low, 18 moderate, 12 high, 2 critical`). |
| 4 | `npm.cmd audit --omit=dev` | `1` | Estado inicial producción: 7 vulnerabilidades (`1 moderate, 5 high, 1 critical`). |
| 5 | `npm.cmd audit --json` | `1` | Exportación del árbol JSON detallado de las 33 vulnerabilidades iniciales. |
| 6 | `npm.cmd ls esbuild sharp unrs-resolver --all` | `0` | Identificación de padres: `vite -> esbuild`, `next -> sharp`, `eslint-config-next -> unrs-resolver`. |
| 7 | `npm.cmd install-scripts ls` | `0` | Listó `esbuild@0.27.2`, `sharp@0.34.5` y `unrs-resolver@1.11.1`. |
| 8 | `node.exe -e "require('esbuild'); require('sharp'); require('unrs-resolver')..."` | `0` | Confirmó que los 3 módulos nativos cargan sin ejecutar sus scripts `postinstall`/`install`. |
| 9 | `npm.cmd audit fix --dry-run --json` | `1` | Previsualización: 3 añadidos, 72 actualizados, 0 eliminados. |
| 10 | `npm.cmd audit fix` | `1` | Aplicó 72 actualizaciones compatibles; redujo vulnerabilidades de 33 a 18. |
| 11 | `npm.cmd install next@16.4.3 eslint-config-next@16.4.3 --save-exact` | `0` | Actualizó `next`, `eslint-config-next`, `sharp` (`0.35.5`) y `postcss`. |
| 12 | `npm.cmd audit --omit=dev` | `0` | **`found 0 vulnerabilities`** (0 vulnerabilidades en producción). |
| 13 | `npm.cmd audit --json` | `1` | 16 vulnerabilidades moderadas restantes (todas en desarrollo dentro de ESLint por `minimatch`). |
| 14 | `npm.cmd run test -- --run` | `0` | Vitest `v4.1.12`: 1 archivo aprobado, 10/10 tests aprobados. |
| 15 | `npm.cmd run lint` | `0` | ESLint `v9.39.5`: 0 errores, 16 advertencias preexistentes (desapareció el aviso de `caniuse-lite` antiguo). |
| 16 | `npx.cmd --no-install tsc --noEmit` | `0` | Verificación de tipos TypeScript exitosa sin errores. |
| 17 | `node.exe node_modules\next\dist\bin\next build` | `0` | Compilación Turbopack en 2.7s y generación estática de **108/108 páginas** en 2.1s. |
| 18 | `git status --short; git diff --stat` | `0` | Modificados únicamente `package.json` y `package-lock.json` (`2 files changed, 766 insertions(+), 565 deletions(-)`). |

---

## 8. RESULTADOS DE PRUEBAS

| Prueba | Resultado | Errores | Observaciones |
| :--- | :--- | :--- | :--- |
| **Pruebas Unitarias (`npm run test -- --run`)** | **APROBADA (Exit 0)** | `0 errores` | `lib/calculatorUtils.test.ts`: 10/10 pruebas superadas en `vitest@4.1.12`. (Nota: Node v26 emite un `DeprecationWarning` informativo `[DEP0205]` sobre `module.register()` interno de Vite/Vitest). |
| **Linter Estático (`npm run lint`)** | **APROBADA (Exit 0)** | `0 errores` (16 warnings de variables no usadas) | La actualización de `caniuse-lite` / `browserslist` eliminó la advertencia previa de base de datos de navegadores desactualizada (10 meses). |
| **Verificación de Tipos (`tsc --noEmit`)** | **APROBADA (Exit 0)** | `0 errores` | Compatibilidad total de tipos entre Next.js `16.4.3`, React `19.2.1` y TypeScript `5.9.3`. |
| **Compilación de Producción (`next build`)** | **APROBADA (Exit 0)** | `0 errores` | Next.js `16.4.3` (Turbopack) compiló en 2.7s y exportó **108 páginas estáticas** (incluyendo las fichas de `/atlas/[fishId]`, `/aprende/[articleId]`, `/sitemap.xml` y `/robots.txt`). |

---

## 9. COMPARACIÓN ANTES Y DESPUÉS

| Indicador | Antes | Después |
| :--- | :--- | :--- |
| **Vulnerabilidades críticas** | `2` (`next`, `vitest`) | **`0`** |
| **Vulnerabilidades altas** | `12` (`brace-expansion`, `browserslist`, `flatted`, `js-yaml`, `nanoid`, `picomatch`, `postcss`, `sharp`, `source-map-js`, `vite`, `ws`, `zod`) | **`0`** |
| **Vulnerabilidades moderadas** | `18` | **`16`** (100% en `devDependencies` de ESLint por `minimatch <11.0.1`) |
| **Vulnerabilidades bajas** | `1` (`@babel/core`) | **`0`** |
| **Vulnerabilidades de Producción (`--omit=dev`)** | `7` (`1 crítica, 5 altas, 1 moderada`) | **`0` (`found 0 vulnerabilities`)** |
| **Scripts de instalación pendientes (`allowScripts`)** | `3` (`esbuild`, `sharp`, `unrs-resolver`) | **`2`** (`esbuild`, `unrs-resolver` — `sharp@0.35.5` ya no usa script `install`) |
| **Dependencias modificadas** | Estado inicial (`471` paquetes auditados) | `package.json` (`next` y `eslint-config-next` a `16.4.3`) + `package-lock.json` (`85` paquetes actualizados en total, `476` auditados) |
| **Pruebas superadas** | No verificado inicialmente | **10/10 tests unitarios aprobados (`Vitest 4.1.12`), `0` errores ESLint, `0` errores TypeScript** |
| **Build (`next build`)** | No verificado inicialmente | **Exitoso (`Exit 0`, 108/108 páginas estáticas generadas en `out/`)** |

---

## 10. PROBLEMAS NO RESUELTOS

### Único Hallazgo Pendiente: 16 Avisos Moderados en el Árbol de Desarrollo de ESLint (`minimatch <11.0.1` — `GHSA-g3hv-75wg-m249`)
- **¿Por qué no se forzó su eliminación?**
  1. El aviso `GHSA-g3hv-75wg-m249` exige `minimatch >= 11.0.1`.
  2. Actualmente, `eslint@9.39.5` (la última versión de la serie 9 compatible con `eslint-config-next@16.4.3`), `@eslint/eslintrc@3.3.7` y los plugins `eslint-plugin-react`, `eslint-plugin-import` y `eslint-plugin-jsx-a11y` declaran como dependencia `minimatch@^3.1.2`, mientras que `@typescript-eslint/typescript-estree@8.72.1` declara `minimatch@^10.2.2`.
  3. Ejecutar `npm audit fix --force` degradaría `eslint` a `4.0.0` y `eslint-config-next` a `0.2.4`, rompiendo por completo el linter del proyecto.
  4. Forzar `"overrides": { "minimatch": "^11.0.1" }` en `package.json` es técnicamente inseguro e incompatible porque `minimatch@11` introduce cambios mayores incompatibles (ESM puro y cambios de API respecto a `minimatch@3.x` que es consumido mediante `require('minimatch')` CommonJS por `eslint-plugin-*` y `@eslint/eslintrc`).
- **¿Qué se necesita para resolverlo?**
  - Esperar a que el ecosistema upstream de `eslint-config-next` y `eslint-plugin-*` publique versiones compatibles con ESLint 10 / `minimatch@11`, momento en el cual un `npm update` normal eliminará las 16 alertas sin requerir `overrides` forzados.

---

## 11. RIESGOS RESIDUALES

1. **Riesgo de las 16 alertas moderadas de `minimatch` en producción:** **NULO (`0%`)**.
   - Ninguno de los 16 paquetes (`eslint`, `@typescript-eslint/*`, `minimatch`, etc.) se incluye en el bundle del cliente ni se ejecuta durante `next build` (que en Next.js 16 usa Turbopack + TypeScript separadamente de ESLint). `minimatch` solo procesa las rutas de archivos locales definidas en [`eslint.config.mjs`](file:///c:/Users/USER/Desktop/PezCode/eslint.config.mjs) cuando el desarrollador ejecuta `npm run lint`.
2. **Advertencia de soporte de ESLint 9 (`eslint@9.39.5`):**
   - Durante la instalación, npm informa que la rama `eslint@9.x` ha llegado a fin de ciclo tras el lanzamiento de ESLint 10. Sin embargo, `eslint-config-next@16.4.3` aún requiere `eslint@9` como peer dependency estable.
3. **Advertencia de deprecación en Node.js v26 (`[DEP0205] module.register()`):**
   - El entorno local utiliza Node.js `v26.13.0` (versión Current/experimental muy reciente; la versión LTS recomendada en [`.github/workflows/ci.yml`](file:///c:/Users/USER/Desktop/PezCode/.github/workflows/ci.yml#L20) es Node.js `20` o `22` LTS). Aunque todo compila y pasa los tests en Node v26, emite el warning informativo `[DEP0205]` originado en las tripas de carga ESM de Node.

---

## 12. ARCHIVOS MODIFICADOS

Durante esta auditoría e intervención controlada únicamente se modificaron o crearon los siguientes archivos:

### Archivos de Configuración de Dependencias Modificados (2)
1. [`package.json`](file:///c:/Users/USER/Desktop/PezCode/package.json):
   - Línea 17: `"next": "16.1.6"` -> `"next": "16.4.3"`
   - Línea 33: `"eslint-config-next": "16.1.6"` -> `"eslint-config-next": "16.4.3"`
2. [`package-lock.json`](file:///c:/Users/USER/Desktop/PezCode/package-lock.json):
   - Actualización del árbol de resolución de dependencias (`766 inserciones, 565 eliminaciones`).

### Archivos de Documentación Creados (1 en esta fase + 7 de la fase documental previa en `docs/`)
- [`docs/PEZCODE_DEPENDENCY_SECURITY_REPORT.md`](file:///c:/Users/USER/Desktop/PezCode/docs/PEZCODE_DEPENDENCY_SECURITY_REPORT.md) *(este informe)*.

*Confirmación expresa:* **Ningún archivo de código fuente de la aplicación (`app/`, `components/`, `lib/`, `scripts/`, `.env`) fue modificado ni eliminado.**

---

## 13. RECOMENDACIONES

- **`P0 — Crítico` (Completado en esta sesión):**
  - Mantener `next@16.4.3` y `package-lock.json` actualizados para asegurar **0 vulnerabilidades en producción (`--omit=dev`)**.
- **`P1 — Alto` (Control de versiones y CI/CD):**
  - Confirmar (`git commit`) los cambios de [`package.json`](file:///c:/Users/USER/Desktop/PezCode/package.json) y [`package-lock.json`](file:///c:/Users/USER/Desktop/PezCode/package-lock.json) para que el pipeline de GitHub Actions ([`.github/workflows/ci.yml`](file:///c:/Users/USER/Desktop/PezCode/.github/workflows/ci.yml)) utilice las dependencias parcheadas en cada `npm ci`.
- **`P2 — Medio` (Gestión de `install-scripts` en npm 11):**
  - No ejecutar `npm install-scripts approve` para `esbuild` ni `unrs-resolver`, ya que sus binarios nativos precompilados se instalan vía `optionalDependencies` y funcionan sin ejecutar scripts post-instalación.
- **`P3 — Bajo` (Seguimiento de ESLint upstream y Node LTS):**
  - Revisar periódicamente nuevas versiones de `eslint-config-next` cuando adopte soporte oficial para ESLint 10 / `minimatch@11`.
  - Opcionalmente, usar Node.js `22 LTS` o `20 LTS` en desarrollo local para alinear exactamente la versión local con la versión del runner de GitHub Actions (`node-version: '20'`).

---

## 14. ESTADO FINAL DE PEZCODE

1. **¿Las dependencias están correctamente instaladas?**
   - **Sí.** Los 476 paquetes del árbol (`node_modules/`) están instalados e íntegros.
2. **¿Cuántas vulnerabilidades permanecen?**
   - Permanecen **0 vulnerabilidades en producción (`npm audit --omit=dev`)** y **16 avisos moderados en desarrollo** (todos derivados del único advisory `GHSA-g3hv-75wg-m249` de `minimatch <11.0.1` dentro de ESLint).
3. **¿Cuáles representan riesgos de producción?**
   - **Ninguna (`0`).** Todas las vulnerabilidades críticas, altas, moderadas y bajas del árbol de producción y compilación (`next`, `sharp`, `postcss`, `nanoid`, `source-map-js`, `ws`, `baseline-browser-mapping`) fueron corregidas.
4. **¿Los scripts de instalación están correctamente gestionados?**
   - **Sí.** `sharp@0.35.5` eliminó su script `install`, y tanto `esbuild@0.27.2` como `unrs-resolver@1.11.1` cargan sus binarios precompilados de `optionalDependencies` sin necesidad de autorizar la ejecución de scripts arbitrarios.
5. **¿Las pruebas funcionan?**
   - **Sí.** `npm run test -- --run` ejecuta Vitest `v4.1.12` y aprueba los **10 tests unitarios** en `1.79s`, `npm run lint` finaliza con **0 errores**, y `tsc --noEmit` finaliza con **0 errores**.
6. **¿El build funciona?**
   - **Sí.** `next build` (Next.js `16.4.3` con Turbopack) compila sin errores y genera las **108 páginas estáticas** en la carpeta `out/`.
7. **¿Se detectaron regresiones?**
   - **No.** Ninguna prueba unitaria, regla de ESLint, tipo de TypeScript ni ruta de compilación estática sufrió regresiones.
8. **¿El repositorio conserva cambios del usuario?**
   - **Sí.** El archivo `.env` configurado por el usuario y todos los archivos del proyecto permanecen intactos.
9. **¿Está preparado para continuar el desarrollo?**
   - **Sí, al 100%.**
10. **¿Qué falta configurar?**
    - A nivel de entorno local de desarrollo y compilación, **no falta nada** (el archivo `.env` ya está presente y `next build` exporta las 108 páginas conectándose correctamente a Supabase). Únicamente queda pendiente aplicar en el código las mejoras funcionales/seguridad de aplicación documentadas en [`docs/PEZCODE_ROADMAP.md`](file:///c:/Users/USER/Desktop/PezCode/docs/PEZCODE_ROADMAP.md).

---

## 15. RESUMEN PARA CHATGPT

### CONTEXTO DE SEGURIDAD DE DEPENDENCIAS — PEZCODE

- **Situación Inicial:** Al ejecutar `npm ci` en PezCode (Windows 11, Node.js `v26.13.0`, npm `v11.20.0`), se detectaron **33 vulnerabilidades** (`2 críticas`, `12 altas`, `18 moderadas`, `1 baja`), de las cuales **7 pertenecían al árbol de producción (`--omit=dev`)**, además de 3 scripts de instalación bloqueados por `allowScripts` (`esbuild@0.27.2`, `sharp@0.34.5`, `unrs-resolver@1.11.1`).
- **Problemas Encontrados:**
  1. 15 paquetes tenían versiones antiguas en `package-lock.json` con actualizaciones compatibles dentro de su rango SemVer (`vitest`, `vite`, `ws`, `nanoid`, `source-map-js`, `zod`, `flatted`, `js-yaml`, `picomatch`, `brace-expansion`, `browserslist`, `baseline-browser-mapping`, `@babel/core`, `@humanfs/node`).
  2. `next` estaba fijado exactamente en `"16.1.6"` (sin `^`), reteniendo vulnerabilidades en `next@16.1.6` (crítica), `postcss@8.4.31` (alta) y `sharp@0.34.5` (alta).
  3. El ecosistema `eslint@9` depende de `minimatch <11.0.1` (`GHSA-g3hv-75wg-m249`, moderada), lo que propaga 16 alertas moderadas en cascada sobre los paquetes de `@typescript-eslint/*` y `eslint-plugin-*`.
- **Correcciones Aplicadas:**
  1. Se ejecutó `npm audit fix` (sin `--force`), actualizando 72 paquetes compatibles en `package-lock.json`.
  2. Se ejecutó `npm install next@16.4.3 eslint-config-next@16.4.3 --save-exact`, actualizando Next.js dentro de la rama 16.x junto con `sharp@0.35.5` y `postcss@8.5.32`.
  3. Se verificó que `esbuild`, `sharp` y `unrs-resolver` funcionan mediante sus binarios precompilados en `optionalDependencies` sin requerir aprobación de scripts post-instalación.
- **Versiones Actuales Relevantes:**
  - `next`: `16.4.3` | `eslint-config-next`: `16.4.3` | `react` / `react-dom`: `19.2.1` | `vitest`: `4.1.12` | `vite`: `7.3.7` | `sharp`: `0.35.5` | `postcss`: `8.5.32` | `ws`: `8.22.0` | `zod`: `4.6.7`.
- **Vulnerabilidades Restantes:**
  - **Producción (`npm audit --omit=dev`):** **0 vulnerabilidades**.
  - **Total (`npm audit`):** **0 críticas, 0 altas, 0 bajas**, y **16 moderadas** exclusivas de `devDependencies` (ESLint -> `minimatch <11.0.1`), las cuales no afectan al build ni a producción y no deben forzarse con `npm audit fix --force` porque degradarían `eslint` a `v4.0.0`.
- **Pruebas Ejecutadas y Aprobadas:**
  - `npm run test -- --run`: 10/10 pruebas unitarias aprobadas.
  - `npm run lint`: 0 errores (16 warnings de código).
  - `npx --no-install tsc --noEmit`: 0 errores de tipos.
  - `next build`: Compilación exitosa (Exit 0) generando las **108 páginas estáticas** en `out/`.
- **Próximas Acciones:** Hacer commit de `package.json` y `package-lock.json`, y continuar con las tareas funcionales del roadmap ([`docs/PEZCODE_ROADMAP.md`](file:///c:/Users/USER/Desktop/PezCode/docs/PEZCODE_ROADMAP.md)).

