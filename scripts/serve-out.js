/**
 * Hardened Static Server for Next.js Static Export (out/)
 * Used by Playwright E2E tests, local audits and preview.
 * Zero external dependencies. Fully cross-platform Windows/Linux compatible.
 * Security features:
 *   - Strict path traversal prevention (sandbox isolation inside out/)
 *   - Method validation (GET and HEAD only; 405 Method Not Allowed)
 *   - Correct HTTP 404 status code (even when serving 404.html)
 *   - Security headers (nosniff, frame protection, no-cache for test reliability)
 *   - Null-byte and malformed URI protection
 *   - Clean process shutdown hooks
 */
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = parseInt(process.env.PORT || '3000', 10);
const OUT_DIR = path.resolve(__dirname, '..', 'out');

/** Reglas simples de out/_redirects (`/origen /destino código`, con `*` final y `:splat`), como en Cloudflare Pages. */
function loadRedirects() {
  const file = path.join(OUT_DIR, '_redirects');
  if (!fs.existsSync(file)) return [];
  return fs.readFileSync(file, 'utf8').split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('#'))
    .map((line) => {
      const [from, to, status] = line.split(/\s+/);
      return { from, to, status: Number(status) || 302 };
    });
}

const REDIRECTS = loadRedirects();

function findRedirect(requestUrl) {
  const [pathname, query] = requestUrl.split('?');
  for (const { from, to, status } of REDIRECTS) {
    const isWildcard = from.endsWith('/*');
    const matches = isWildcard ? pathname.startsWith(from.slice(0, -1)) : pathname === from;
    if (!matches) continue;
    const target = to.replace(':splat', isWildcard ? pathname.slice(from.length - 1) : '');
    // Dirección absoluta del propio servidor: una ruta como `//otro.com` no puede sacar al visitante.
    return { status, location: `http://127.0.0.1:${PORT}/${target.slice(1)}${query ? `?${query}` : ''}` };
  }
  return null;
}

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
};

/**
 * Resolves a request URL to a safe filesystem path strictly within OUT_DIR.
 * Returns { filePath, is404 } or null if invalid/forbidden.
 */
function resolveSafePath(urlPath) {
  let decoded;
  try {
    decoded = decodeURIComponent(urlPath.split('?')[0]);
  } catch {
    return { error: 400, message: 'Malformed URI' };
  }

  // Prevent null byte injections
  if (decoded.includes('\0')) {
    return { error: 400, message: 'Null bytes forbidden' };
  }

  // Remove leading slashes and normalize
  const safeRelative = path.normalize(decoded).replace(/^(\.\.[\/\\])+/, '');
  const candidatePath = path.resolve(OUT_DIR, safeRelative.replace(/^[\/\\]+/, ''));

  // Strict path traversal containment check
  const relativeToOut = path.relative(OUT_DIR, candidatePath);
  if (relativeToOut.startsWith('..') || path.isAbsolute(relativeToOut)) {
    return { error: 403, message: 'Access Denied: Path Traversal' };
  }

  // 1. Directory -> check index.html
  if (fs.existsSync(candidatePath)) {
    const stat = fs.statSync(candidatePath);
    if (stat.isDirectory()) {
      const idx = path.join(candidatePath, 'index.html');
      if (fs.existsSync(idx) && fs.statSync(idx).isFile()) {
        return { filePath: idx, is404: false };
      }
    } else if (stat.isFile()) {
      return { filePath: candidatePath, is404: false };
    }
  }

  // 2. Next.js export: route.html (e.g. /peces/betta -> out/peces/betta.html)
  const htmlPath = candidatePath + '.html';
  if (fs.existsSync(htmlPath) && fs.statSync(htmlPath).isFile()) {
    return { filePath: htmlPath, is404: false };
  }

  // 3. Nested index.html
  const nestedIdx = path.join(candidatePath, 'index.html');
  if (fs.existsSync(nestedIdx) && fs.statSync(nestedIdx).isFile()) {
    return { filePath: nestedIdx, is404: false };
  }

  // 4. Fallback 404.html (served with real 404 status code)
  const notFoundPath = path.join(OUT_DIR, '404.html');
  if (fs.existsSync(notFoundPath) && fs.statSync(notFoundPath).isFile()) {
    return { filePath: notFoundPath, is404: true };
  }

  return { filePath: null, is404: true };
}

const server = http.createServer((req, res) => {
  // Method validation
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, {
      'Content-Type': 'text/plain; charset=utf-8',
      'Allow': 'GET, HEAD',
      'X-Content-Type-Options': 'nosniff',
    });
    res.end('405 Method Not Allowed');
    return;
  }

  const redirect = findRedirect(req.url || '/');
  if (redirect) {
    res.writeHead(redirect.status, { Location: redirect.location });
    res.end();
    return;
  }

  const resolved = resolveSafePath(req.url || '/');

  if (resolved.error) {
    res.writeHead(resolved.error, {
      'Content-Type': 'text/plain; charset=utf-8',
      'X-Content-Type-Options': 'nosniff',
    });
    res.end(`${resolved.error} ${resolved.message}`);
    return;
  }

  if (!resolved.filePath) {
    res.writeHead(404, {
      'Content-Type': 'text/plain; charset=utf-8',
      'X-Content-Type-Options': 'nosniff',
    });
    res.end('404 Not Found');
    return;
  }

  const ext = path.extname(resolved.filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';
  const statusCode = resolved.is404 ? 404 : 200;

  try {
    const stat = fs.statSync(resolved.filePath);
    const headers = {
      'Content-Type': contentType,
      'Content-Length': stat.size,
      'Cache-Control': 'no-cache, no-store, must-revalidate',
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'SAMEORIGIN',
      'Access-Control-Allow-Origin': '*',
    };

    res.writeHead(statusCode, headers);

    if (req.method === 'HEAD') {
      res.end();
      return;
    }

    const stream = fs.createReadStream(resolved.filePath);
    stream.on('error', (err) => {
      if (!res.headersSent) {
        res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      }
      res.end('500 Stream Error: ' + err.message);
    });
    stream.pipe(res);
  } catch (err) {
    if (!res.headersSent) {
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    }
    res.end('500 Server Error: ' + err.message);
  }
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`[PezCode Hardened Static Server] Serving ${OUT_DIR} at http://127.0.0.1:${PORT}`);
});

// Graceful termination
function shutdown() {
  server.close(() => {
    process.exit(0);
  });
  // Force exit after 3s if connections linger
  setTimeout(() => process.exit(0), 3000);
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
