/**
 * PezCode Engineering OS — Quality Gate Validator
 * Centralized, reusable quality report and work scope verification logic.
 * Used by:
 *   - scripts/audit-release.js
 *   - scripts/hook-stop.js
 *   - scripts/test-stop-hook.js
 */
const fs = require('fs');
const path = require('path');
const { spawnSync, execSync } = require('child_process');
const { getCodeState } = require('./code-state');

const ROOT_DIR = path.resolve(__dirname, '..');
const REPORT_FILE = path.join(ROOT_DIR, '.qa', 'quality-report.json');
const DELIVERY_STATUS_FILE = path.join(ROOT_DIR, '.qa', 'delivery-status.json');
const SESSION_FILE = path.join(ROOT_DIR, '.qa', '.session-touched-files.json');

// File classification patterns
const UI_PATTERNS = [
  /^app[\\/]/i,
  /^components[\\/]/i,
  /^e2e[\\/]/i,
  /playwright\.config\.ts$/i,
  /\.css$/i,
];

const CODE_PATTERNS = [
  /^lib[\\/]/i,
  /^scripts[\\/]/i,
  /next\.config\.ts$/i,
  /package\.json$/i,
  /package-lock\.json$/i,
  /tsconfig\.json$/i,
  /\.(ts|tsx|js|jsx|mjs|cjs)$/i,
];

const NON_CODE_EXTENSIONS = [
  '.md',
  '.txt',
  '.png',
  '.jpg',
  '.jpeg',
  '.webp',
  '.svg',
  '.ico',
  '.gitignore',
];

function isNonCodeFile(filePath) {
  const norm = filePath.replace(/\\/g, '/');
  if (norm.startsWith('.qa/') || norm.startsWith('.git/') || norm.startsWith('.gemini/')) {
    return true;
  }
  return NON_CODE_EXTENSIONS.some(ext => norm.toLowerCase().endsWith(ext));
}

function classifyFile(filePath) {
  const norm = filePath.replace(/\\/g, '/');
  if (isNonCodeFile(norm)) return 'NON_CODE';
  if (UI_PATTERNS.some(p => p.test(norm))) return 'UI';
  if (CODE_PATTERNS.some(p => p.test(norm))) return 'CODE';
  return 'CODE';
}

function detectWorkScope(options = {}) {
  const touchedSet = new Set();

  // 1. Files explicitly provided (e.g. from tests or payload)
  if (Array.isArray(options.touchedFiles)) {
    options.touchedFiles.forEach(f => touchedSet.add(f));
    const modifiedFiles = Array.from(touchedSet);
    const codeFiles = modifiedFiles.filter(f => !isNonCodeFile(f));
    if (codeFiles.length === 0) {
      return {
        scope: 'NONE',
        modifiedFiles,
        codeFiles: [],
        hasUiChanges: false,
        recommendedCommand: null,
      };
    }
    const hasUiChanges = codeFiles.some(f => classifyFile(f) === 'UI');
    const scope = hasUiChanges ? 'UI' : 'CODE';
    const recommendedCommand = hasUiChanges ? 'npm run quality:full' : 'npm run quality';
    return {
      scope,
      modifiedFiles,
      codeFiles,
      hasUiChanges,
      recommendedCommand,
    };
  }

  // 2. Session touched files recorded by PostToolUse hook during this task
  if (fs.existsSync(SESSION_FILE)) {
    try {
      const recorded = JSON.parse(fs.readFileSync(SESSION_FILE, 'utf8'));
      if (Array.isArray(recorded)) {
        recorded.forEach(f => touchedSet.add(f));
      }
    } catch {
      // ignore
    }
  }

  // 3. Git working tree changes (uncommitted tracked & untracked code files)
  try {
    const statusOut = execSync('git status --porcelain', {
      cwd: ROOT_DIR,
      encoding: 'utf8',
      stdio: ['pipe', 'pipe', 'ignore'],
    });
    if (statusOut) {
      statusOut.split(/\r?\n/).forEach(line => {
        if (!line.trim()) return;
        const filePart = line.slice(3).trim();
        const actualFile = filePart.includes(' -> ') ? filePart.split(' -> ')[1] : filePart;
        if (actualFile && !actualFile.startsWith('.qa/')) {
          touchedSet.add(actualFile);
        }
      });
    }
  } catch {
    // ignore
  }

  const modifiedFiles = Array.from(touchedSet);
  const codeFiles = modifiedFiles.filter(f => !isNonCodeFile(f));

  if (codeFiles.length === 0) {
    return {
      scope: 'NONE',
      modifiedFiles,
      codeFiles: [],
      hasUiChanges: false,
      recommendedCommand: null,
    };
  }

  const hasUiChanges = codeFiles.some(f => classifyFile(f) === 'UI');
  const scope = hasUiChanges ? 'UI' : 'CODE';
  const recommendedCommand = hasUiChanges ? 'npm run quality:full' : 'npm run quality';

  return {
    scope,
    modifiedFiles,
    codeFiles,
    hasUiChanges,
    recommendedCommand,
  };
}

function checkReportValidity(options = {}) {
  const reportPath = options.reportPath || REPORT_FILE;
  const requiredMode = options.requiredMode || 'STANDARD'; // 'STANDARD' | 'FULL' | 'ANY'
  const maxAgeMs = options.maxAgeMs || 24 * 60 * 60 * 1000;
  const allowCiQuickGen = !!options.allowCiQuickGen;

  if (!fs.existsSync(reportPath)) {
    if (allowCiQuickGen && process.env.CI) {
      console.log('ℹ [CI DETECTADO] Generando registro de Quality Gate para verificación...');
      const gen = spawnSync('node', [path.join(ROOT_DIR, 'scripts', 'quality-gate.js'), '--quick'], {
        cwd: ROOT_DIR,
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
  const currentCodeState = getCodeState();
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
      message: `Reporte OBSOLETO: El código o working tree ha cambiado desde la última validación.\n` +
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

function recordDeliveryStatus(deliveryStatus, details = {}) {
  const payload = {
    timestamp: new Date().toISOString(),
    deliveryStatus, // 'APROBADO' | 'BLOQUEADO' (Estado formal de entrega de la tarea)
    status: deliveryStatus, // compatibilidad hacia atrás
    ...details,
  };
  try {
    fs.mkdirSync(path.dirname(DELIVERY_STATUS_FILE), { recursive: true });
    fs.writeFileSync(DELIVERY_STATUS_FILE, JSON.stringify(payload, null, 2), 'utf8');
  } catch (err) {
    console.error(`[Delivery Status Error] ${err.message}`);
  }
  return payload;
}

function getDeliveryStatus() {
  if (fs.existsSync(DELIVERY_STATUS_FILE)) {
    try {
      return JSON.parse(fs.readFileSync(DELIVERY_STATUS_FILE, 'utf8'));
    } catch {
      return null;
    }
  }
  return null;
}

function recordTouchedFile(filePath) {
  try {
    const rel = path.relative(ROOT_DIR, path.resolve(ROOT_DIR, filePath)).replace(/\\/g, '/');
    let list = [];
    if (fs.existsSync(SESSION_FILE)) {
      list = JSON.parse(fs.readFileSync(SESSION_FILE, 'utf8'));
      if (!Array.isArray(list)) list = [];
    }
    if (!list.includes(rel)) {
      list.push(rel);
      fs.mkdirSync(path.dirname(SESSION_FILE), { recursive: true });
      fs.writeFileSync(SESSION_FILE, JSON.stringify(list, null, 2), 'utf8');
    }
  } catch {
    // ignore
  }
}

function clearSessionFiles() {
  try {
    if (fs.existsSync(SESSION_FILE)) {
      fs.unlinkSync(SESSION_FILE);
    }
  } catch {
    // ignore
  }
}

module.exports = {
  checkReportValidity,
  detectWorkScope,
  recordDeliveryStatus,
  getDeliveryStatus,
  recordTouchedFile,
  clearSessionFiles,
  REPORT_FILE,
  DELIVERY_STATUS_FILE,
  SESSION_FILE,
};
