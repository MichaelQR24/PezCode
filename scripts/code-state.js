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

function safeExec(command) {
  try {
    return execSync(command, { cwd: ROOT_DIR, encoding: 'utf8', stdio: ['pipe', 'pipe', 'ignore'] }).trim();
  } catch {
    return '';
  }
}

function hashFile(filePath) {
  try {
    const fullPath = path.resolve(ROOT_DIR, filePath);
    if (fs.existsSync(fullPath) && fs.statSync(fullPath).isFile()) {
      return crypto.createHash('sha256').update(fs.readFileSync(fullPath)).digest('hex');
    }
  } catch {
    // ignore
  }
  return '';
}

function getCodeState() {
  const baseCommit = safeExec('git rev-parse HEAD') || 'unknown-commit';
  const branch = safeExec('git rev-parse --abbrev-ref HEAD') || 'unknown-branch';
  const trackedDiff = safeExec('git diff HEAD');
  const trackedDiffHash = crypto.createHash('sha256').update(trackedDiff).digest('hex');

  // List all untracked files that are not ignored by .gitignore
  const untrackedFilesRaw = safeExec('git ls-files --others --exclude-standard');
  const untrackedFiles = untrackedFilesRaw ? untrackedFilesRaw.split(/\r?\n/).filter(Boolean).sort() : [];

  const untrackedManifest = {};
  const untrackedHasher = crypto.createHash('sha256');
  for (const f of untrackedFiles) {
    const fileContentHash = hashFile(f);
    untrackedHasher.update(`${f}:${fileContentHash}\n`);
    untrackedManifest[f] = fileContentHash;
  }
  const untrackedFilesHash = untrackedHasher.digest('hex');

  const packageJsonHash = hashFile('package.json');
  const packageLockHash = hashFile('package-lock.json');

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
};
