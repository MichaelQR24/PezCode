# PezCode Engineering OS — Orquestación Adaptativa y Colaboración Antigravity + Codex

## 1. Roles y Flujo de Ejecución Adaptativo

- **Propietario del producto:** Michael.
- **ChatGPT Plus:** estrategia, prioridades y prompts.
- **Antigravity:** desarrollador principal, coordinador autónomo, integrador, responsable de QA y único consolidador de `docs/STATE.md` y `docs/DECISIONS.md` en tareas paralelas.
- **Codex CLI:** desarrollador especializado, colaborador paralelo en worktrees aislados y revisor independiente bajo demanda (`codex-cli 0.174.0`, autenticación verificada `Logged in using ChatGPT`).

```mermaid
flowchart TD
    A["1. Recuperar Memoria (AGENTS.md + docs/STATE.md)"] --> B["2. Interpretar Objetivo y Riesgo"]
    B --> C{"3. Motor de Decisión (Modalidad A / B / C)"}
    C -- "A: Individual" --> D1["Antigravity implementa"]
    C -- "B: Especializada" --> D2["Antigravity delega subtarea/revisión a Codex"]
    C -- "C: Paralela" --> D3["Antigravity + Codex en Git worktree aislado"]
    D1 --> E["4. Integrar y Validar Proporcionalmente"]
    D2 --> E
    D3 --> E
    E --> F{"¿Falla la validación?"}
    F -- "SÍ (Máx. 3 ciclos)" --> G["5. Corregir Causa Raíz"]
    G --> E
    F -- "NO" --> H["6. Actualizar Memoria (STATE.md / DECISIONS.md)"]
    H --> I["7. Entregar Resumen Compacto"]
```

---

## 2. Política Permanente de Autonomía

| Autonomía autorizada (sin pedir confirmaciones rutinarias) | Requiere autorización explícita del usuario |
| :--- | :--- |
| Interpretar requisitos, planificar, elegir modalidad (A/B/C) y seleccionar Skills | `git push`, `git merge` hacia `main` y despliegues |
| Leer/analizar archivos pertinentes y editar dentro del alcance | Cambios en producción o sobre la rama `main` |
| Crear ramas locales dedicadas y Git worktrees temporales | Operaciones destructivas (`reset --hard`, borrar ramas/archivos históricos) |
| Delegar subtareas a Codex CLI (auth ChatGPT) y trabajar en paralelo | Cambios globales del equipo (`~/.codex`, Node global, `ExecutionPolicy`) |
| Ejecutar comandos locales seguros, pruebas pertinentes y resolver errores (máx. 3 ciclos) | Migraciones remotas en Supabase o cambios en RLS |
| Integrar cambios locales, actualizar memoria y crear commits locales selectivos | Instalación de dependencias, servidores MCP, cambios sensibles de seguridad o cualquier gasto |

- Ante ambigüedades menores: elegir una solución razonable, reversible y coherente con `AGENTS.md`, registrando el criterio en el resumen final.
- Si un permiso del entorno no está disponible, continuar con lo autorizado y documentar el bloqueo real sin eludir controles.

---

## 3. Tres Modalidades de Colaboración y Motor de Decisión Ligero

Antigravity selecciona automáticamente la modalidad evaluando complejidad, riesgo, dependencias, archivos involucrados, necesidad de navegador/especialización, tiempo/contexto y disponibilidad verificable de cuotas (sin inventar porcentajes de consumo):

| Modalidad | Cuándo seleccionarla | Ejecución y reglas clave |
| :--- | :--- | :--- |
| **A — Individual** | Tareas sencillas, rutinarias o indivisibles (docs, ajustes visuales pequeños, edición editorial, SEO básico, fixes simples, tareas centradas en navegador) | Ejecuta solo Antigravity. No invocar Codex innecesariamente. |
| **B — Delegación especializada** | Arquitectura compleja, algoritmos, TypeScript avanzado, errores difíciles, rendimiento, regresiones, pruebas especializadas, revisión independiente de código relevante o bloqueos técnicos | Antigravity puede invocar a Codex desde la planificación (sin esperar a fallar), pasando solo el contexto mínimo. Antigravity integra y valida al final. |
| **C — Paralelo coordinado** | Tareas divisibles en subtareas independientes cuyo solapamiento aporta beneficio real superior al coste de coordinación | Antigravity define contratos y archivos exclusivos, crea un **Git worktree temporal** para Codex (`-s workspace-write`), ejecuta su propia subtarea en paralelo, recupera e integra localmente, valida el conjunto y consolida `docs/STATE.md`/`docs/DECISIONS.md`. |

- **Regla de cuotas:** si una suscripción alcanza su límite, continuar con la otra cuando sea viable; **nunca** conmutar a APIs facturables.
- **Prohibición de colisiones:** dos agentes jamás escriben sobre los mismos archivos al mismo tiempo; Codex no edita `docs/STATE.md` ni `docs/DECISIONS.md` durante tareas paralelas.

---

## 4. Validación Proporcional al Alcance

En cambios mixtos prevalece siempre el requisito más estricto (incluidos cambios generados por Codex o integrados desde worktrees):

| Alcance | Validación requerida |
| :--- | :--- |
| Solo lectura (`NONE`) | Ninguna |
| Documentación / memoria (`DOCS`) | Integridad documental, sin conflictos ni secretos (inline en hook) |
| Skills / reglas / CI (`SKILLS_CONFIG`) | JSON válido, frontmatter YAML de Skills, estructura CI (inline en hook) |
| Hooks y scripts QA (`HOOKS`) | `node scripts/test-stop-hook.js` (firma SHA-256 en `.qa/hook-test-report.json`) |
| Código funcional (`CODE`) | `npm run quality` (TS + ESLint + Vitest + Build SSG) |
| UI / páginas / CSS / E2E (`UI`) | `npm run quality:full` (+ Playwright en 6 viewports) |
| Pre-release | `npm run audit:release` + auditorías de dominio aplicables |

- **Límite de autocorrección:** máximo **3 ciclos automáticos** por sesión (contador persistente en `.qa/.session-state.json`). Al ciclo 3 fallido, registrar `BLOQUEADO` (nunca `APROBADO`) y detener.

---

## 5. Integración Operativa y Protocolo de Delegación a Codex CLI

### 5.1. Comandos Verificados en Windows / PowerShell
- **Ejecutable recomendado en Windows:** `codex.cmd` (evita bloqueo de `ExecutionPolicy` sobre `codex.ps1` sin alterar la configuración global).
- **Verificación de autenticación (obligatoria si hay duda):** `codex.cmd login status` debe confirmar `Logged in using ChatGPT`; comprobar además que `OPENAI_API_KEY` y `CODEX_API_KEY` no estén definidas antes de delegar. Si no puede garantizarse uso de ChatGPT, detener e informar bloqueo.
- **Análisis / Revisión (Modalidad B, solo lectura):**
  ```powershell
  $prompt | codex.cmd -a never exec -s read-only -C "C:\Users\USER\Desktop\PezCode" --ephemeral -o "$env:TEMP\codex-out.txt" -
  # o para diffs locales:
  codex.cmd -a never review --uncommitted
  ```
- **Escritura acotada en paralelo (Modalidad C, worktree temporal aislado):**
  ```powershell
  git worktree add --detach "$env:TEMP\pezcode-wt-task" HEAD
  $prompt | codex.cmd -a never exec -s workspace-write -C "$env:TEMP\pezcode-wt-task" --ephemeral -o "$env:TEMP\codex-out.txt" -
  # Tras recuperar, integrar y validar localmente:
  git worktree remove --force "$env:TEMP\pezcode-wt-task"
  ```

### 5.2. Reglas de Seguridad y Contención
1. **Flags no interactivos y sandbox seguro:** usar siempre `-a never` con `-s read-only` (análisis) o `-s workspace-write` (escritura acotada). **Prohibido** usar `danger-full-access` o `--dangerously-bypass-approvals-and-sandbox`.
2. **Contrato y Skills:** Codex lee `AGENTS.md` desde el directorio de trabajo; cuando aplique una Skill, indicar su ruta exacta (ej. `.agents/skills/security-review/SKILL.md`). No modificar `~/.codex/config.toml`.
3. **Límites por tarea:** máximo **2 invocaciones reales a Codex por tarea** (salvo autorización adicional), timeout explícito por proceso para evitar procesos huérfanos y cero reintentos infinitos.
4. **Prohibiciones para Codex:** no invocar a Antigravity, no iniciar otros agentes sin autorización del coordinador, no expandir el alcance unilateralmente, no ejecutar acciones externas (`push`, `merge`, red), no pedir decisiones técnicas rutinarias al usuario y no tocar archivos fuera de su lista permitida.
5. **Validación tras Codex:** Codex no dispara los hooks de Antigravity; tras integrar cualquier cambio suyo, Antigravity ejecuta obligatoriamente el Quality Gate proporcional correspondiente.

### 5.3. Plantilla Obligatoria de Solicitud a Codex
Toda delegación debe incluir:
- **Objetivo específico** y **Modalidad seleccionada (B o C)**.
- **Directorio de trabajo** (raíz o ruta exacta del worktree).
- **Archivos permitidos** y **Archivos prohibidos**.
- **Contexto mínimo necesario** (fragmentos/errores exactos, nunca historial completo) y **Skill aplicable** (ruta explícita si corresponde).
- **Criterios de aceptación**, **Restricciones de seguridad** y **Formato breve de entrega**.

---

## 6. Eficiencia de Recursos y Contexto

- Inicio de sesión obligatorio: leer solo `AGENTS.md` y `docs/STATE.md`; consultar `docs/DECISIONS.md` y `docs/PEZCODE_ARQUITECTURA.md` solo si aplica.
- Prohibido leer `docs/archive/` o JSONs voluminosos (`scripts/*-raw.json`, `fish-data-backup.json`) sin petición expresa.
- Cargar Skills bajo demanda, reutilizar resultados deterministas, resumir logs largos y no crear infraestructura externa ni informes redundantes.
