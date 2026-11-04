/**
 * Antigravity Stop Hook Handler
 * Enforces quality gate verification before declaring any task finished:
 *   - Verifies active branch is not main (blocks stop if on main)
 *   - Detects whether code was modified (skips tests for pure Q&A / docs)
 *   - Proportional validation: 'quality' for general code, 'quality:full' for UI
 *   - Validates cryptographic code state freshness & status PASSED
 *   - Caps auto-correction at 3 retries; if failing, terminates explicitly as BLOQUEADO (never APROBADO)
 *   - Emits valid decision object on stdout according to Antigravity Stop hook contract
 */
const { execSync } = require('child_process');
const path = require('path');
const {
  checkReportValidity,
  detectWorkScope,
  recordDeliveryStatus,
  clearSessionFiles,
} = require('./quality-gate-validator');

const ROOT_DIR = path.resolve(__dirname, '..');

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
    const executionNum = payload.executionNum || 1;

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
      if (executionNum >= 3) {
        recordDeliveryStatus('BLOQUEADO', {
          reason: 'Límite de reintentos alcanzado en rama main prohibida',
          executionNum,
          branch: 'main',
        });
        console.error('⛔ [ENTREGA BLOQUEADA] Se alcanzó el límite de reintentos en rama main. Estado final: BLOQUEADO.');
        process.stdout.write(JSON.stringify({ decision: 'allow' }));
        process.exit(0);
        return;
      }
      decision = 'continue';
      reason = 'BLOQUEO DE RAMA: Estás en la rama main. Queda terminantemente prohibido cerrar tareas directamente sobre main. Cambia a una rama de trabajo (feat/* o fix/*).';
      process.stdout.write(JSON.stringify({ decision, reason }));
      process.exit(0);
      return;
    }

    // 2. Detect work scope (Did the task modify code? Did it touch UI?)
    const workScope = detectWorkScope({ payload, touchedFiles: payload.touchedFiles });

    // 3. If no code was modified (e.g. read-only turn, question, documentation only)
    if (workScope.scope === 'NONE') {
      recordDeliveryStatus('APROBADO', {
        reason: 'Tarea sin modificaciones de código completada satisfactoriamente',
        scope: 'NONE',
        executionNum,
      });
      clearSessionFiles();
      process.stdout.write(JSON.stringify({ decision: 'allow' }));
      process.exit(0);
      return;
    }

    // 4. Code was modified: determine required verification level
    const requiredMode = workScope.scope === 'UI' ? 'FULL' : 'STANDARD';
    const validation = checkReportValidity({ requiredMode });

    if (validation.valid) {
      recordDeliveryStatus('APROBADO', {
        reason: 'Quality Gate verificado y conforme con el estado del código',
        codeStateHash: validation.currentCodeState.codeStateHash,
        mode: validation.data.mode,
        executionNum,
        scope: workScope.scope,
      });
      clearSessionFiles();
      process.stdout.write(JSON.stringify({ decision: 'allow' }));
      process.exit(0);
      return;
    }

    // 5. Validation failed (missing, expired, status failed, or hash mismatch)
    if (executionNum >= 3) {
      recordDeliveryStatus('BLOQUEADO', {
        reason: validation.message,
        validationReason: validation.reason,
        executionNum,
        scope: workScope.scope,
        currentCodeStateHash: validation.currentHash || null,
        reportHash: validation.reportHash || null,
      });
      console.error('⛔ [ENTREGA BLOQUEADA] Se alcanzó el límite de 3 reintentos sin superar el Quality Gate.');
      console.error(`   Causa: ${validation.message}`);
      console.error('   Estado final de entrega: BLOQUEADO (NO APROBADO).');
      process.stdout.write(JSON.stringify({ decision: 'allow' }));
      process.exit(0);
      return;
    }

    // Request continuation to execute the required quality command
    decision = 'continue';
    reason = `CALIDAD BLOQUEADA: ${validation.message}\n` +
      `Debes ejecutar '${workScope.recommendedCommand}' para validar los cambios antes de concluir la tarea.`;
  } catch (err) {
    console.error(`[Hook Stop Error] ${err.message}`);
    decision = 'allow';
  }

  const response = decision === 'continue' ? { decision, reason } : { decision: 'allow' };
  process.stdout.write(JSON.stringify(response));
  process.exit(0);
});
