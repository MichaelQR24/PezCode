/**
 * Release Readiness & Quality Gate Freshness Auditor
 * Verifies git branch isolation, clean diffs, and cryptographic validity of quality reports before release.
 */
const { spawnSync } = require('child_process');
const path = require('path');
const { checkReportValidity } = require('./quality-gate-validator');

const ROOT_DIR = path.resolve(__dirname, '..');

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
  const validation = checkReportValidity({
    allowCiQuickGen: !!process.env.CI,
    requiredMode: 'STANDARD',
  });
  if (!validation.valid) {
    return validation.message;
  }
  return null;
});

console.log('='.repeat(70));
console.log(` Resultado: ${passedAll ? '✔ AUDITORÍA DE PRE-RELEASE APROBADA' : '✖ PRE-RELEASE BLOQUEADO'}`);
console.log('='.repeat(70));

process.exit(passedAll ? 0 : 1);
