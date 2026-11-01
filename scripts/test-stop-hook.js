/**
 * Test Suite for Antigravity Stop Hook Delivery Control
 * Validates that Stop hook accurately enforces quality gates, detects scope,
 * respects the 3-retry limit, and strictly marks failures as BLOQUEADO.
 */
const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const { getCodeState } = require('./code-state');
const {
  REPORT_FILE,
  DELIVERY_STATUS_FILE,
  SESSION_FILE,
  getDeliveryStatus,
} = require('./quality-gate-validator');

const ROOT_DIR = path.resolve(__dirname, '..');
const HOOK_SCRIPT = path.join(ROOT_DIR, 'scripts', 'hook-stop.js');
const BACKUP_REPORT = path.join(ROOT_DIR, '.qa', 'quality-report.json.test-backup');

console.log('='.repeat(70));
console.log(' PEZCODE ENGINEERING OS — SUITE DE PRUEBAS DEL HOOK STOP');
console.log('='.repeat(70));

let passedCount = 0;
let totalCount = 0;

function assert(condition, message) {
  totalCount++;
  if (condition) {
    console.log(`  ✔ [APROBADO] ${message}`);
    passedCount++;
  } else {
    console.error(`  ✖ [FALLÓ] ${message}`);
  }
}

function runStopHook(payload = {}) {
  const input = JSON.stringify(payload);
  const res = spawnSync('node', [HOOK_SCRIPT], {
    cwd: ROOT_DIR,
    encoding: 'utf8',
    input,
    env: { ...process.env, CI: 'true' }, // CI=true avoids branch restriction during testing
  });

  let output = {};
  try {
    output = JSON.parse(res.stdout.trim());
  } catch (err) {
    output = { raw: res.stdout, error: err.message };
  }
  return { ...res, parsed: output, delivery: getDeliveryStatus() };
}

// Backup real report if exists
let hadRealReport = false;
if (fs.existsSync(REPORT_FILE)) {
  fs.copyFileSync(REPORT_FILE, BACKUP_REPORT);
  hadRealReport = true;
}

try {
  const currentCodeState = getCodeState();

  // -------------------------------------------------------------------------
  console.log('\n[Ensayo 1/8] Tarea de consulta sin modificaciones de código (scope: NONE)...');
  // -------------------------------------------------------------------------
  if (fs.existsSync(SESSION_FILE)) fs.unlinkSync(SESSION_FILE);
  if (fs.existsSync(DELIVERY_STATUS_FILE)) fs.unlinkSync(DELIVERY_STATUS_FILE);
  if (fs.existsSync(REPORT_FILE)) fs.unlinkSync(REPORT_FILE);

  const res1 = runStopHook({ executionNum: 1, touchedFiles: [] });
  assert(res1.parsed.decision === 'allow', 'Hook retorna decision: "allow" para tareas de solo lectura');
  assert(res1.delivery && res1.delivery.status === 'APROBADO', 'Estado de entrega registrado como APROBADO');
  assert(res1.delivery && res1.delivery.scope === 'NONE', 'Ámbito registrado como NONE');

  // -------------------------------------------------------------------------
  console.log('\n[Ensayo 2/8] Reporte inexistente con modificaciones en código general...');
  // -------------------------------------------------------------------------
  if (fs.existsSync(REPORT_FILE)) fs.unlinkSync(REPORT_FILE);

  const res2 = runStopHook({ executionNum: 1, touchedFiles: ['lib/fishService.ts'] });
  assert(res2.parsed.decision === 'continue', 'Hook bloquea finalización retornando decision: "continue"');
  assert(res2.parsed.reason && res2.parsed.reason.includes('npm run quality'), 'Solicita ejecutar "npm run quality" proporcionalmente');
  assert(res2.parsed.reason && res2.parsed.reason.includes('No se encontró el reporte'), 'Informa ausencia del reporte');

  // -------------------------------------------------------------------------
  console.log('\n[Ensayo 3/8] Reporte inexistente con modificaciones en UI/interfaces...');
  // -------------------------------------------------------------------------
  if (fs.existsSync(REPORT_FILE)) fs.unlinkSync(REPORT_FILE);

  const res3 = runStopHook({
    executionNum: 1,
    touchedFiles: ['app/atlas/[fishId]/v2/components/BettaSetupChecklist.tsx'],
  });
  assert(res3.parsed.decision === 'continue', 'Hook bloquea finalización con decision: "continue"');
  assert(res3.parsed.reason && res3.parsed.reason.includes('npm run quality:full'), 'Solicita proporcionalmente "npm run quality:full" para cambios de UI');

  // -------------------------------------------------------------------------
  console.log('\n[Ensayo 4/8] Reporte expirado (> 24 horas de antigüedad)...');
  // -------------------------------------------------------------------------
  const expiredReport = {
    timestamp: new Date(Date.now() - 25 * 60 * 60 * 1000).toISOString(),
    mode: 'STANDARD',
    status: 'PASSED',
    codeState: {
      baseCommit: currentCodeState.baseCommit,
      branch: currentCodeState.branch,
      codeStateHash: currentCodeState.codeStateHash,
    },
  };
  fs.writeFileSync(REPORT_FILE, JSON.stringify(expiredReport, null, 2));

  const res4 = runStopHook({ executionNum: 1, touchedFiles: ['lib/calculatorUtils.ts'] });
  assert(res4.parsed.decision === 'continue', 'Hook rechaza reporte expirado con decision: "continue"');
  assert(res4.parsed.reason && res4.parsed.reason.includes('expirado'), 'Razón indica expiración temporal del reporte');

  // -------------------------------------------------------------------------
  console.log('\n[Ensayo 5/8] Reporte con firma criptográfica manipulada u obsoleta (hash mismatch)...');
  // -------------------------------------------------------------------------
  const tamperedReport = {
    timestamp: new Date().toISOString(),
    mode: 'STANDARD',
    status: 'PASSED',
    codeState: {
      baseCommit: currentCodeState.baseCommit,
      branch: currentCodeState.branch,
      codeStateHash: 'fake-tampered-hash-00000000000000000000000000000000000000000000000000',
    },
  };
  fs.writeFileSync(REPORT_FILE, JSON.stringify(tamperedReport, null, 2));

  const res5 = runStopHook({ executionNum: 1, touchedFiles: ['lib/calculatorUtils.ts'] });
  assert(res5.parsed.decision === 'continue', 'Hook rechaza discrepancia de hash con decision: "continue"');
  assert(res5.parsed.reason && res5.parsed.reason.includes('OBSOLETO'), 'Razón identifica reporte obsoleto por mutación de código');

  // -------------------------------------------------------------------------
  console.log('\n[Ensayo 6/8] Reporte con estado fallido (status: FAILED)...');
  // -------------------------------------------------------------------------
  const failedReport = {
    timestamp: new Date().toISOString(),
    mode: 'STANDARD',
    status: 'FAILED',
    codeState: {
      baseCommit: currentCodeState.baseCommit,
      branch: currentCodeState.branch,
      codeStateHash: currentCodeState.codeStateHash,
    },
  };
  fs.writeFileSync(REPORT_FILE, JSON.stringify(failedReport, null, 2));

  const res6 = runStopHook({ executionNum: 1, touchedFiles: ['lib/calculatorUtils.ts'] });
  assert(res6.parsed.decision === 'continue', 'Hook rechaza reporte con status: FAILED');
  assert(res6.parsed.reason && res6.parsed.reason.includes('FAILED'), 'Razón notifica el estado fallido del Quality Gate');

  // -------------------------------------------------------------------------
  console.log('\n[Ensayo 7/8] Reporte válido, fresco y con hash idéntico al working tree...');
  // -------------------------------------------------------------------------
  const validReport = {
    timestamp: new Date().toISOString(),
    mode: 'STANDARD (Quality Gate Completo)',
    status: 'PASSED',
    codeState: {
      baseCommit: currentCodeState.baseCommit,
      branch: currentCodeState.branch,
      codeStateHash: currentCodeState.codeStateHash,
    },
  };
  fs.writeFileSync(REPORT_FILE, JSON.stringify(validReport, null, 2));

  const res7 = runStopHook({ executionNum: 1, touchedFiles: ['lib/calculatorUtils.ts'] });
  assert(res7.parsed.decision === 'allow', 'Hook aprueba finalización con decision: "allow"');
  assert(res7.delivery && res7.delivery.status === 'APROBADO', 'Estado final registrado como APROBADO');
  assert(res7.delivery && res7.delivery.codeStateHash === currentCodeState.codeStateHash, 'Registra hash verificado en delivery-status.json');

  // -------------------------------------------------------------------------
  console.log('\n[Ensayo 8/11] Agotamiento de 3 reintentos con calidad persistente fallida...');
  // -------------------------------------------------------------------------
  if (fs.existsSync(REPORT_FILE)) fs.unlinkSync(REPORT_FILE);

  const res8 = runStopHook({ executionNum: 3, touchedFiles: ['lib/calculatorUtils.ts'] });
  assert(res8.parsed.decision === 'allow', 'Hook permite cerrar ciclo de ejecución en reintento 3 para evitar bucle infinito');
  assert(res8.delivery && res8.delivery.deliveryStatus === 'BLOQUEADO', 'ESTADO CRÍTICO: deliveryStatus registrado explícitamente como BLOQUEADO');
  assert(res8.delivery && res8.delivery.executionNum === 3, 'Registra número de reintentos agotados (3)');

  // -------------------------------------------------------------------------
  console.log('\n[Ensayo 9/11] Reporte con status: APPROVED aceptado y separado de deliveryStatus...');
  // -------------------------------------------------------------------------
  const approvedLegacyReport = {
    timestamp: new Date().toISOString(),
    mode: 'STANDARD (Quality Gate Completo)',
    status: 'APPROVED',
    codeState: {
      baseCommit: currentCodeState.baseCommit,
      branch: currentCodeState.branch,
      codeStateHash: currentCodeState.codeStateHash,
    },
  };
  fs.writeFileSync(REPORT_FILE, JSON.stringify(approvedLegacyReport, null, 2));

  const res9 = runStopHook({ executionNum: 1, touchedFiles: ['lib/calculatorUtils.ts'] });
  assert(res9.parsed.decision === 'allow', 'Hook acepta status: APPROVED en quality-report.json por interoperabilidad');
  assert(res9.delivery && res9.delivery.deliveryStatus === 'APROBADO', 'deliveryStatus formal de entrega se mantiene como APROBADO');

  // -------------------------------------------------------------------------
  console.log('\n[Ensayo 10/11] Rechazo por alcance insuficiente (cambios UI con reporte STANDARD en vez de FULL)...');
  // -------------------------------------------------------------------------
  const standardReportForUi = {
    timestamp: new Date().toISOString(),
    mode: 'STANDARD',
    status: 'PASSED',
    codeState: {
      baseCommit: currentCodeState.baseCommit,
      branch: currentCodeState.branch,
      codeStateHash: currentCodeState.codeStateHash,
    },
  };
  fs.writeFileSync(REPORT_FILE, JSON.stringify(standardReportForUi, null, 2));

  const res10 = runStopHook({
    executionNum: 1,
    touchedFiles: ['components/BettaHero.tsx'],
  });
  assert(res10.parsed.decision === 'continue', 'Hook rechaza reporte STANDARD si se modificaron componentes de UI');
  assert(res10.parsed.reason && res10.parsed.reason.includes('quality:full'), 'Solicita modo FULL (npm run quality:full)');

  // -------------------------------------------------------------------------
  console.log('\n[Ensayo 11/11] Detección de modificaciones reales originadas en terminal...');
  // -------------------------------------------------------------------------
  // Simular archivo temporal creado por un comando de consola
  const terminalTempFile = path.join(ROOT_DIR, 'lib', '_terminal_test_probe.ts');
  try {
    fs.writeFileSync(terminalTempFile, '// Probe file from terminal\nexport const probe = 1;\n', 'utf8');
    const { detectWorkScope } = require('./quality-gate-validator');
    // detectWorkScope sin options.touchedFiles debe inspeccionar git status --porcelain
    const terminalScope = detectWorkScope({});
    assert(terminalScope.codeFiles.some(f => f.includes('_terminal_test_probe')), 'detectWorkScope detecta archivo creado en terminal vía git status');
    assert(terminalScope.scope === 'CODE' || terminalScope.scope === 'UI', 'Clasifica el alcance del archivo o del working tree');
    assert(terminalScope.recommendedCommand && terminalScope.recommendedCommand.startsWith('npm run quality'), 'Recomienda comando proporcional según tipo de archivo');
  } finally {
    if (fs.existsSync(terminalTempFile)) fs.unlinkSync(terminalTempFile);
  }

} finally {
  // Cleanup test artifacts and restore real quality report
  if (fs.existsSync(SESSION_FILE)) fs.unlinkSync(SESSION_FILE);
  if (hadRealReport && fs.existsSync(BACKUP_REPORT)) {
    fs.copyFileSync(BACKUP_REPORT, REPORT_FILE);
    fs.unlinkSync(BACKUP_REPORT);
  }
}

console.log('='.repeat(70));
console.log(` RESULTADO: ${passedCount}/${totalCount} ASERCIONES APROBADAS`);
console.log('='.repeat(70));

process.exit(passedCount === totalCount ? 0 : 1);
