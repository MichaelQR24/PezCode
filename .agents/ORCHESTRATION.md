# PezCode Engineering OS — Orquestación Adaptativa y Protocolo Antigravity + Codex

## 1. Flujo de Ejecución Adaptativo

El flujo de PezCode se adapta al tamaño y riesgo real de cada tarea. Una tarea sencilla se ejecuta directamente en **Antigravity** sin crear múltiples roles artificiales ni abrir subagentes innecesarios.

```mermaid
flowchart TD
    A["1. Recuperar Memoria (AGENTS.md + docs/STATE.md)"] --> B["2. Interpretar Objetivo"]
    B --> C["3. Determinar Alcance y Riesgo"]
    C --> D["4. Implementar (Rama Dedicada)"]
    D --> E["5. Validar Proporcionalmente"]
    E --> F{"¿Falla la validación?"}
    F -- "SÍ (Máx. 3 ciclos)" --> G["6. Corregir Causa Raíz"]
    G --> E
    F -- "NO" --> H["7. Actualizar Memoria (STATE.md / DECISIONS.md)"]
    H --> I["8. Entregar Resumen Compacto"]
```

### Reglas de Coordinación Interna
- **Desarrollo principal:** Antigravity ejecuta directamente lectura, edición, terminal, pruebas y cierre.
- **Subagentes:** usar solo cuando aporten valor concreto (p. ej. exploración amplia aislada o QA visual en navegador).
- **Prohibición de colisiones:** nunca ejecutar agentes paralelos escribiendo sobre los mismos archivos.
- **Límite de autocorrección:** máximo **3 ciclos automáticos** por sesión (controlados con contador persistente en `.qa/.session-state.json` por `scripts/hook-stop.js`). Si el fallo persiste en el ciclo 3, detener el flujo y entregar estado **`BLOQUEADO`** (nunca `APROBADO`).

---

## 2. Matriz de Autonomía

| Autonomía autorizada (sin pedir permiso repetitivo) | Requiere autorización explícita del usuario |
| :--- | :--- |
| Leer archivos y buscar en el repositorio | `git push`, `git merge` y despliegues |
| Editar archivos dentro del alcance asignado | Cambios en producción o en rama `main` |
| Ejecutar comandos locales seguros y pruebas pertinentes | Operaciones destructivas (`reset --hard`, borrar ramas/archivos históricos) |
| Corregir errores detectados (máx. 3 ciclos) | Cambios globales del equipo (`~/.codex`, Node global, permisos) |
| Crear ramas locales dedicadas (`feat/*`, `fix/*`, `chore/*`, `seo/*`, `perf/*`) | Migraciones remotas en Supabase / cambios en RLS |
| Actualizar `docs/STATE.md` y `docs/DECISIONS.md` | Cambios sensibles de seguridad o exposición de variables |
| Crear commits locales selectivos tras superar validaciones | Instalación de dependencias, servidores MCP o cualquier gasto |

---

## 3. Validación Proporcional al Alcance

En cambios mixtos se aplica siempre el control **más estricto**:

| Alcance | Validación requerida |
| :--- | :--- |
| Solo lectura (`NONE`) | Ninguna |
| Documentación / memoria (`DOCS`) | Integridad documental, sin conflictos ni secretos (inline en hook) |
| Skills / reglas / CI (`SKILLS_CONFIG`) | JSON válido, frontmatter YAML de Skills, estructura CI (inline en hook) |
| Hooks y scripts QA (`HOOKS`) | `node scripts/test-stop-hook.js` (firma SHA-256 en `.qa/hook-test-report.json`) |
| Código funcional (`CODE`) | `npm run quality` (TS + ESLint + Vitest + Build SSG) |
| UI / páginas / CSS / E2E (`UI`) | `npm run quality:full` (+ Playwright en 6 viewports) |
| Pre-release | `npm run audit:release` + auditorías de dominio aplicables |

---

## 4. Protocolo de Delegación a Codex CLI (Especialista Bajo Demanda)

**Antigravity** sigue siendo el desarrollador principal y el único responsable de la integración y validación final. **Codex CLI** (`codex-cli 0.174.0`, autenticación verificada `auth_mode: chatgpt`) actúa únicamente como especialista bajo demanda.

### 4.1. Cuándo delegar a Codex
Solo ante necesidad técnica concreta:
- Errores complejos o regresiones difíciles.
- Bloqueos técnicos tras diagnóstico inicial.
- Decisiones de arquitectura especializada o concurrencia.
- TypeScript estricto complejo.
- Revisiones focalizadas de diffs importantes o segunda opinión técnica justificada.

### 4.2. Reglas de Seguridad, Cuota y Sandbox
1. **Contrato compartido:** Codex reutiliza `AGENTS.md` en la raíz del proyecto. No crear copias duplicadas ni modificar `~/.codex/config.toml`.
2. **Skills por ruta explícita:** no asumir auto-descubrimiento de `.agents/skills/` por Codex; cuando una Skill aplique, indicar su ruta exacta (ej. `.agents/skills/security-review/SKILL.md`).
3. **Solo lectura por defecto:** iniciar siempre en modo solo lectura no interactivo:
   - Consulta/diagnóstico: `codex exec -s read-only -C . --ephemeral "<brief>"`
   - Revisión de diff: `codex review --uncommitted` (o `--base main`)
4. **Edición excepcional:** solo permitir `-s workspace-write` cuando la tarea lo justifique, el sandbox lo permita y **no existan ediciones simultáneas** de Antigravity. Tras cualquier edición de Codex, Antigravity ejecuta obligatoriamente el Quality Gate correspondiente (Codex no dispara los hooks de Antigravity).
5. **Límite de invocaciones:** máximo **2 invocaciones a Codex por tarea**, salvo autorización adicional del usuario.
6. **Cero recursión y cero infraestructura extra:** prohibido que Codex invoque a Antigravity; prohibido construir orquestadores externos, servidores o dashboards intermedios.
7. **Cero gasto facturable:** usar exclusivamente la suscripción `chatgpt`. Prohibido recurrir a `OPENAI_API_KEY` facturable como respaldo; si el acceso por suscripción no puede garantizarse, **no ejecutar la delegación e informar del bloqueo**.

### 4.3. Plantilla Mínima de Delegación
Todo encargo a Codex debe incluir brevemente:
- **Objetivo específico:** qué resolver o revisar.
- **Motivo de delegación:** por qué requiere segunda opinión o especialista.
- **Archivos relevantes:** rutas exactas (evitar escaneo completo).
- **Restricciones:** `AGENTS.md`, solo lectura / alcance acotado.
- **Fragmentos de contexto:** error exacto o diff puntual (no la conversación completa).
- **Criterios de aceptación:** qué constituye una respuesta válida.
- **Formato de respuesta:** diagnóstico breve y accionable (máx. 15–25 líneas).

---

## 5. Eficiencia de Contexto y Tokens (Reglas Permanentes)

- Leer `AGENTS.md` y `docs/STATE.md` al iniciar sesión; consultar `docs/DECISIONS.md` y `docs/PEZCODE_ARQUITECTURA.md` solo si aplica.
- No escanear todo el repositorio ni leer `docs/archive/` o JSONs voluminosos (`scripts/*-raw.json`, `fish-data-backup.json`) sin necesidad directa.
- Cargar Skills bajo demanda; usar búsquedas selectivas y lectura por rangos.
- No repetir comandos que ya aportaron evidencia suficiente ni correr auditorías generales por rutina.
- Resumir salidas largas de terminal, no reenviar historiales completos a subagentes/Codex y no producir informes redundantes.
- Detenerse ante bloqueos reales respetando las cuotas de suscripción vigentes (presupuesto adicional S/ 0).
