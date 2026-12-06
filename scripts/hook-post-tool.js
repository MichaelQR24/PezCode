/**
 * Antigravity PostToolUse Hook Handler
 * Reads protojson payload from stdin, reliably distinguishes reads from real repo mutations
 * using tool semantics + differential Git/SHA-256 snapshots, preserves pre-existing user changes,
 * enforces security guards on modified files, and responds with valid {} on stdout.
 */
const fs = require('fs');
const path = require('path');
const {
  captureRepoSnapshot,
  diffRepoSnapshots,
  resolveRootDir,
  isInternalIgnoredPath,
} = require('./code-state');
const {
  loadSessionState,
  saveSessionState,
  createFreshSessionState,
  extractSessionId,
} = require('./quality-gate-validator');

const ROOT_DIR = resolveRootDir();

const READ_ONLY_TOOLS = new Set([
  'read_file',
  'view_file',
  'view_file_outline',
  'view_code_item',
  'list_dir',
  'find_by_name',
  'grep_search',
  'search_web',
  'read_url_content',
  'update_focus',
  'update_steps',
  'ask_question',
  'list_plugin_accounts',
  'search_marketplace',
  'manage_task',
  'manage_subagents',
  'list_resources',
  'read_resource',
]);

const WRITE_TOOLS = new Set([
  'edit_file',
  'write_file',
  'replace_file_content',
  'multi_replace_file_content',
  'write_to_file',
  'delete_file',
  'create_file',
  'apply_patch',
]);

const SECURITY_GUARD_EXEMPT = new Set([
  'scripts/audit-security.js',
  'scripts/hook-post-tool.js',
  'scripts/quality-gate-validator.js',
  'scripts/test-stop-hook.js',
]);

function extractToolInfo(payload = {}) {
  const toolCall = payload.toolCall || payload.tool_call || {};
  const rawName =
    toolCall.name ||
    payload.toolName ||
    payload.tool_name ||
    payload.name ||
    '';
  const args =
    toolCall.args ||
    payload.tool_input ||
    payload.args ||
    {};
  const targetPath =
    args.Path ||
    args.path ||
    args.TargetFile ||
    args.file_path ||
    '';
  return {
    toolName: String(rawName).trim().toLowerCase(),
    args,
    targetPath: typeof targetPath === 'string' ? targetPath : '',
  };
}

function toRelRepoPath(targetPath) {
  if (!targetPath) return '';
  const abs = path.isAbsolute(targetPath) ? targetPath : path.resolve(ROOT_DIR, targetPath);
  const rel = path.relative(ROOT_DIR, abs).replace(/\\/g, '/');
  if (!rel || rel.startsWith('..') || path.isAbsolute(rel)) return '';
  return rel;
}

function runSecurityGuards(changedFiles) {
  for (const relPath of changedFiles) {
    if (!relPath || isInternalIgnoredPath(relPath)) continue;
    const baseName = path.basename(relPath);

    // 1. Immediate Secret / Env Modification Guard
    if (baseName === '.env' || baseName.startsWith('.env.')) {
      console.error(`[Guard] Alerta: Modificación de archivo de variables de entorno: ${relPath}`);
    }

    if (SECURITY_GUARD_EXEMPT.has(relPath)) continue;

    // 2. Forbidden Keyword Guard in modified source files
    const fullPath = path.resolve(ROOT_DIR, relPath);
    if (!fs.existsSync(fullPath)) continue;
    try {
      if (!fs.statSync(fullPath).isFile()) continue;
      if (/\.(ts|tsx|js|jsx|mjs|cjs)$/i.test(relPath)) {
        const content = fs.readFileSync(fullPath, 'utf8');
        if (content.includes('SUPABASE_SERVICE_ROLE_KEY')) {
          console.error(`[Guard] Alerta de Seguridad: Uso potencial de SUPABASE_SERVICE_ROLE_KEY en ${relPath}`);
        }
        if (/\.(ts|tsx)$/i.test(relPath) && (content.includes('@ts-ignore') || content.includes('@ts-nocheck'))) {
          console.error(`[Guard] Alerta de Calidad: Directiva supresora encontrada en ${relPath}`);
        }
      }
    } catch {
      // ignore read errors
    }
  }
}

let inputData = '';

process.stdin.setEncoding('utf8');
process.stdin.on('data', chunk => {
  inputData += chunk;
});

process.stdin.on('end', () => {
  try {
    const payload = inputData.trim() ? JSON.parse(inputData) : {};
    const sessionId = extractSessionId(payload);
    const { toolName, targetPath } = extractToolInfo(payload);
    const relTarget = toRelRepoPath(targetPath);

    let session = loadSessionState({ rootDir: ROOT_DIR, sessionId });
    const hadPriorSession = Boolean(session);

    // Read-only tools: never mark args.Path as modified; initialize baseline once to preserve pre-existing user changes
    if (toolName && READ_ONLY_TOOLS.has(toolName)) {
      if (!session) {
        session = createFreshSessionState({ rootDir: ROOT_DIR, sessionId });
      }
      saveSessionState(session, { rootDir: ROOT_DIR });
      process.stdout.write(JSON.stringify({}));
      process.exit(0);
      return;
    }

    // Write tools, terminal commands, or unknown tools: compare against real repository snapshot
    const currentSnapshot = captureRepoSnapshot(ROOT_DIR);

    if (!hadPriorSession) {
      // Bootstrap baseline preserving pre-existing user changes while ensuring a first mutation
      // (including long-running terminal commands like Codex CLI or deletions) is NEVER omitted.
      const bootstrapFiles = { ...currentSnapshot.files };
      const now = Date.now();
      const FIRST_CALL_MUTATION_WINDOW_MS = 5 * 60 * 1000; // 5 minutes covers long commands (e.g. codex exec)

      if (WRITE_TOOLS.has(toolName) && relTarget && !isInternalIgnoredPath(relTarget)) {
        delete bootstrapFiles[relTarget];
      } else {
        // Terminal or unknown tool as very first call: never absorb deleted files or files modified
        // within the first-call window into the baseline, while preserving older pre-existing user WIP.
        for (const [f, info] of Object.entries(bootstrapFiles)) {
          if (info.contentHash === '__DELETED__' || (info.mtimeMs && now - info.mtimeMs <= FIRST_CALL_MUTATION_WINDOW_MS)) {
            delete bootstrapFiles[f];
          }
        }
      }

      session = createFreshSessionState({
        rootDir: ROOT_DIR,
        sessionId,
        baseline: {
          ...currentSnapshot,
          files: bootstrapFiles,
        },
      });
    }

    const diff = diffRepoSnapshots(session.baseline, currentSnapshot, ROOT_DIR);
    const changedSet = new Set(diff.changedFiles);

    // Update explicit write records only when the file actually changed vs baseline
    const explicitWrites = { ...(session.explicitWrites || {}) };
    if (WRITE_TOOLS.has(toolName) && relTarget && !isInternalIgnoredPath(relTarget)) {
      const currEntry = currentSnapshot.files[relTarget];
      const baseEntry = (session.baseline.files || {})[relTarget];
      const actuallyChanged =
        changedSet.has(relTarget) ||
        Boolean(currEntry && (!baseEntry || currEntry.contentHash !== baseEntry.contentHash));

      if (actuallyChanged) {
        explicitWrites[relTarget] = {
          toolName,
          contentHash: currEntry ? currEntry.contentHash : '__CHANGED__',
          at: new Date().toISOString(),
        };
        changedSet.add(relTarget);
      }
    }

    // Prune any previously tracked explicit writes that were reverted back to baseline
    for (const prevPath of Object.keys(explicitWrites)) {
      if (!changedSet.has(prevPath)) {
        delete explicitWrites[prevPath];
      }
    }

    session.explicitWrites = explicitWrites;
    saveSessionState(session, { rootDir: ROOT_DIR });

    // Run security guards strictly on files that actually changed in this session
    if (changedSet.size > 0) {
      runSecurityGuards(Array.from(changedSet));
    }
  } catch (err) {
    // Non-blocking fallback
    console.error(`[Hook PostToolUse Warning] ${err.message}`);
  }

  // Contract requirement: PostToolUse expects an empty JSON object on stdout
  process.stdout.write(JSON.stringify({}));
  process.exit(0);
});
