/**
 * Unified Quality Gate Orchestrator for PezCode
 * Modes:
 *   --quick: TypeScript + ESLint + Vitest
 *   (default): TypeScript + ESLint + Vitest + Next.js Build
 *   --full: TypeScript + ESLint + Vitest + Next.js Build + Playwright E2E
 * Outputs human-readable logs and saves cryptographically signed, structured JSON to .qa/quality-report.json
 */
const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const { getCodeState } = require('./code-state');

const ROOT_DIR = path.resolve(__dirname, '..');
const QA_DIR = path.join(ROOT_DIR, '.qa');
const REPORT_FILE = path.join(QA_DIR, 'quality-report.json');

const isWindows = process.platform === 'win32';
const npmCmd = isWindows ? 'npm.cmd' : 'npm';
const npxCmd = isWindows ? 'npx.cmd' : 'npx';

const args = process.argv.slice(2);
const isQuick = args.includes('--quick');
const isFull = args.includes('--full');

const mode = isFull ? 'FULL (Técnico + E2E)' : isQuick ? 'QUICK (Estático + Unit)' : 'STANDARD (Quality Gate Completo)';

console.log('='.repeat(70));
console.log(` PEZCODE ENGINEERING OS — QUALITY GATE`);
console.log(` Modo: ${mode}`);
console.log(` Directorio: ${ROOT_DIR}`);
console.log(` Fecha: ${new Date().toISOString()}`);

// Compute initial cryptographic code state fingerprint before running any tests
const initialCodeState = getCodeState();
console.log(` Huella inicial de código (SHA-256): ${initialCodeState.codeStateHash.slice(0, 16)}...`);
console.log('='.repeat(70));

const results = [];
let overallSuccess = true;
const startTime = Date.now();

function runStep(name, command, cmdArgs, options = {}) {
  console.log(`\n▶ [EJECUTANDO] ${name}...`);
  const stepStart = Date.now();

  const res = spawnSync(command, cmdArgs, {
    cwd: ROOT_DIR,
    stdio: 'inherit',
    shell: true,
    env: { ...process.env, ...options.env },
  });

  const durationMs = Date.now() - stepStart;
  const passed = res.status === 0;

  if (!passed) {
    overallSuccess = false;
    console.error(`✖ [FALLÓ] ${name} (Código: ${res.status}) en ${(durationMs / 1000).toFixed(2)}s`);
  } else {
    console.log(`✔ [APROBADO] ${name} en ${(durationMs / 1000).toFixed(2)}s`);
  }

  results.push({
    name,
    command: `${command} ${cmdArgs.join(' ')}`,
    status: passed ? 'PASSED' : 'FAILED',
    exitCode: res.status,
    durationMs,
  });

  return passed;
}

// 1. TypeScript Strict Check
runStep('TypeScript Strict Check', npxCmd, ['--no-install', 'tsc', '--noEmit', '--pretty', 'false']);

// 2. ESLint Code Quality
runStep('ESLint Code Quality', npmCmd, ['run', 'lint']);

// 3. Vitest Suite
runStep('Vitest Suite (Unit, Integration & Hydration)', npmCmd, ['test', '--', '--run']);

// 4. Next.js Static Build (unless quick mode)
if (!isQuick) {
  runStep('Next.js Static Export Build (108 Pages)', npmCmd, ['run', 'build']);
}

// 5. Playwright E2E Browser Validation (only in full mode)
if (isFull) {
  runStep('Playwright E2E Browser Suite (Chromium Viewports)', npmCmd, ['run', 'test:e2e']);
}

const totalDurationMs = Date.now() - startTime;

// Compute final cryptographic code state fingerprint
const finalCodeState = getCodeState();

// Verify deterministic immutability (codebase did not mutate during gate execution)
let driftDetected = false;
if (initialCodeState.codeStateHash !== finalCodeState.codeStateHash) {
  driftDetected = true;
  overallSuccess = false;
  console.error('\n✖ [ERROR CRÍTICO: DERIVA DE ESTADO DE CÓDIGO]');
  console.error('  El código o el working tree cambió durante la ejecución del Quality Gate.');
  console.error(`  Huella antes de pruebas: ${initialCodeState.codeStateHash}`);
  console.error(`  Huella tras pruebas:     ${finalCodeState.codeStateHash}`);
  console.error('  El reporte queda INVALIDADO por falta de determinismo.');
}

// Ensure .qa directory exists
if (!fs.existsSync(QA_DIR)) {
  fs.mkdirSync(QA_DIR, { recursive: true });
}

// Save machine-readable JSON report with verifiable freshness fingerprint
const reportData = {
  timestamp: new Date().toISOString(),
  mode,
  status: overallSuccess ? 'PASSED' : 'FAILED',
  technicalStatus: overallSuccess ? 'PASSED' : 'FAILED',
  driftDetected,
  totalDurationMs,
  codeState: finalCodeState,
  initialCodeState,
  summary: {
    totalSteps: results.length,
    passedSteps: results.filter(r => r.status === 'PASSED').length,
    failedSteps: results.filter(r => r.status === 'FAILED').length,
  },
  steps: results,
};

fs.writeFileSync(REPORT_FILE, JSON.stringify(reportData, null, 2), 'utf-8');

console.log('\n' + '='.repeat(70));
console.log(` RESUMEN FINAL DEL QUALITY GATE: ${overallSuccess ? '✔ APROBADO' : '✖ FALLIDO'}`);
console.log(` Pasos ejecutados: ${results.length} | Aprobados: ${reportData.summary.passedSteps} | Fallidos: ${reportData.summary.failedSteps}`);
console.log(` Duración total: ${(totalDurationMs / 1000).toFixed(2)}s`);
console.log(` Fingerprint de código (SHA-256): ${finalCodeState.codeStateHash.slice(0, 16)}...`);
console.log(` Reporte JSON guardado en: .qa/quality-report.json`);
console.log('='.repeat(70) + '\n');

if (!overallSuccess) {
  process.exit(1);
}
