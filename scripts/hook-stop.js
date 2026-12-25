/**
 * Antigravity Stop Hook Handler
 * Enforces proportional quality verification before declaring any task finished:
 *   - Verifies active branch is not main (blocks stop if on main, capped at 3 retries)
 *   - Uses real differential snapshot detection (pure reads never trigger QA)
 *   - Proportional validation by scope:
 *       NONE          -> immediate allow (APROBADO)
 *       DOCS          -> inline documentary validation (no Playwright)
 *       SKILLS_CONFIG -> inline Skills, hooks.json, AGENTS.md & CI config validation (no Playwright)
 *       HOOKS         -> specific hook test suite validation (.qa/hook-test-report.json)
 *       CODE          -> Quality Gate STANDARD (.qa/quality-report.json, SHA-256 + <=24h)
 *       UI            -> Quality Gate FULL (.qa/quality-report.json, Playwright + SHA-256 + <=24h)
 *   - Persists retry counter in .qa/.session-state.json so max 3 cycles works even when runner omits executionNum
 *   - On reaching 3 cycles without passing, records BLOQUEADO (never APROBADO), clears session state, and allows stop
 */
const { execSync } = require('child_process');
const { resolveRootDir } = require('./code-state');
const {
  checkReportValidity,
  checkHookReportValidity,
  validateDocumentaryFiles,
  validateSkillsAndConfig,
  detectWorkScope,
  recordDeliveryStatus,
  clearSessionFiles,
  loadSessionState,
  saveSessionState,
  createFreshSessionState,
  extractSessionId,
  MAX_STOP_RETRIES,
} = require('./quality-gate-validator');

const ROOT_DIR = resolveRootDir();

let inputData = '';

process.stdin.setEncoding('utf8');
process.stdin.on('data', chunk => {
  inputData += chunk;
});

process.stdin.on('end', () => {
  let decision = 'allow';
  let reason = '';

  try {
    const payload = inputData.trim() ? JSON.parse(inputData) : {};
    const sessionId = extractSessionId(payload);
    const rawExecNum = Number(payload.executionNum || payload.execution_num || 0);
    const payloadExecNum = Number.isFinite(rawExecNum) && rawExecNum > 0 ? Math.floor(rawExecNum) : 0;

    let sessionState = loadSessionState({ rootDir: ROOT_DIR, sessionId });
    if (!sessionState) {
      sessionState = createFreshSessionState({ rootDir: ROOT_DIR, sessionId });
    }

    const handleFailure = ({ message, validationReason, scope, recommendedCommand, extra = {} }) => {
      const nextRetryCount = Math.max(payloadExecNum, (sessionState.retryCount || 0) + 1);

      if (nextRetryCount >= MAX_STOP_RETRIES) {
        recordDeliveryStatus(
          'BLOQUEADO',
          {
            reason: message,
            validationReason,
            executionNum: nextRetryCount,
            scope,
            ...extra,
          },
          { rootDir: ROOT_DIR }
        );
        // Clear session state so the next session never inherits exhausted retries
        clearSessionFiles({ rootDir: ROOT_DIR });
        console.error(
          `⛔ [ENTREGA BLOQUEADA] Se alcanzó el límite de ${MAX_STOP_RETRIES} ciclos sin superar la validación.`
        );
        console.error(`   Causa: ${message}`);
        console.error('   Estado final de entrega: BLOQUEADO (NO APROBADO).');
        process.stdout.write(JSON.stringify({ decision: 'allow' }));
        process.exit(0);
        return;
      }

      sessionState.retryCount = nextRetryCount;
      sessionState.lastRetryReason = message;
      saveSessionState(sessionState, { rootDir: ROOT_DIR });

      const actionHint = recommendedCommand
        ? `\nDebes ejecutar '${recommendedCommand}' para validar los cambios antes de concluir la tarea.`
        : '';
      decision = 'continue';
      reason = `CALIDAD BLOQUEADA [Ciclo ${nextRetryCount}/${MAX_STOP_RETRIES}]: ${message}${actionHint}`;
      process.stdout.write(JSON.stringify({ decision, reason }));
      process.exit(0);
    };

    // 1. Verify active branch (Never finish on main)
    let currentBranch = '';
    try {
      currentBranch = execSync('git rev-parse --abbrev-ref HEAD', {
        cwd: ROOT_DIR,
        encoding: 'utf8',
        stdio: ['pipe', 'pipe', 'ignore'],
      }).trim();
    } catch {
      // ignore
    }

    if (currentBranch === 'main' && !process.env.CI) {
      handleFailure({
        message:
          'BLOQUEO DE RAMA: Estás en la rama main. Queda terminantemente prohibido cerrar tareas directamente sobre main. Cambia a una rama de trabajo (feat/*, fix/*, chore/* o seo/*).',
        validationReason: 'FORBIDDEN_BRANCH_MAIN',
        scope: 'BRANCH',
        recommendedCommand: null,
        extra: { branch: 'main' },
      });
      return;
    }

    // 2. Detect proportional work scope
    const workScope = detectWorkScope({
      rootDir: ROOT_DIR,
      payload,
      touchedFiles: payload.touchedFiles,
      sessionId,
    });

    // 3. Pure read-only turn / zero net modifications
    if (workScope.scope === 'NONE') {
      recordDeliveryStatus(
        'APROBADO',
        {
          reason: 'Tarea sin modificaciones reales de archivos completada satisfactoriamente',
          scope: 'NONE',
          executionNum: Math.max(1, payloadExecNum || (sessionState.retryCount || 0) + 1),
        },
        { rootDir: ROOT_DIR }
      );
      clearSessionFiles({ rootDir: ROOT_DIR });
      process.stdout.write(JSON.stringify({ decision: 'allow' }));
      process.exit(0);
      return;
    }

    // 4. Documentary / memory only (DOCS) — lightweight inline check, no Playwright
    if (workScope.scope === 'DOCS') {
      const docCheck = validateDocumentaryFiles(workScope.modifiedFiles, { rootDir: ROOT_DIR });
      if (docCheck.valid) {
        recordDeliveryStatus(
          'APROBADO',
          {
            reason: docCheck.message,
            scope: 'DOCS',
            modifiedCount: workScope.modifiedFiles.length,
            executionNum: Math.max(1, payloadExecNum || (sessionState.retryCount || 0) + 1),
          },
          { rootDir: ROOT_DIR }
        );
        clearSessionFiles({ rootDir: ROOT_DIR });
        process.stdout.write(JSON.stringify({ decision: 'allow' }));
        process.exit(0);
        return;
      }
      handleFailure({
        message: docCheck.message,
        validationReason: 'DOCS_VALIDATION_FAILED',
        scope: 'DOCS',
        recommendedCommand: null,
      });
      return;
    }

    // 5. Skills, rules, and config (SKILLS_CONFIG) — structural validation, no Playwright
    if (workScope.scope === 'SKILLS_CONFIG') {
      const configCheck = validateSkillsAndConfig({
        rootDir: ROOT_DIR,
        files: workScope.modifiedFiles,
      });
      if (configCheck.valid) {
        recordDeliveryStatus(
          'APROBADO',
          {
            reason: configCheck.message,
            scope: 'SKILLS_CONFIG',
            modifiedCount: workScope.modifiedFiles.length,
            executionNum: Math.max(1, payloadExecNum || (sessionState.retryCount || 0) + 1),
          },
          { rootDir: ROOT_DIR }
        );
        clearSessionFiles({ rootDir: ROOT_DIR });
        process.stdout.write(JSON.stringify({ decision: 'allow' }));
        process.exit(0);
        return;
      }
      handleFailure({
        message: configCheck.message,
        validationReason: 'SKILLS_CONFIG_VALIDATION_FAILED',
        scope: 'SKILLS_CONFIG',
        recommendedCommand: null,
      });
      return;
    }

    // 6. Hook & QA infrastructure scripts (HOOKS) — requires fresh hook suite + config validation
    if (workScope.scope === 'HOOKS') {
      const configCheck = validateSkillsAndConfig({
        rootDir: ROOT_DIR,
        files: workScope.modifiedFiles,
      });
      if (!configCheck.valid) {
        handleFailure({
          message: configCheck.message,
          validationReason: 'SKILLS_CONFIG_VALIDATION_FAILED',
          scope: 'HOOKS',
          recommendedCommand: null,
        });
        return;
      }

      const hookValidation = checkHookReportValidity({ rootDir: ROOT_DIR });
      if (hookValidation.valid) {
        recordDeliveryStatus(
          'APROBADO',
          {
            reason: 'Pruebas específicas de hooks y configuración verificadas y vigentes',
            codeStateHash: hookValidation.currentCodeState.codeStateHash,
            mode: hookValidation.data.mode,
            scope: 'HOOKS',
            executionNum: Math.max(1, payloadExecNum || (sessionState.retryCount || 0) + 1),
          },
          { rootDir: ROOT_DIR }
        );
        clearSessionFiles({ rootDir: ROOT_DIR });
        process.stdout.write(JSON.stringify({ decision: 'allow' }));
        process.exit(0);
        return;
      }

      handleFailure({
        message: hookValidation.message,
        validationReason: hookValidation.reason,
        scope: 'HOOKS',
        recommendedCommand: 'node scripts/test-stop-hook.js',
        extra: {
          currentCodeStateHash: hookValidation.currentHash || null,
          reportHash: hookValidation.reportHash || null,
        },
      });
      return;
    }

    // 7. Functional code (CODE) or UI (UI) — strict cryptographic Quality Gate
    const requiredMode = workScope.scope === 'UI' ? 'FULL' : 'STANDARD';
    const validation = checkReportValidity({ rootDir: ROOT_DIR, requiredMode });

    if (validation.valid) {
      recordDeliveryStatus(
        'APROBADO',
        {
          reason: 'Quality Gate verificado y conforme con el estado del código',
          codeStateHash: validation.currentCodeState.codeStateHash,
          mode: validation.data.mode,
          scope: workScope.scope,
          executionNum: Math.max(1, payloadExecNum || (sessionState.retryCount || 0) + 1),
        },
        { rootDir: ROOT_DIR }
      );
      clearSessionFiles({ rootDir: ROOT_DIR });
      process.stdout.write(JSON.stringify({ decision: 'allow' }));
      process.exit(0);
      return;
    }

    handleFailure({
      message: validation.message,
      validationReason: validation.reason,
      scope: workScope.scope,
      recommendedCommand: workScope.recommendedCommand,
      extra: {
        currentCodeStateHash: validation.currentHash || null,
        reportHash: validation.reportHash || null,
      },
    });
    return;
  } catch (err) {
    console.error(`[Hook Stop Error] ${err.message}`);
    decision = 'allow';
  }

  const response = decision === 'continue' ? { decision, reason } : { decision: 'allow' };
  process.stdout.write(JSON.stringify(response));
  process.exit(0);
});
