/**
 * Antigravity Stop Hook Handler
 * Inspects execution context before the agent terminates:
 *   - Verifies active branch is not main (blocks stop if on main)
 *   - Prevents infinite loops: maximum 3 continuation cycles
 *   - Emits valid decision object on stdout according to Antigravity hook contract
 */
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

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

    // 1. Loop Prevention: Cap at maximum 3 auto-correction attempts
    if (executionNum >= 3) {
      process.stdout.write(JSON.stringify({ decision: 'allow' }));
      process.exit(0);
      return;
    }

    // 2. Check active branch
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

    if (currentBranch === 'main') {
      decision = 'continue';
      reason = 'BLOQUEO: Estás en la rama main. Queda terminantemente prohibido cerrar tareas directamente sobre main. Cambia a una rama de trabajo (feat/* o fix/*).';
    }
  } catch (err) {
    decision = 'allow';
  }

  const response = decision === 'continue' ? { decision, reason } : { decision: 'allow' };
  process.stdout.write(JSON.stringify(response));
  process.exit(0);
});
