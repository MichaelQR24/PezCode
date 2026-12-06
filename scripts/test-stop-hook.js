/**
 * Comprehensive Test Suite for Antigravity PostToolUse & Stop Hooks (Phase 22)
 * Uses an isolated temporary Git fixture repository (os.tmpdir) so ZERO real application files
 * are ever mutated or injected with defects during testing.
 *
 * Covers all 10 mandatory controls:
 *   1. Read-only tool (read_file with args.Path) never registers a modification
 *   2. Real edits activate proportional controls (CODE, UI, mixed -> strictest wins)
 *   3. Terminal mutations (create, edit, delete, rename, git commit) never evade control
 *   4. Documentary and Skills/Config sessions validate inline without requiring Playwright
 *   5. Functional edits cannot finish as APROBADO with missing, failed, tampered, or insufficient QA
 *   6. Expired reports (>24h) block CODE/UI while not falsely blocking NONE/DOCS
 *   7. 3-cycle retry cap works persistently even when runner omits/repeats executionNum
 *   8. New sessions never inherit exhausted retries or stale files from previous sessions
 *   9. Pre-existing user changes are preserved; further edits on dirty files & reverts work accurately
 *  10. Security protections (main branch block, .env / service_role / @ts-ignore guards, HOOKS scope) remain active
 */
const { spawnSync, execSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { getCodeState } = require('./code-state');
const {
  getQaPaths,
  getDeliveryStatus,
  recordHookTestReport,
} = require('./quality-gate-validator');

const REAL_ROOT_DIR = path.resolve(__dirname, '..');
const POST_HOOK_SCRIPT = path.join(REAL_ROOT_DIR, 'scripts', 'hook-post-tool.js');
const STOP_HOOK_SCRIPT = path.join(REAL_ROOT_DIR, 'scripts', 'hook-stop.js');

console.log('='.repeat(74));
console.log(' PEZCODE ENGINEERING OS — SUITE INTEGRAL DE HOOKS (FASE 22)');
console.log('='.repeat(74));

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

function git(cwd, args) {
  return execSync(`git ${args}`, {
    cwd,
    encoding: 'utf8',
    stdio: ['pipe', 'pipe', 'pipe'],
  }).trim();
}

function createFixtureRepo() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'pezcode-hook-fixture-'));
  git(dir, 'init');
  git(dir, 'config user.email "test@pezcode.local"');
  git(dir, 'config user.name "PezCode Fixture"');

  // Seed minimal representative repo structure
  const files = {
    '.gitignore': '.qa/\nnode_modules/\n',
    'AGENTS.md': '# Agents\nReglas de prueba.\n',
    'README.md': '# Fixture\n',
    'package.json': JSON.stringify({ name: 'fixture', version: '0.1.0' }, null, 2),
    'package-lock.json': JSON.stringify({ name: 'fixture', lockfileVersion: 3 }, null, 2),
    'app/layout.tsx': 'export default function Layout() { return null; }\n',
    'components/BettaHero.tsx': 'export default function BettaHero() { return null; }\n',
    'lib/calculatorUtils.ts': 'export const add = (a: number, b: number) => a + b;\n',
    'docs/STATE.md': '# State\nVigente.\n',
    'scripts/hook-stop.js': '// hook fixture\n',
    '.agents/hooks.json': JSON.stringify({ 'pezcode-guard': { enabled: true } }, null, 2),
    '.agents/skills/quality-gate/SKILL.md': '---\nname: quality-gate\ndescription: Fixture skill\n---\n# Skill\n',
    '.github/workflows/ci.yml': 'name: CI\non:\n  push:\n    branches: [main]\njobs:\n  test:\n    runs-on: ubuntu-latest\n',
  };

  for (const [rel, content] of Object.entries(files)) {
    const full = path.join(dir, rel);
    fs.mkdirSync(path.dirname(full), { recursive: true });
    fs.writeFileSync(full, content, 'utf8');
  }

  git(dir, 'add -A');
  git(dir, 'commit -m "chore: initial fixture"');
  git(dir, 'checkout -b feat/fixture-work');

  return dir;
}

function runPostHook(fixtureDir, payload = {}) {
  const res = spawnSync('node', [POST_HOOK_SCRIPT], {
    cwd: fixtureDir,
    encoding: 'utf8',
    input: JSON.stringify(payload),
    env: { ...process.env, PEZCODE_HOOK_ROOT: fixtureDir },
  });
  let parsed = {};
  try {
    parsed = JSON.parse(res.stdout.trim());
  } catch (err) {
    parsed = { raw: res.stdout, error: err.message };
  }
  return { ...res, parsed };
}

function runStopHook(fixtureDir, payload = {}, extraEnv = {}) {
  const env = { ...process.env, PEZCODE_HOOK_ROOT: fixtureDir, ...extraEnv };
  if (!('CI' in extraEnv)) {
    delete env.CI;
  }
  const res = spawnSync('node', [STOP_HOOK_SCRIPT], {
    cwd: fixtureDir,
    encoding: 'utf8',
    input: JSON.stringify(payload),
    env,
  });
  let parsed = {};
  try {
    parsed = JSON.parse(res.stdout.trim());
  } catch (err) {
    parsed = { raw: res.stdout, error: err.message };
  }
  return {
    ...res,
    parsed,
    delivery: getDeliveryStatus({ rootDir: fixtureDir }),
  };
}

function writeQualityReport(fixtureDir, overrides = {}) {
  const qa = getQaPaths(fixtureDir);
  const codeState = getCodeState(fixtureDir);
  fs.mkdirSync(qa.qaDir, { recursive: true });
  const report = {
    timestamp: new Date().toISOString(),
    mode: 'STANDARD (Quality Gate Completo)',
    status: 'PASSED',
    codeState,
    ...overrides,
  };
  fs.writeFileSync(qa.reportFile, JSON.stringify(report, null, 2), 'utf8');
  return report;
}

function writeHookReport(fixtureDir, overrides = {}) {
  const qa = getQaPaths(fixtureDir);
  const codeState = getCodeState(fixtureDir);
  fs.mkdirSync(qa.qaDir, { recursive: true });
  const report = {
    timestamp: new Date().toISOString(),
    mode: 'HOOKS (Pruebas Específicas de Hooks)',
    status: 'PASSED',
    codeState,
    ...overrides,
  };
  fs.writeFileSync(qa.hookReportFile, JSON.stringify(report, null, 2), 'utf8');
  return report;
}

function cleanQa(fixtureDir) {
  const qa = getQaPaths(fixtureDir);
  if (fs.existsSync(qa.qaDir)) {
    fs.rmSync(qa.qaDir, { recursive: true, force: true });
  }
}

const fixtureDir = createFixtureRepo();

try {
  // =========================================================================
  console.log('\n[Prueba 1/10] Lectura (read_file con args.Path) no registra modificación...');
  // =========================================================================
  cleanQa(fixtureDir);
  // Plant an expired report to prove read-only sessions are never blocked by expired reports
  writeQualityReport(fixtureDir, {
    timestamp: new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString(),
  });
  const readPost = runPostHook(fixtureDir, {
    sessionId: 'sess-read-1',
    toolCall: { name: 'read_file', args: { Path: path.join(fixtureDir, 'app', 'layout.tsx') } },
  });
  assert(readPost.status === 0 && Object.keys(readPost.parsed).length === 0, 'PostToolUse retorna {} en lectura');
  const readStop = runStopHook(fixtureDir, { sessionId: 'sess-read-1' });
  assert(readStop.parsed.decision === 'allow', 'Sesión de solo lectura permite cierre inmediato');
  assert(readStop.delivery && readStop.delivery.deliveryStatus === 'APROBADO', 'Entrega aprobada para solo lectura');
  assert(readStop.delivery && readStop.delivery.scope === 'NONE', 'Ámbito clasificado como NONE');

  // =========================================================================
  console.log('\n[Prueba 2/10] Ediciones reales activan controles proporcionales (CODE, UI, mixto)...');
  // =========================================================================
  cleanQa(fixtureDir);
  // 2a. CODE change
  runPostHook(fixtureDir, {
    sessionId: 'sess-edit-code',
    toolCall: { name: 'read_file', args: { Path: path.join(fixtureDir, 'lib', 'calculatorUtils.ts') } },
  });
  fs.appendFileSync(path.join(fixtureDir, 'lib', 'calculatorUtils.ts'), 'export const sub = (a: number, b: number) => a - b;\n');
  runPostHook(fixtureDir, {
    sessionId: 'sess-edit-code',
    toolCall: { name: 'edit_file', args: { Path: path.join(fixtureDir, 'lib', 'calculatorUtils.ts') } },
  });
  const stopCode = runStopHook(fixtureDir, { sessionId: 'sess-edit-code' });
  assert(stopCode.parsed.decision === 'continue', 'Edición en lib/ bloquea sin reporte de calidad');
  assert(stopCode.parsed.reason.includes('npm run quality') && !stopCode.parsed.reason.includes('quality:full'), 'Edición CODE exige npm run quality (no Playwright)');

  // 2b. Mixed DOCS + UI -> strictest wins (UI)
  fs.appendFileSync(path.join(fixtureDir, 'docs', 'STATE.md'), '\nNota.\n');
  fs.appendFileSync(path.join(fixtureDir, 'components', 'BettaHero.tsx'), '// ui edit\n');
  runPostHook(fixtureDir, {
    sessionId: 'sess-edit-code',
    toolCall: { name: 'edit_file', args: { Path: path.join(fixtureDir, 'components', 'BettaHero.tsx') } },
  });
  const stopMixedUi = runStopHook(fixtureDir, { sessionId: 'sess-edit-code' });
  assert(stopMixedUi.parsed.decision === 'continue', 'Cambio mixto DOCS+UI bloquea sin reporte FULL');
  assert(stopMixedUi.parsed.reason.includes('npm run quality:full'), 'Cambio mixto DOCS+UI aplica el criterio más estricto (quality:full)');
  git(fixtureDir, 'checkout -- .');

  // =========================================================================
  console.log('\n[Prueba 3/10] Modificaciones mediante terminal (crear, borrar, renombrar, commit) no evaden control...');
  // =========================================================================
  cleanQa(fixtureDir);
  runPostHook(fixtureDir, {
    sessionId: 'sess-term-1',
    toolCall: { name: 'read_file', args: { Path: path.join(fixtureDir, 'README.md') } },
  });
  // Terminal creates new code file without using edit_file
  const termCreated = path.join(fixtureDir, 'lib', 'terminalProbe.ts');
  fs.writeFileSync(termCreated, 'export const probe = true;\n', 'utf8');
  runPostHook(fixtureDir, {
    sessionId: 'sess-term-1',
    toolCall: { name: 'run_command', args: { CommandLine: 'echo probe > lib/terminalProbe.ts' } },
  });
  const stopTermCreate = runStopHook(fixtureDir, { sessionId: 'sess-term-1' });
  assert(stopTermCreate.parsed.decision === 'continue', 'Archivo creado por terminal es detectado y bloquea sin QA');
  assert(stopTermCreate.parsed.reason.includes('npm run quality'), 'Archivo TS creado por terminal exige npm run quality');

  // Terminal commits the file mid-session: HEAD movement must NOT evade control
  git(fixtureDir, 'add lib/terminalProbe.ts');
  git(fixtureDir, 'commit -m "test: terminal commit"');
  runPostHook(fixtureDir, {
    sessionId: 'sess-term-1',
    toolCall: { name: 'run_command', args: { CommandLine: 'git commit' } },
  });
  const stopTermCommit = runStopHook(fixtureDir, { sessionId: 'sess-term-1' });
  assert(stopTermCommit.parsed.decision === 'continue', 'Commit hecho por terminal en medio de la sesión NO evade el Quality Gate');

  // Terminal renames and deletes files: both must be detected
  cleanQa(fixtureDir);
  runPostHook(fixtureDir, {
    sessionId: 'sess-term-ren',
    toolCall: { name: 'read_file', args: { Path: path.join(fixtureDir, 'lib', 'terminalProbe.ts') } },
  });
  fs.renameSync(path.join(fixtureDir, 'lib', 'terminalProbe.ts'), path.join(fixtureDir, 'lib', 'terminalRenamed.ts'));
  runPostHook(fixtureDir, {
    sessionId: 'sess-term-ren',
    toolCall: { name: 'run_command', args: { CommandLine: 'mv lib/terminalProbe.ts lib/terminalRenamed.ts' } },
  });
  const stopTermRename = runStopHook(fixtureDir, { sessionId: 'sess-term-ren' });
  assert(stopTermRename.parsed.decision === 'continue', 'Renombrado vía terminal es detectado por snapshots y exige QA');

  cleanQa(fixtureDir);
  git(fixtureDir, 'reset --hard HEAD~1');
  runPostHook(fixtureDir, {
    sessionId: 'sess-term-del',
    toolCall: { name: 'read_file', args: { Path: path.join(fixtureDir, 'lib', 'calculatorUtils.ts') } },
  });
  fs.unlinkSync(path.join(fixtureDir, 'lib', 'calculatorUtils.ts'));
  runPostHook(fixtureDir, {
    sessionId: 'sess-term-del',
    toolCall: { name: 'run_command', args: { CommandLine: 'rm lib/calculatorUtils.ts' } },
  });
  const stopTermDelete = runStopHook(fixtureDir, { sessionId: 'sess-term-del' });
  assert(stopTermDelete.parsed.decision === 'continue', 'Eliminación vía terminal es detectada por snapshots y exige QA');
  git(fixtureDir, 'checkout -- .');

  // =========================================================================
  console.log('\n[Prueba 4/10] Sesiones documentales y de Skills/Config no exigen Playwright...');
  // =========================================================================
  cleanQa(fixtureDir);
  // Expired QA report present in .qa/
  writeQualityReport(fixtureDir, {
    timestamp: new Date(Date.now() - 72 * 60 * 60 * 1000).toISOString(),
  });
  runPostHook(fixtureDir, {
    sessionId: 'sess-docs-1',
    toolCall: { name: 'read_file', args: { Path: path.join(fixtureDir, 'docs', 'STATE.md') } },
  });
  fs.appendFileSync(path.join(fixtureDir, 'docs', 'STATE.md'), 'Actualización documental válida.\n');
  runPostHook(fixtureDir, {
    sessionId: 'sess-docs-1',
    toolCall: { name: 'edit_file', args: { Path: path.join(fixtureDir, 'docs', 'STATE.md') } },
  });
  const stopDocs = runStopHook(fixtureDir, { sessionId: 'sess-docs-1' });
  assert(stopDocs.parsed.decision === 'allow', 'Sesión documental se aprueba sin exigir Playwright ni quality-report fresco');
  assert(stopDocs.delivery && stopDocs.delivery.scope === 'DOCS' && stopDocs.delivery.deliveryStatus === 'APROBADO', 'Ámbito registrado como DOCS y APROBADO');

  // Skills/Config session
  runPostHook(fixtureDir, {
    sessionId: 'sess-skills-1',
    toolCall: { name: 'read_file', args: { Path: path.join(fixtureDir, 'AGENTS.md') } },
  });
  fs.appendFileSync(path.join(fixtureDir, 'AGENTS.md'), 'Regla adicional.\n');
  runPostHook(fixtureDir, {
    sessionId: 'sess-skills-1',
    toolCall: { name: 'edit_file', args: { Path: path.join(fixtureDir, 'AGENTS.md') } },
  });
  const stopSkills = runStopHook(fixtureDir, { sessionId: 'sess-skills-1' });
  assert(stopSkills.parsed.decision === 'allow', 'Sesión de AGENTS.md/Skills valida estructura y no exige Playwright');
  assert(stopSkills.delivery && stopSkills.delivery.scope === 'SKILLS_CONFIG' && stopSkills.delivery.deliveryStatus === 'APROBADO', 'Ámbito SKILLS_CONFIG aprobado tras validación estructural');
  git(fixtureDir, 'checkout -- .');

  // =========================================================================
  console.log('\n[Prueba 5/10] Modificación funcional no puede aprobarse con QA inválido (faltante, FAILED, hash alterado, modo insuficiente)...');
  // =========================================================================
  cleanQa(fixtureDir);
  // 5a. FAILED report
  writeQualityReport(fixtureDir, { status: 'FAILED' });
  const stopFailed = runStopHook(fixtureDir, { sessionId: 'sess-qa-inv-1', touchedFiles: ['lib/calculatorUtils.ts'] });
  assert(stopFailed.parsed.decision === 'continue', 'Rechaza reporte FAILED');
  assert(!stopFailed.delivery || stopFailed.delivery.deliveryStatus !== 'APROBADO', 'No marca APROBADO ante FAILED');

  // 5b. Tampered hash
  cleanQa(fixtureDir);
  writeQualityReport(fixtureDir, {
    codeState: { ...getCodeState(fixtureDir), codeStateHash: '0'.repeat(64) },
  });
  const stopTampered = runStopHook(fixtureDir, { sessionId: 'sess-qa-inv-2', touchedFiles: ['lib/calculatorUtils.ts'] });
  assert(stopTampered.parsed.decision === 'continue' && stopTampered.parsed.reason.includes('OBSOLETO'), 'Rechaza firma SHA-256 alterada/obsoleta');

  // 5c. Insufficient mode (STANDARD for UI)
  cleanQa(fixtureDir);
  writeQualityReport(fixtureDir, { mode: 'STANDARD' });
  const stopInsuffUi = runStopHook(fixtureDir, { sessionId: 'sess-qa-inv-3', touchedFiles: ['components/BettaHero.tsx'] });
  assert(stopInsuffUi.parsed.decision === 'continue' && stopInsuffUi.parsed.reason.includes('quality:full'), 'Rechaza STANDARD para cambios UI');

  // 5d. Valid fresh report approves cleanly
  cleanQa(fixtureDir);
  writeQualityReport(fixtureDir, { mode: 'STANDARD (Quality Gate Completo)' });
  const stopValidCode = runStopHook(fixtureDir, { sessionId: 'sess-qa-valid', touchedFiles: ['lib/calculatorUtils.ts'] });
  assert(stopValidCode.parsed.decision === 'allow' && stopValidCode.delivery.deliveryStatus === 'APROBADO', 'Aprueba cuando el reporte es fresco, PASSED y con SHA-256 idéntico');

  // =========================================================================
  console.log('\n[Prueba 6/10] Reporte expirado (>24h) bloquea CODE/UI pero no bloquea NONE/DOCS...');
  // =========================================================================
  cleanQa(fixtureDir);
  writeQualityReport(fixtureDir, {
    timestamp: new Date(Date.now() - 26 * 60 * 60 * 1000).toISOString(),
  });
  const stopExpiredCode = runStopHook(fixtureDir, { sessionId: 'sess-exp-code', touchedFiles: ['lib/calculatorUtils.ts'] });
  assert(stopExpiredCode.parsed.decision === 'continue' && stopExpiredCode.parsed.reason.includes('expirado'), 'Reporte expirado bloquea cambios CODE');
  const stopExpiredDocs = runStopHook(fixtureDir, { sessionId: 'sess-exp-docs', touchedFiles: ['docs/STATE.md'] });
  assert(stopExpiredDocs.parsed.decision === 'allow' && stopExpiredDocs.delivery.deliveryStatus === 'APROBADO', 'Reporte expirado NO bloquea cambios puramente DOCS');

  // =========================================================================
  console.log('\n[Prueba 7/10] Límite de 3 ciclos persistente aunque el runner omita o repita executionNum=1...');
  // =========================================================================
  cleanQa(fixtureDir);
  // Simulate runner sending executionNum: 1 (or omitted) on every single stop attempt
  const c1 = runStopHook(fixtureDir, { sessionId: 'sess-retry-cap', executionNum: 1, touchedFiles: ['lib/calculatorUtils.ts'] });
  const c2 = runStopHook(fixtureDir, { sessionId: 'sess-retry-cap', executionNum: 1, touchedFiles: ['lib/calculatorUtils.ts'] });
  const c3 = runStopHook(fixtureDir, { sessionId: 'sess-retry-cap', executionNum: 1, touchedFiles: ['lib/calculatorUtils.ts'] });
  assert(c1.parsed.decision === 'continue' && c1.parsed.reason.includes('Ciclo 1/3'), 'Ciclo 1/3 solicita corrección (continue)');
  assert(c2.parsed.decision === 'continue' && c2.parsed.reason.includes('Ciclo 2/3'), 'Ciclo 2/3 solicita corrección (continue)');
  assert(c3.parsed.decision === 'allow', 'Ciclo 3/3 detiene el bucle devolviendo allow tras registrar bloqueo');
  assert(c3.delivery && c3.delivery.deliveryStatus === 'BLOQUEADO', 'Ciclo 3/3 registra explícitamente deliveryStatus: BLOQUEADO (nunca APROBADO)');
  assert(c3.delivery && c3.delivery.executionNum === 3, 'Ciclo 3/3 registra executionNum: 3');

  // =========================================================================
  console.log('\n[Prueba 8/10] Sesión nueva no hereda contadores ni estado de sesiones anteriores...');
  // =========================================================================
  // After c3 ended as BLOQUEADO, a brand new session starts at Ciclo 1/3 (NOT immediately blocked!)
  const newSessAttempt1 = runStopHook(fixtureDir, { sessionId: 'sess-fresh-after-block', touchedFiles: ['lib/calculatorUtils.ts'] });
  assert(newSessAttempt1.parsed.decision === 'continue' && newSessAttempt1.parsed.reason.includes('Ciclo 1/3'), 'Sesión nueva tras bloqueo reinicia el contador en Ciclo 1/3');
  // Switching to another sessionId while previous had retryCount=1 also starts fresh at Ciclo 1/3
  const otherSess = runStopHook(fixtureDir, { sessionId: 'sess-completely-different', touchedFiles: ['lib/calculatorUtils.ts'] });
  assert(otherSess.parsed.decision === 'continue' && otherSess.parsed.reason.includes('Ciclo 1/3'), 'Cambio de sessionId aísla el contador por sesión');
  cleanQa(fixtureDir);

  // =========================================================================
  console.log('\n[Prueba 9/10] Cambios previos del usuario preservados; ediciones sobre archivos sucios y reversiones detectadas...');
  // =========================================================================
  cleanQa(fixtureDir);
  const userDirtyFile = path.join(fixtureDir, 'lib', 'calculatorUtils.ts');
  const originalContent = fs.readFileSync(userDirtyFile, 'utf8');
  const userPreExistingContent = originalContent + '// Pre-existing user WIP\n';
  fs.writeFileSync(userDirtyFile, userPreExistingContent, 'utf8');

  // 9a. Read-only session starts with pre-existing dirty file: must NOT trigger QA and must preserve file
  runPostHook(fixtureDir, {
    sessionId: 'sess-user-wip',
    toolCall: { name: 'read_file', args: { Path: userDirtyFile } },
  });
  const stopWithUserWip = runStopHook(fixtureDir, { sessionId: 'sess-user-wip' });
  assert(stopWithUserWip.parsed.decision === 'allow' && stopWithUserWip.delivery.scope === 'NONE', 'Sesión de lectura con cambios previos del usuario clasifica NONE');
  assert(fs.readFileSync(userDirtyFile, 'utf8') === userPreExistingContent, 'Cambios previos del usuario se preservan intactos');

  // 9b. New session edits the ALREADY-dirty file further -> contentHash changes -> MUST be detected
  runPostHook(fixtureDir, {
    sessionId: 'sess-edit-on-dirty',
    toolCall: { name: 'read_file', args: { Path: userDirtyFile } },
  });
  fs.writeFileSync(userDirtyFile, userPreExistingContent + '// Agent extra edit\n', 'utf8');
  runPostHook(fixtureDir, {
    sessionId: 'sess-edit-on-dirty',
    toolCall: { name: 'edit_file', args: { Path: userDirtyFile } },
  });
  const stopFurtherEdit = runStopHook(fixtureDir, { sessionId: 'sess-edit-on-dirty' });
  assert(stopFurtherEdit.parsed.decision === 'continue', 'Modificación posterior sobre archivo ya modificado por el usuario SÍ se detecta');

  // 9c. Agent reverts its extra edit back to user's pre-existing content -> net diff drops to 0 -> NONE
  fs.writeFileSync(userDirtyFile, userPreExistingContent, 'utf8');
  runPostHook(fixtureDir, {
    sessionId: 'sess-edit-on-dirty',
    toolCall: { name: 'edit_file', args: { Path: userDirtyFile } },
  });
  const stopReverted = runStopHook(fixtureDir, { sessionId: 'sess-edit-on-dirty' });
  assert(stopReverted.parsed.decision === 'allow' && stopReverted.delivery.scope === 'NONE', 'Cambios restaurados al estado previo del usuario dejan de exigir QA');
  git(fixtureDir, 'checkout -- .');

  // =========================================================================
  console.log('\n[Prueba 10/10] Protecciones de seguridad (rama main, .env, @ts-ignore, service_role, alcance HOOKS)...');
  // =========================================================================
  cleanQa(fixtureDir);
  // 10a. Security guards on modified file
  runPostHook(fixtureDir, {
    sessionId: 'sess-sec-1',
    toolCall: { name: 'read_file', args: { Path: path.join(fixtureDir, 'lib', 'calculatorUtils.ts') } },
  });
  fs.appendFileSync(path.join(fixtureDir, 'lib', 'calculatorUtils.ts'), '// @ts-ignore\nconst k = "SUPABASE_SERVICE_ROLE_KEY";\n');
  const secPost = runPostHook(fixtureDir, {
    sessionId: 'sess-sec-1',
    toolCall: { name: 'edit_file', args: { Path: path.join(fixtureDir, 'lib', 'calculatorUtils.ts') } },
  });
  assert(secPost.stderr.includes('SUPABASE_SERVICE_ROLE_KEY'), 'PostToolUse alerta sobre SUPABASE_SERVICE_ROLE_KEY en archivo modificado');
  assert(secPost.stderr.includes('Directiva supresora'), 'PostToolUse alerta sobre @ts-ignore en archivo modificado');
  // Also verify .env modification guard fires on actual write
  fs.writeFileSync(path.join(fixtureDir, '.env.test-fixture'), 'DEMO=1\n', 'utf8');
  const envPost = runPostHook(fixtureDir, {
    sessionId: 'sess-sec-1',
    toolCall: { name: 'write_file', args: { Path: path.join(fixtureDir, '.env.test-fixture') } },
  });
  assert(envPost.stderr.includes('variables de entorno'), 'PostToolUse alerta sobre modificación de archivo .env.*');
  fs.unlinkSync(path.join(fixtureDir, '.env.test-fixture'));
  git(fixtureDir, 'checkout -- .');

  // 10b. HOOKS scope requires valid hook-test-report.json
  cleanQa(fixtureDir);
  const stopHooksMissing = runStopHook(fixtureDir, { sessionId: 'sess-hooks-1', touchedFiles: ['scripts/hook-stop.js'] });
  assert(stopHooksMissing.parsed.decision === 'continue' && stopHooksMissing.parsed.reason.includes('test-stop-hook.js'), 'Cambios en hooks exigen node scripts/test-stop-hook.js');
  writeHookReport(fixtureDir, { status: 'PASSED' });
  const stopHooksValid = runStopHook(fixtureDir, { sessionId: 'sess-hooks-2', touchedFiles: ['scripts/hook-stop.js'] });
  assert(stopHooksValid.parsed.decision === 'allow' && stopHooksValid.delivery.scope === 'HOOKS' && stopHooksValid.delivery.deliveryStatus === 'APROBADO', 'Cambios en hooks se aprueban con hook-test-report.json válido y SHA-256 coincidente');

  // 10c. Main branch protection (with 3-cycle cap)
  cleanQa(fixtureDir);
  git(fixtureDir, 'checkout -b main');
  const mainTry1 = runStopHook(fixtureDir, { sessionId: 'sess-main-block' });
  const mainTry2 = runStopHook(fixtureDir, { sessionId: 'sess-main-block' });
  const mainTry3 = runStopHook(fixtureDir, { sessionId: 'sess-main-block' });
  assert(mainTry1.parsed.decision === 'continue' && mainTry1.parsed.reason.includes('BLOQUEO DE RAMA'), 'Protección de rama main activa en intento 1');
  assert(mainTry2.parsed.decision === 'continue', 'Protección de rama main activa en intento 2');
  assert(mainTry3.parsed.decision === 'allow' && mainTry3.delivery.deliveryStatus === 'BLOQUEADO', 'Protección de rama main corta en ciclo 3 con estado BLOQUEADO');
  git(fixtureDir, 'checkout feat/fixture-work');

  // =========================================================================
  console.log('\n[Prueba 11/11] Fase 22.1: TTL de sesión larga, primera mutación sin baseline e integración desde Codex/worktree...');
  // =========================================================================
  cleanQa(fixtureDir);
  // 11a. Long session (>2h idle with pending edit) must NOT lose state or absorb edits into a fresh baseline
  runPostHook(fixtureDir, {
    sessionId: 'sess-long-ttl',
    toolCall: { name: 'read_file', args: { Path: path.join(fixtureDir, 'lib', 'calculatorUtils.ts') } },
  });
  fs.appendFileSync(path.join(fixtureDir, 'lib', 'calculatorUtils.ts'), '// Edit before 3h break\n');
  runPostHook(fixtureDir, {
    sessionId: 'sess-long-ttl',
    toolCall: { name: 'edit_file', args: { Path: path.join(fixtureDir, 'lib', 'calculatorUtils.ts') } },
  });
  // Simulate 3 hours passing without closing session, then a read_file runs
  const qaPathsFixture = getQaPaths(fixtureDir);
  const rawState = JSON.parse(fs.readFileSync(qaPathsFixture.sessionStateFile, 'utf8'));
  rawState.lastActivityAt = new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString();
  fs.writeFileSync(qaPathsFixture.sessionStateFile, JSON.stringify(rawState, null, 2), 'utf8');
  runPostHook(fixtureDir, {
    sessionId: 'sess-long-ttl',
    toolCall: { name: 'read_file', args: { Path: path.join(fixtureDir, 'README.md') } },
  });
  const stopAfterLongPause = runStopHook(fixtureDir, { sessionId: 'sess-long-ttl' });
  assert(stopAfterLongPause.parsed.decision === 'continue', 'Sesión larga (>2h) con ediciones pendientes NO pierde su baseline ni omite QA');
  git(fixtureDir, 'checkout -- .');

  // 11b. First-call terminal mutation (30s old edit or deletion with NO prior baseline) is NOT omitted
  cleanQa(fixtureDir);
  const codexIntegratedFile = path.join(fixtureDir, 'lib', 'codexIntegrated.ts');
  fs.writeFileSync(codexIntegratedFile, 'export const fromCodex = 42;\n', 'utf8');
  // Backdate mtime by 30 seconds to simulate a long-running first codex exec command
  const thirtySecsAgo = new Date(Date.now() - 30 * 1000);
  fs.utimesSync(codexIntegratedFile, thirtySecsAgo, thirtySecsAgo);
  runPostHook(fixtureDir, {
    sessionId: 'sess-first-codex',
    toolCall: { name: 'run_command', args: { CommandLine: 'codex.cmd -a never exec -s workspace-write ...' } },
  });
  const stopFirstCodex = runStopHook(fixtureDir, { sessionId: 'sess-first-codex' });
  assert(stopFirstCodex.parsed.decision === 'continue' && stopFirstCodex.parsed.reason.includes('npm run quality'), 'Primera mutación por terminal/Codex (30s) sin baseline previo SÍ es detectada y exige QA');
  fs.unlinkSync(codexIntegratedFile);

  // 11c. First-call deletion without prior baseline is also NOT omitted
  cleanQa(fixtureDir);
  fs.unlinkSync(path.join(fixtureDir, 'lib', 'calculatorUtils.ts'));
  runPostHook(fixtureDir, {
    sessionId: 'sess-first-del',
    toolCall: { name: 'run_command', args: { CommandLine: 'rm lib/calculatorUtils.ts' } },
  });
  const stopFirstDel = runStopHook(fixtureDir, { sessionId: 'sess-first-del' });
  assert(stopFirstDel.parsed.decision === 'continue', 'Primera eliminación sin baseline previo NO es absorbida ni omitida');
  git(fixtureDir, 'checkout -- .');
} finally {
  // Always delete temporary fixture directory
  try {
    fs.rmSync(fixtureDir, { recursive: true, force: true });
  } catch {
    // ignore cleanup error on Windows handle release
  }
}

const allPassed = passedCount === totalCount;
// Record cryptographically signed hook test report in the real repository's .qa/
recordHookTestReport(
  allPassed ? 'PASSED' : 'FAILED',
  {
    passedCount,
    totalCount,
    suite: 'scripts/test-stop-hook.js',
  },
  { rootDir: REAL_ROOT_DIR }
);

console.log('='.repeat(74));
console.log(` RESULTADO: ${passedCount}/${totalCount} ASERCIONES APROBADAS`);
console.log('='.repeat(74));

process.exit(allPassed ? 0 : 1);
