/**
 * Deterministic Code State Fingerprinting for PezCode Quality Gate
 * Computes a cryptographic SHA-256 fingerprint representing the exact working tree state:
 *   - Base commit SHA
 *   - Current branch name
 *   - Diff of tracked changes against HEAD
 *   - Content hash of all untracked files not in .gitignore
 *   - Hash of package.json and package-lock.json
 */
const crypto = require('crypto');
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');

function resolveRootDir(rootDir) {
  return rootDir ? path.resolve(rootDir) : (process.env.PEZCODE_HOOK_ROOT ? path.resolve(process.env.PEZCODE_HOOK_ROOT) : ROOT_DIR);
}

function safeExec(command, cwd = ROOT_DIR) {
  try {
    return execSync(command, { cwd, encoding: 'utf8', stdio: ['pipe', 'pipe', 'ignore'] }).trim();
  } catch {
    return '';
  }
}

function hashFile(filePath, rootDir = ROOT_DIR) {
  try {
    const fullPath = path.resolve(rootDir, filePath);
    if (fs.existsSync(fullPath) && fs.statSync(fullPath).isFile()) {
      return crypto.createHash('sha256').update(fs.readFileSync(fullPath)).digest('hex');
    }
  } catch {
    // ignore
  }
  return '';
}

function getFileMtimeMs(filePath, rootDir = ROOT_DIR) {
  try {
    const fullPath = path.resolve(rootDir, filePath);
    if (fs.existsSync(fullPath)) {
      return fs.statSync(fullPath).mtimeMs;
    }
  } catch {
    // ignore
  }
  return 0;
}

function normalizeGitPath(rawPath) {
  let cleaned = rawPath.trim();
  if (cleaned.startsWith('"') && cleaned.endsWith('"')) {
    cleaned = cleaned.slice(1, -1).replace(/\\"/g, '"').replace(/\\\\/g, '\\');
  }
  return cleaned.replace(/\\/g, '/');
}

function isInternalIgnoredPath(relPath) {
  const norm = relPath.replace(/\\/g, '/');
  return (
    norm === '.qa' ||
    norm.startsWith('.qa/') ||
    norm === '.git' ||
    norm.startsWith('.git/') ||
    norm.startsWith('.gemini/')
  );
}

/**
 * Captures a lightweight snapshot of the repository's current Git state and content hashes
 * of all dirty/untracked files (excluding internal .qa/.git artifacts).
 */
function captureRepoSnapshot(rootDirInput) {
  const cwd = resolveRootDir(rootDirInput);
  const head = safeExec('git rev-parse HEAD', cwd) || 'unknown-commit';
  const branch = safeExec('git rev-parse --abbrev-ref HEAD', cwd) || 'unknown-branch';
  const files = {};

  let statusRaw = '';
  try {
    statusRaw = execSync('git status --porcelain -uall', {
      cwd,
      encoding: 'utf8',
      stdio: ['pipe', 'pipe', 'ignore'],
    });
  } catch {
    statusRaw = '';
  }

  if (statusRaw) {
    statusRaw.split(/\r?\n/).forEach(line => {
      if (!line || line.length < 4) return;
      const statusCode = line.slice(0, 2);
      const rawPath = line.slice(3);

      const candidates = rawPath.includes(' -> ')
        ? rawPath.split(' -> ').map(normalizeGitPath)
        : [normalizeGitPath(rawPath)];

      for (const relPath of candidates) {
        if (!relPath || isInternalIgnoredPath(relPath)) continue;
        const fullPath = path.resolve(cwd, relPath);
        const exists = fs.existsSync(fullPath) && fs.statSync(fullPath).isFile();
        files[relPath] = {
          status: statusCode.trim() || 'M',
          contentHash: exists ? hashFile(relPath, cwd) : '__DELETED__',
          mtimeMs: exists ? getFileMtimeMs(relPath, cwd) : 0,
        };
      }
    });
  }

  return {
    capturedAt: Date.now(),
    head,
    branch,
    files,
  };
}

/**
 * Computes net file changes between a baseline snapshot and a current snapshot.
 * - Detects creations, edits, deletions, renames, further edits on pre-existing dirty files,
 *   and committed changes (HEAD movement).
 * - Excludes pre-existing user changes that were not altered further and edits reverted back to baseline.
 */
function diffRepoSnapshots(baseline, current, rootDirInput) {
  const cwd = resolveRootDir(rootDirInput);
  const changedSet = new Set();
  const baseFiles = (baseline && baseline.files) || {};
  const currFiles = (current && current.files) || {};

  const headChanged = Boolean(
    baseline &&
    current &&
    baseline.head &&
    current.head &&
    baseline.head !== 'unknown-commit' &&
    current.head !== 'unknown-commit' &&
    baseline.head !== current.head
  );

  // 1. If commits occurred during the session, capture files touched between baseline HEAD and current HEAD
  if (headChanged) {
    const committedDiff = safeExec(`git diff --name-only ${baseline.head} ${current.head}`, cwd);
    if (committedDiff) {
      committedDiff.split(/\r?\n/).forEach(line => {
        const rel = normalizeGitPath(line);
        if (rel && !isInternalIgnoredPath(rel)) {
          changedSet.add(rel);
        }
      });
    }
  }

  // 2. Compare dirty/untracked file hashes between baseline and current
  const allKeys = new Set([...Object.keys(baseFiles), ...Object.keys(currFiles)]);
  for (const relPath of allKeys) {
    if (isInternalIgnoredPath(relPath)) continue;
    const b = baseFiles[relPath];
    const c = currFiles[relPath];

    if (!b && c) {
      // Newly dirty or created file during this session
      changedSet.add(relPath);
    } else if (b && !c) {
      // File was dirty at baseline and is now clean/gone:
      // If HEAD moved, it was already captured if committed; if HEAD did NOT move, it was reverted/deleted.
      // Check if file exists on disk with a different hash than baseline (e.g., deleted untracked or restored)
      if (!headChanged) {
        const currentDiskHash = fs.existsSync(path.resolve(cwd, relPath))
          ? hashFile(relPath, cwd)
          : '__DELETED__';
        if (currentDiskHash !== b.contentHash) {
          changedSet.add(relPath);
        }
      }
    } else if (b && c && b.contentHash !== c.contentHash) {
      // Pre-existing dirty file was further modified (or deleted) during this session
      changedSet.add(relPath);
    }
  }

  return {
    changedFiles: Array.from(changedSet).sort(),
    headChanged,
    baselineHead: baseline ? baseline.head : null,
    currentHead: current ? current.head : null,
  };
}

function getCodeState(rootDirInput) {
  const cwd = resolveRootDir(rootDirInput);
  const baseCommit = safeExec('git rev-parse HEAD', cwd) || 'unknown-commit';
  const branch = safeExec('git rev-parse --abbrev-ref HEAD', cwd) || 'unknown-branch';
  const trackedDiff = safeExec('git diff HEAD', cwd);
  const trackedDiffHash = crypto.createHash('sha256').update(trackedDiff).digest('hex');

  // List all untracked files that are not ignored by .gitignore
  const untrackedFilesRaw = safeExec('git ls-files --others --exclude-standard', cwd);
  const untrackedFiles = untrackedFilesRaw ? untrackedFilesRaw.split(/\r?\n/).filter(Boolean).sort() : [];

  const untrackedManifest = {};
  const untrackedHasher = crypto.createHash('sha256');
  for (const f of untrackedFiles) {
    const fileContentHash = hashFile(f, cwd);
    untrackedHasher.update(`${f}:${fileContentHash}\n`);
    untrackedManifest[f] = fileContentHash;
  }
  const untrackedFilesHash = untrackedHasher.digest('hex');

  const packageJsonHash = hashFile('package.json', cwd);
  const packageLockHash = hashFile('package-lock.json', cwd);

  // Overall code state fingerprint
  const combined = [
    baseCommit,
    branch,
    trackedDiffHash,
    untrackedFilesHash,
    packageJsonHash,
    packageLockHash,
  ].join(':');

  const codeStateHash = crypto.createHash('sha256').update(combined).digest('hex');

  return {
    baseCommit,
    branch,
    codeStateHash,
    manifest: {
      trackedDiffHash,
      untrackedFilesHash,
      untrackedCount: untrackedFiles.length,
      untrackedFiles: untrackedManifest,
      packageJsonHash,
      packageLockHash,
    },
  };
}

module.exports = {
  getCodeState,
  captureRepoSnapshot,
  diffRepoSnapshots,
  hashFile,
  resolveRootDir,
  isInternalIgnoredPath,
};
