/**
 * PezCode Engineering OS — Quality Gate Validator
 * Centralized, reusable quality report, session state, and proportional scope verification logic.
 * Used by:
 *   - scripts/audit-release.js
 *   - scripts/hook-post-tool.js
 *   - scripts/hook-stop.js
 *   - scripts/test-stop-hook.js
 */
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const {
  getCodeState,
  captureRepoSnapshot,
  diffRepoSnapshots,
  resolveRootDir,
  isInternalIgnoredPath,
} = require('./code-state');

const DEFAULT_ROOT_DIR = path.resolve(__dirname, '..');
const SESSION_TTL_MS = 2 * 60 * 60 * 1000; // 2 hours inactivity resets idle sessions without pending changes
const LONG_SESSION_TTL_MS = 12 * 60 * 60 * 1000; // 12 hours ceiling for active/same-ID or dirty sessions
const MAX_STOP_RETRIES = 3;

function getQaPaths(rootDirInput) {
  const rootDir = resolveRootDir(rootDirInput);
  const qaDir = path.join(rootDir, '.qa');
  return {
    rootDir,
    qaDir,
    reportFile: path.join(qaDir, 'quality-report.json'),
    hookReportFile: path.join(qaDir, 'hook-test-report.json'),
    deliveryStatusFile: path.join(qaDir, 'delivery-status.json'),
    sessionFile: path.join(qaDir, '.session-touched-files.json'),
    sessionStateFile: path.join(qaDir, '.session-state.json'),
  };
}

const DEFAULT_PATHS = getQaPaths(DEFAULT_ROOT_DIR);
const REPORT_FILE = DEFAULT_PATHS.reportFile;
const HOOK_REPORT_FILE = DEFAULT_PATHS.hookReportFile;
const DELIVERY_STATUS_FILE = DEFAULT_PATHS.deliveryStatusFile;
const SESSION_FILE = DEFAULT_PATHS.sessionFile;
const SESSION_STATE_FILE = DEFAULT_PATHS.sessionStateFile;

// Proportional scope hierarchy (strictest wins for mixed changes)
const SCOPE_RANK = {
  NONE: 0,
  DOCS: 1,
  SKILLS_CONFIG: 2,
  HOOKS: 3,
  CODE: 4,
  UI: 5,
};

const HOOK_PATTERNS = [
  /^\.agents\/hooks\.json$/i,
  /^scripts\/hook-post-tool\.js$/i,
  /^scripts\/hook-stop\.js$/i,
  /^scripts\/quality-gate-validator\.js$/i,
  /^scripts\/code-state\.js$/i,
  /^scripts\/quality-gate\.js$/i,
  /^scripts\/test-stop-hook\.js$/i,
];

const UI_PATTERNS = [
  /^app\//i,
  /^components\//i,
  /^e2e\//i,
  /^public\//i,
  /^playwright\.config\.ts$/i,
  /\.css$/i,
];

const SKILLS_CONFIG_PATTERNS = [
  /^\.agents\//i,
  /^\.github\//i,
  /^\.vscode\//i,
  /^AGENTS\.md$/i,
  /^\.gitignore$/i,
  /^\.node-version$/i,
  /^\.nvmrc$/i,
];

const DOC_EXTENSIONS = ['.md', '.txt'];
const ASSET_NON_CODE_EXTENSIONS = ['.png', '.jpg', '.jpeg', '.webp', '.svg', '.ico'];

function normalizeRelPath(filePath, rootDir = DEFAULT_ROOT_DIR) {
  if (!filePath) return '';
  let rel = filePath;
  if (path.isAbsolute(filePath)) {
    rel = path.relative(rootDir, filePath);
  }
  return rel.replace(/\\/g, '/').replace(/^\.\//, '');
}

function isNonCodeFile(filePath) {
  const norm = String(filePath || '').replace(/\\/g, '/');
  if (isInternalIgnoredPath(norm)) return true;
  if (norm.toLowerCase() === 'agents.md') return true;
  if (/^\.agents\/skills\/.*\.md$/i.test(norm) || /^\.agents\/ORCHESTRATION\.md$/i.test(norm)) return true;
  return (
    DOC_EXTENSIONS.some(ext => norm.toLowerCase().endsWith(ext)) ||
    ASSET_NON_CODE_EXTENSIONS.some(ext => norm.toLowerCase().endsWith(ext)) ||
    norm.toLowerCase().endsWith('.gitignore')
  );
}

function classifyFile(filePath) {
  const norm = String(filePath || '').replace(/\\/g, '/').replace(/^\.\//, '');
  if (!norm || isInternalIgnoredPath(norm)) return 'IGNORED';
  if (HOOK_PATTERNS.some(p => p.test(norm))) return 'HOOKS';
  if (UI_PATTERNS.some(p => p.test(norm))) return 'UI';
  if (SKILLS_CONFIG_PATTERNS.some(p => p.test(norm))) return 'SKILLS_CONFIG';
  if (DOC_EXTENSIONS.some(ext => norm.toLowerCase().endsWith(ext))) return 'DOCS';
  if (ASSET_NON_CODE_EXTENSIONS.some(ext => norm.toLowerCase().endsWith(ext))) return 'DOCS';
  return 'CODE';
}

function getRecommendedCommandForScope(scope) {
  switch (scope) {
    case 'UI':
      return 'npm run quality:full';
    case 'CODE':
      return 'npm run quality';
    case 'HOOKS':
      return 'node scripts/test-stop-hook.js';
    case 'SKILLS_CONFIG':
      return 'validación de Skills y configuración';
    case 'DOCS':
      return 'validación documental';
    default:
      return null;
  }
}

function extractSessionId(payload = {}) {
  if (!payload || typeof payload !== 'object') return null;
  const candidate =
    payload.sessionId ||
    payload.session_id ||
    payload.conversationId ||
    payload.conversation_id ||
    null;
  return typeof candidate === 'string' && candidate.trim() ? candidate.trim() : null;
}

function loadSessionState(options = {}) {
  const { sessionStateFile } = getQaPaths(options.rootDir);
  if (!fs.existsSync(sessionStateFile)) return null;
  try {
    const parsed = JSON.parse(fs.readFileSync(sessionStateFile, 'utf8'));
    if (!parsed || typeof parsed !== 'object') return null;

    // Check session ID mismatch (new conversation must never inherit old state)
    const incomingId = options.sessionId || null;
    if (incomingId && parsed.sessionId && parsed.sessionId !== incomingId) {
      return null;
    }

    // Check inactivity TTL:
    // - If sessionId matches explicitly, preserve long active sessions up to LONG_SESSION_TTL_MS (12h)
    // - If session has pending tracked changes (explicitWrites or dirty diff vs baseline), also preserve up to LONG_SESSION_TTL_MS
    //   so a >2h pause never silently absorbs pending edits into a fresh baseline.
    const sameActiveSession = Boolean(incomingId && parsed.sessionId && parsed.sessionId === incomingId);
    const hasPendingWrites = Boolean(
      parsed.explicitWrites && Object.keys(parsed.explicitWrites).length > 0
    );
    let hasPendingDiff = false;
    if (!sameActiveSession && !hasPendingWrites && parsed.baseline) {
      try {
        const snap = captureRepoSnapshot(options.rootDir);
        hasPendingDiff = diffRepoSnapshots(parsed.baseline, snap, options.rootDir).changedFiles.length > 0;
      } catch {
        hasPendingDiff = false;
      }
    }
    const defaultTtl = (sameActiveSession || hasPendingWrites || hasPendingDiff)
      ? LONG_SESSION_TTL_MS
      : SESSION_TTL_MS;
    const ttlMs = typeof options.ttlMs === 'number' ? options.ttlMs : defaultTtl;
    const lastTs = parsed.lastActivityAt ? new Date(parsed.lastActivityAt).getTime() : 0;
    if (!lastTs || Date.now() - lastTs > ttlMs) {
      return null;
    }

    return parsed;
  } catch {
    return null;
  }
}

function saveSessionState(state, options = {}) {
  const { qaDir, sessionStateFile } = getQaPaths(options.rootDir);
  try {
    fs.mkdirSync(qaDir, { recursive: true });
    const nextState = {
      ...state,
      lastActivityAt: new Date().toISOString(),
    };
    fs.writeFileSync(sessionStateFile, JSON.stringify(nextState, null, 2), 'utf8');
    return nextState;
  } catch {
    return state;
  }
}

function createFreshSessionState(options = {}) {
  const rootDir = resolveRootDir(options.rootDir);
  const baseline = options.baseline || captureRepoSnapshot(rootDir);
  const now = new Date().toISOString();
  return {
    version: 2,
    sessionId: options.sessionId || null,
    startedAt: now,
    lastActivityAt: now,
    baseline,
    explicitWrites: {},
    retryCount: 0,
    lastRetryReason: null,
  };
}

function clearSessionFiles(options = {}) {
  const { sessionFile, sessionStateFile } = getQaPaths(options.rootDir);
  for (const target of [sessionFile, sessionStateFile]) {
    try {
      if (fs.existsSync(target)) {
        fs.unlinkSync(target);
      }
    } catch {
      // ignore
    }
  }
}

function recordTouchedFile(filePath, options = {}) {
  const { rootDir, qaDir, sessionFile } = getQaPaths(options.rootDir);
  try {
    const rel = normalizeRelPath(filePath, rootDir);
    if (!rel || isInternalIgnoredPath(rel) || rel.startsWith('..')) return;
    let list = [];
    if (fs.existsSync(sessionFile)) {
      list = JSON.parse(fs.readFileSync(sessionFile, 'utf8'));
      if (!Array.isArray(list)) list = [];
    }
    if (!list.includes(rel)) {
      list.push(rel);
      fs.mkdirSync(qaDir, { recursive: true });
      fs.writeFileSync(sessionFile, JSON.stringify(list, null, 2), 'utf8');
    }
  } catch {
    // ignore
  }
}

function summarizeFilesToScope(modifiedFiles) {
  const cleanFiles = Array.from(
    new Set(
      (modifiedFiles || [])
        .map(f => String(f || '').replace(/\\/g, '/').replace(/^\.\//, ''))
        .filter(f => f && !isInternalIgnoredPath(f))
    )
  ).sort();

  const scopesPresent = new Set();
  let highestScope = 'NONE';
  const codeFiles = [];

  for (const f of cleanFiles) {
    const fileScope = classifyFile(f);
    if (fileScope === 'IGNORED') continue;
    scopesPresent.add(fileScope);
    if (SCOPE_RANK[fileScope] > SCOPE_RANK[highestScope]) {
      highestScope = fileScope;
    }
    if (fileScope === 'UI' || fileScope === 'CODE' || fileScope === 'HOOKS') {
      codeFiles.push(f);
    }
  }

  return {
    scope: highestScope,
    scopesPresent: Array.from(scopesPresent),
    modifiedFiles: cleanFiles,
    codeFiles,
    hasUiChanges: scopesPresent.has('UI'),
    hasHookChanges: scopesPresent.has('HOOKS'),
    hasSkillsConfigChanges: scopesPresent.has('SKILLS_CONFIG'),
    hasDocChanges: scopesPresent.has('DOCS'),
    recommendedCommand: getRecommendedCommandForScope(highestScope),
  };
}

function detectWorkScope(options = {}) {
  const rootDir = resolveRootDir(options.rootDir);

  // 1. Explicit list provided by tests or caller
  if (Array.isArray(options.touchedFiles)) {
    return summarizeFilesToScope(options.touchedFiles);
  }

  const sessionId = options.sessionId || extractSessionId(options.payload);
  const sessionState = loadSessionState({ rootDir, sessionId });
  const currentSnapshot = captureRepoSnapshot(rootDir);

  const modifiedSet = new Set();

  if (sessionState && sessionState.baseline) {
    // Real differential detection against session baseline (preserves pre-existing user changes,
    // detects further edits on dirty files, terminal mutations, commits, and ignores reverted changes)
    const diff = diffRepoSnapshots(sessionState.baseline, currentSnapshot, rootDir);
    diff.changedFiles.forEach(f => modifiedSet.add(f));

    // Also include explicit write targets only if their content still differs from baseline
    const explicitWrites = sessionState.explicitWrites || {};
    const baseFiles = sessionState.baseline.files || {};
    for (const relPath of Object.keys(explicitWrites)) {
      if (isInternalIgnoredPath(relPath)) continue;
      const currEntry = currentSnapshot.files[relPath];
      const baseEntry = baseFiles[relPath];
      if (diff.headChanged) {
        if (diff.changedFiles.includes(relPath)) modifiedSet.add(relPath);
      } else if (currEntry && (!baseEntry || currEntry.contentHash !== baseEntry.contentHash)) {
        modifiedSet.add(relPath);
      }
    }
  } else {
    // No active session baseline (e.g. direct call outside PostToolUse): inspect current git working tree
    Object.keys(currentSnapshot.files).forEach(f => {
      if (!isInternalIgnoredPath(f)) modifiedSet.add(f);
    });
  }

  return summarizeFilesToScope(Array.from(modifiedSet));
}

function validateDocumentaryFiles(files, options = {}) {
  const rootDir = resolveRootDir(options.rootDir);
  const errors = [];
  const secretPatterns = [
    /SUPABASE_SERVICE_ROLE_KEY\s*=\s*[^\s"']{10,}/,
    /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/,
    /\bsk-(?:proj-|live-)[A-Za-z0-9_-]{20,}\b/,
  ];

  for (const rel of files || []) {
    const lower = rel.toLowerCase();
    if (!DOC_EXTENSIONS.some(ext => lower.endsWith(ext))) continue;
    const fullPath = path.resolve(rootDir, rel);
    if (!fs.existsSync(fullPath)) continue; // deleted/moved file is valid

    try {
      const content = fs.readFileSync(fullPath, 'utf8');
      if (!content.trim()) {
        errors.push(`Archivo documental vacío: ${rel}`);
      }
      if (/^<{7}\s|^={7}$|^>{7}\s/m.test(content)) {
        errors.push(`Marcadores de conflicto Git detectados en: ${rel}`);
      }
      for (const pat of secretPatterns) {
        if (pat.test(content)) {
          errors.push(`Posible secreto detectado en archivo documental: ${rel}`);
        }
      }
    } catch (err) {
      errors.push(`No se pudo leer ${rel}: ${err.message}`);
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    message: errors.length > 0 ? errors.join('; ') : 'Validación documental aprobada.',
  };
}

function validateSkillsAndConfig(options = {}) {
  const rootDir = resolveRootDir(options.rootDir);
  const errors = [];

  // 1. AGENTS.md present and non-empty
  const agentsPath = path.join(rootDir, 'AGENTS.md');
  if (!fs.existsSync(agentsPath) || !fs.readFileSync(agentsPath, 'utf8').trim()) {
    errors.push('AGENTS.md ausente o vacío.');
  }

  // 2. .agents/hooks.json valid JSON
  const hooksJsonPath = path.join(rootDir, '.agents', 'hooks.json');
  if (fs.existsSync(hooksJsonPath)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(hooksJsonPath, 'utf8'));
      if (!parsed || typeof parsed !== 'object') {
        errors.push('.agents/hooks.json debe contener un objeto JSON válido.');
      }
    } catch (err) {
      errors.push(`.agents/hooks.json inválido: ${err.message}`);
    }
  }

  // 3. Validate all Skills in .agents/skills/*/SKILL.md
  const skillsDir = path.join(rootDir, '.agents', 'skills');
  if (fs.existsSync(skillsDir)) {
    const entries = fs.readdirSync(skillsDir, { withFileTypes: true });
    for (const entry of entries) {
      if (!entry.isDirectory()) continue;
      const skillFile = path.join(skillsDir, entry.name, 'SKILL.md');
      if (!fs.existsSync(skillFile)) {
        errors.push(`Falta SKILL.md en .agents/skills/${entry.name}/`);
        continue;
      }
      const raw = fs.readFileSync(skillFile, 'utf8');
      const fmMatch = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
      if (!fmMatch) {
        errors.push(`Frontmatter YAML ausente en .agents/skills/${entry.name}/SKILL.md`);
      } else {
        const fm = fmMatch[1];
        if (!/^name:\s*\S+/m.test(fm)) {
          errors.push(`Falta 'name:' en frontmatter de .agents/skills/${entry.name}/SKILL.md`);
        }
        if (!/^description:\s*\S+/m.test(fm)) {
          errors.push(`Falta 'description:' en frontmatter de .agents/skills/${entry.name}/SKILL.md`);
        }
      }
    }
  }

  // 4. Validate .github/workflows/ci.yml basic structure
  const ciPath = path.join(rootDir, '.github', 'workflows', 'ci.yml');
  if (fs.existsSync(ciPath)) {
    const ciRaw = fs.readFileSync(ciPath, 'utf8');
    if (!ciRaw.trim() || !/^jobs:/m.test(ciRaw) || !/^on:/m.test(ciRaw)) {
      errors.push('.github/workflows/ci.yml carece de estructura mínima válida (on:/jobs:).');
    }
    if (/^<{7}\s|^={7}$|^>{7}\s/m.test(ciRaw)) {
      errors.push('Marcadores de conflicto Git en .github/workflows/ci.yml.');
    }
  }

  // 5. Also validate any modified documentary files
  if (Array.isArray(options.files) && options.files.length > 0) {
    const docCheck = validateDocumentaryFiles(options.files, { rootDir });
    if (!docCheck.valid) {
      errors.push(...docCheck.errors);
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    message: errors.length > 0 ? errors.join('; ') : 'Validación de Skills y configuración aprobada.',
  };
}

function checkHookReportValidity(options = {}) {
  const { rootDir, hookReportFile, reportFile } = getQaPaths(options.rootDir);
  const maxAgeMs = options.maxAgeMs || 24 * 60 * 60 * 1000;

  // Accept a fresh, hash-verified hook test report OR a fresh STANDARD/FULL quality-report
  if (fs.existsSync(hookReportFile)) {
    try {
      const data = JSON.parse(fs.readFileSync(hookReportFile, 'utf8'));
      const currentCodeState = getCodeState(rootDir);
      const statusOk = String(data.status || '').toUpperCase() === 'PASSED';
      const ageMs = data.timestamp ? Date.now() - new Date(data.timestamp).getTime() : NaN;
      const hashOk = data.codeState && data.codeState.codeStateHash === currentCodeState.codeStateHash;
      const branchOk = process.env.CI || (data.codeState && data.codeState.branch === currentCodeState.branch);

      if (statusOk && !isNaN(ageMs) && ageMs <= maxAgeMs && hashOk && branchOk) {
        return { valid: true, data, currentCodeState, source: 'hook-test-report' };
      }
      if (!statusOk) {
        return {
          valid: false,
          reason: 'HOOK_TESTS_FAILED',
          message: `Las pruebas específicas de hooks terminaron en estado '${data.status}'.`,
        };
      }
      if (isNaN(ageMs) || ageMs > maxAgeMs) {
        return {
          valid: false,
          reason: 'EXPIRED_HOOK_REPORT',
          message: 'El reporte de pruebas de hooks (.qa/hook-test-report.json) ha expirado.',
        };
      }
      if (!hashOk) {
        return {
          valid: false,
          reason: 'HOOK_HASH_MISMATCH',
          message: 'Reporte de hooks OBSOLETO: los archivos cambiaron desde la última ejecución de test-stop-hook.js.',
          reportHash: data.codeState && data.codeState.codeStateHash,
          currentHash: currentCodeState.codeStateHash,
        };
      }
    } catch {
      // fall through to standard check
    }
  }

  // Fallback: check if a valid STANDARD/FULL quality-report exists for current state
  const fullCheck = checkReportValidity({
    rootDir,
    reportPath: reportFile,
    requiredMode: 'STANDARD',
    maxAgeMs,
  });
  if (fullCheck.valid) {
    return { ...fullCheck, source: 'quality-report' };
  }

  return {
    valid: false,
    reason: 'MISSING_OR_INVALID_HOOK_REPORT',
    message:
      'Se modificaron scripts o configuración de hooks sin validación vigente. Ejecuta "node scripts/test-stop-hook.js" para certificar los hooks.',
  };
}

function checkReportValidity(options = {}) {
  const { rootDir, reportFile } = getQaPaths(options.rootDir);
  const reportPath = options.reportPath || reportFile;
  const requiredMode = options.requiredMode || 'STANDARD'; // 'STANDARD' | 'FULL' | 'ANY'
  const maxAgeMs = options.maxAgeMs || 24 * 60 * 60 * 1000;
  const allowCiQuickGen = !!options.allowCiQuickGen;

  if (!fs.existsSync(reportPath)) {
    if (allowCiQuickGen && process.env.CI) {
      console.log('ℹ [CI DETECTADO] Generando registro de Quality Gate para verificación...');
      const gen = spawnSync('node', [path.join(rootDir, 'scripts', 'quality-gate.js'), '--quick'], {
        cwd: rootDir,
        encoding: 'utf-8',
        env: process.env,
      });
      if (gen.status !== 0) {
        return {
          valid: false,
          reason: 'CI_GENERATION_FAILED',
          message: `Fallo al validar Quality Gate en CI: ${gen.stderr || gen.stdout}`,
        };
      }
    } else {
      return {
        valid: false,
        reason: 'MISSING_REPORT',
        message: 'No se encontró el reporte de calidad .qa/quality-report.json.',
      };
    }
  }

  let data;
  try {
    data = JSON.parse(fs.readFileSync(reportPath, 'utf8'));
  } catch (e) {
    return {
      valid: false,
      reason: 'MALFORMED_REPORT',
      message: `El archivo de reporte está corrupto o malformado: ${e.message}`,
    };
  }

  // 1. Technical test status check ('PASSED' | 'FAILED', accepting 'APPROVED' for cross-compatibility)
  const technicalStatus = String(data.technicalStatus || data.status || '').toUpperCase();
  const isTechnicalSuccess = technicalStatus === 'PASSED' || technicalStatus === 'APPROVED';
  if (!isTechnicalSuccess) {
    return {
      valid: false,
      reason: 'STATUS_NOT_PASSED',
      message: `El último Quality Gate registrado terminó en estado técnico '${data.status}'. El estado técnico de las pruebas debe ser 'PASSED'.`,
      reportStatus: data.status,
    };
  }

  // 2. Mode proportionality check
  const reportMode = (data.mode || '').toUpperCase();
  if (requiredMode === 'FULL') {
    if (!reportMode.includes('FULL')) {
      return {
        valid: false,
        reason: 'INSUFFICIENT_MODE_FOR_UI',
        message: `Modo insuficiente para cambios de UI: El reporte actual es '${data.mode}'. Se requiere validación completa de navegadores (modo FULL: 'npm run quality:full').`,
        reportMode: data.mode,
      };
    }
  } else if (requiredMode === 'STANDARD') {
    if (reportMode.includes('QUICK') && !process.env.CI) {
      return {
        valid: false,
        reason: 'INSUFFICIENT_MODE_QUICK',
        message: `El reporte actual proviene de modo QUICK (${data.mode}). Se requiere compilación estática (modo STANDARD o FULL: 'npm run quality').`,
        reportMode: data.mode,
      };
    }
  }

  // 3. Timestamp expiration check
  if (!data.timestamp) {
    return {
      valid: false,
      reason: 'MISSING_TIMESTAMP',
      message: 'El reporte no contiene timestamp de ejecución.',
    };
  }

  const reportAgeMs = Date.now() - new Date(data.timestamp).getTime();
  if (isNaN(reportAgeMs) || reportAgeMs > maxAgeMs) {
    const ageHours = (reportAgeMs / (3600 * 1000)).toFixed(1);
    return {
      valid: false,
      reason: 'EXPIRED_REPORT',
      message: `El reporte ha expirado (${ageHours} horas de antigüedad). Máximo permitido: 24 horas.`,
      ageMs: reportAgeMs,
    };
  }

  // 4. Cryptographic hash check against current working tree
  const currentCodeState = getCodeState(rootDir);
  if (!data.codeState || !data.codeState.codeStateHash) {
    return {
      valid: false,
      reason: 'MISSING_HASH',
      message: 'El reporte carece de firma de estado de código (codeStateHash). Regenera el reporte con scripts/quality-gate.js.',
    };
  }

  if (data.codeState.codeStateHash !== currentCodeState.codeStateHash) {
    return {
      valid: false,
      reason: 'HASH_MISMATCH',
      message:
        `Reporte OBSOLETO: El código o working tree ha cambiado desde la última validación.\n` +
        `  Hash en reporte: ${data.codeState.codeStateHash.slice(0, 16)}...\n` +
        `  Hash actual:     ${currentCodeState.codeStateHash.slice(0, 16)}...\n` +
        `  Ejecuta nuevamente el Quality Gate para revalidar el estado actual del código.`,
      reportHash: data.codeState.codeStateHash,
      currentHash: currentCodeState.codeStateHash,
    };
  }

  // 5. Branch check
  if (data.codeState.branch !== currentCodeState.branch && !process.env.CI) {
    return {
      valid: false,
      reason: 'BRANCH_MISMATCH',
      message: `Discrepancia de rama: El reporte fue generado en '${data.codeState.branch}' pero estás en '${currentCodeState.branch}'.`,
      reportBranch: data.codeState.branch,
      currentBranch: currentCodeState.branch,
    };
  }

  return {
    valid: true,
    data,
    currentCodeState,
  };
}

function recordDeliveryStatus(deliveryStatus, details = {}, options = {}) {
  const { deliveryStatusFile } = getQaPaths(options.rootDir);
  const payload = {
    timestamp: new Date().toISOString(),
    deliveryStatus, // 'APROBADO' | 'BLOQUEADO' (Estado formal de entrega de la tarea)
    status: deliveryStatus, // compatibilidad hacia atrás
    ...details,
  };
  try {
    fs.mkdirSync(path.dirname(deliveryStatusFile), { recursive: true });
    fs.writeFileSync(deliveryStatusFile, JSON.stringify(payload, null, 2), 'utf8');
  } catch (err) {
    console.error(`[Delivery Status Error] ${err.message}`);
  }
  return payload;
}

function getDeliveryStatus(options = {}) {
  const { deliveryStatusFile } = getQaPaths(options.rootDir);
  if (fs.existsSync(deliveryStatusFile)) {
    try {
      return JSON.parse(fs.readFileSync(deliveryStatusFile, 'utf8'));
    } catch {
      return null;
    }
  }
  return null;
}

function recordHookTestReport(status, summary = {}, options = {}) {
  const { rootDir, qaDir, hookReportFile } = getQaPaths(options.rootDir);
  const codeState = getCodeState(rootDir);
  const payload = {
    timestamp: new Date().toISOString(),
    mode: 'HOOKS (Pruebas Específicas de Hooks)',
    status,
    codeState,
    ...summary,
  };
  try {
    fs.mkdirSync(qaDir, { recursive: true });
    fs.writeFileSync(hookReportFile, JSON.stringify(payload, null, 2), 'utf8');
  } catch (err) {
    console.error(`[Hook Report Error] ${err.message}`);
  }
  return payload;
}

module.exports = {
  checkReportValidity,
  checkHookReportValidity,
  validateDocumentaryFiles,
  validateSkillsAndConfig,
  detectWorkScope,
  classifyFile,
  isNonCodeFile,
  recordDeliveryStatus,
  getDeliveryStatus,
  recordHookTestReport,
  recordTouchedFile,
  clearSessionFiles,
  loadSessionState,
  saveSessionState,
  createFreshSessionState,
  extractSessionId,
  getQaPaths,
  MAX_STOP_RETRIES,
  SESSION_TTL_MS,
  REPORT_FILE,
  HOOK_REPORT_FILE,
  DELIVERY_STATUS_FILE,
  SESSION_FILE,
  SESSION_STATE_FILE,
};
