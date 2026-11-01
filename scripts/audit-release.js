/**
 * Release Readiness & Quality Gate Freshness Auditor
 * Verifies git branch isolation, clean diffs, and cryptographic validity of quality reports before release.
 */
const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const { getCodeState } = require('./code-state');

const ROOT_DIR = path.resolve(__dirname, '..');
const REPORT_FILE = path.join(ROOT_DIR, '.qa', 'quality-report.json');

console.log('='.repeat(70));
console.log(' PEZCODE — AUDITORÍA DE PRE-RELEASE');
console.log('='.repeat(70));

let passedAll = true;

function check(name, fn) {
  try {
    const error = fn();
    if (error) {
      console.error(`✖ [FALLÓ] ${name}: ${error}`);
      passedAll = false;
    } else {
      console.log(`✔ [APROBADO] ${name}`);
    }
  } catch (err) {
    console.error(`✖ [ERROR] ${name}: ${err.message}`);
    passedAll = false;
  }
}

// 1. Verify active branch is not main
check('Aislamiento de rama (No trabajar directamente en main)', () => {
  const res = spawnSync('git', ['branch', '--show-current'], { cwd: ROOT_DIR, encoding: 'utf-8' });
  const rawBranch = res.stdout ? res.stdout.trim() : '';
  const branch = rawBranch || process.env.GITHUB_HEAD_REF || process.env.GITHUB_REF_NAME || '';
  if (branch === 'main' && !process.env.CI) {
    return 'La rama activa es main. Queda terminantemente prohibido desarrollar directamente en main.';
  }
  return null;
});

// 2. Check git diff --check
check('Integridad de formato en Git (git diff --check)', () => {
  const res = spawnSync('git', ['diff', '--check'], { cwd: ROOT_DIR, encoding: 'utf-8' });
  if (res.status !== 0) {
    return `git diff --check detectó problemas de espacios en blanco:\n${res.stdout || res.stderr}`;
  }
  return null;
});

// 3. Cryptographic Freshness and Validity of Quality Gate report
check('Vigencia y autenticidad del Quality Gate (.qa/quality-report.json)', () => {
  if (!fs.existsSync(REPORT_FILE)) {
    if (process.env.CI) {
      console.log('ℹ [CI DETECTADO] Generando registro de Quality Gate para verificación de release...');
      const gen = spawnSync('node', [path.join(ROOT_DIR, 'scripts', 'quality-gate.js'), '--quick'], {
        cwd: ROOT_DIR,
        encoding: 'utf-8',
        env: process.env,
      });
      if (gen.status !== 0) {
        return `Fallo al validar Quality Gate en CI: ${gen.stderr || gen.stdout}`;
      }
    } else {
      return 'No se encontró el reporte de calidad .qa/quality-report.json. Ejecuta npm run quality antes de preparar el release.';
    }
  }

  let data;
  try {
    data = JSON.parse(fs.readFileSync(REPORT_FILE, 'utf-8'));
  } catch (e) {
    return `El archivo de reporte está corrupto o malformado: ${e.message}`;
  }

  // Verify status
  if (data.status !== 'PASSED') {
    return `El último Quality Gate registrado terminó en estado ${data.status}. Debe estar en PASSED.`;
  }

  // Verify mode is not quick unless running in ephemeral CI verification
  if (data.mode && data.mode.includes('QUICK') && !process.env.CI) {
    return `El reporte actual proviene de modo QUICK (${data.mode}). Para release se requiere compilación estática (modo STANDARD o FULL).`;
  }

  // Verify age (must be within 24 hours)
  if (!data.timestamp) {
    return 'El reporte no contiene timestamp de ejecución.';
  }
  const reportAgeMs = Date.now() - new Date(data.timestamp).getTime();
  if (reportAgeMs > 24 * 60 * 60 * 1000) {
    return `El reporte ha expirado (${(reportAgeMs / (3600 * 1000)).toFixed(1)} horas de antigüedad). Máximo permitido: 24 horas.`;
  }

  // Verify cryptographic fingerprint match against current working tree
  const currentCodeState = getCodeState();
  if (!data.codeState || !data.codeState.codeStateHash) {
    return 'El reporte carece de firma de estado de código (codeStateHash). Regenera el reporte con scripts/quality-gate.js.';
  }

  if (data.codeState.codeStateHash !== currentCodeState.codeStateHash) {
    return `Reporte OBSOLETO: El código o working tree ha cambiado desde la última validación.\n` +
      `  Hash en reporte: ${data.codeState.codeStateHash.slice(0, 16)}...\n` +
      `  Hash actual:     ${currentCodeState.codeStateHash.slice(0, 16)}...\n` +
      `  Ejecuta nuevamente npm run quality para revalidar el estado actual del código.`;
  }

  if (data.codeState.branch !== currentCodeState.branch && !process.env.CI) {
    return `Discrepancia de rama: El reporte fue generado en '${data.codeState.branch}' pero estás en '${currentCodeState.branch}'.`;
  }

  return null;
});

console.log('='.repeat(70));
console.log(` Resultado: ${passedAll ? '✔ AUDITORÍA DE PRE-RELEASE APROBADA' : '✖ PRE-RELEASE BLOQUEADO'}`);
console.log('='.repeat(70));

process.exit(passedAll ? 0 : 1);
