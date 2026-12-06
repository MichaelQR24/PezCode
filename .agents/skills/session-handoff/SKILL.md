---
name: session-handoff
description: >-
  Updates project persistent memory (docs/STATE.md and docs/DECISIONS.md), records actually
  executed validations, open blockers, and next actions, and produces a compact handoff summary
  for continuity across Antigravity, Codex CLI, and ChatGPT Plus.
  Use at the end of any meaningful task, phase, or before switching agents/sessions.
---

# Session Handoff Skill — PezCode

## Propósito y Cuándo Usar
Activar al concluir cualquier tarea significativa o cambio de fase para garantizar continuidad inmediata entre **Antigravity**, **Codex CLI** y **ChatGPT Plus** sin consumir tokens releyendo historiales largos.

> **Nota permanente:** la actualización de memoria es obligatoria por regla directa en `AGENTS.md`, incluso si el agente no carga explícitamente esta Skill. En tareas paralelas (Modalidad C con Codex), **solo Antigravity** consolida `docs/STATE.md` y `docs/DECISIONS.md` tras integrar y validar los resultados.

## Checklist Obligatorio de Cierre

1. **Actualizar `docs/STATE.md` (máx. 100–150 líneas):**
   - Fecha real de actualización (`YYYY-MM-DD`).
   - Rama activa y último commit verificado (nunca registrar commits futuros ni inventar hashes).
   - Última fase o tarea completada.
   - Validaciones **realmente ejecutadas** en la sesión (distinguiendo entre pruebas vigentes y resultados históricos/expirados).
   - Estado de plataformas externas separando lo verificado en código de lo pendiente en vivo (AdSense, Search Console, Supabase, Cloudinary).
   - Pendientes inmediatos, bloqueos reales y siguiente acción recomendada.
2. **Actualizar `docs/DECISIONS.md` (solo si hubo decisiones nuevas):**
   - Registrar únicamente decisiones arquitectónicas, de seguridad o de proceso nuevas con: Decisión, Motivo, Fecha y Restricciones.
3. **Verificar higiene y seguridad:**
   - Cero credenciales, tokens, claves API ni variables sensibles.
   - Cero archivos duplicados o informes extensos redundantes en la raíz del repositorio.
   - Comprobar `git status --short` y `git diff --stat` para confirmar preservación del código fuera de alcance.
4. **Entregar resumen compacto de traspaso:**
   - Dictamen (`GO` / `CONDITIONAL GO` / `NO-GO`), rama/estado Git, cambios clave, pruebas ejecutadas, bloqueos y próxima acción lista para copiar a ChatGPT o retomar en otra sesión.
