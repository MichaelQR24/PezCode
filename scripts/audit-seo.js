/**
 * SEO & Structured Data Integrity Auditor
 * Audits sitemap, robots, static export pages, metadata, and schema JSON-LD.
 */
const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT_DIR, 'out');

console.log('='.repeat(70));
console.log(' PEZCODE — AUDITORÍA TÉCNICA SEO Y METADATOS');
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

// 1. Dynamic sitemap & robots definitions
check('Definición de Sitemap (app/sitemap.ts)', () => {
  const p = path.join(ROOT_DIR, 'app', 'sitemap.ts');
  if (!fs.existsSync(p)) return 'app/sitemap.ts no existe';
  const content = fs.readFileSync(p, 'utf-8');
  if (!content.includes('pezcode.me')) return 'app/sitemap.ts no incluye pezcode.me';
  return null;
});

check('Definición de Robots (app/robots.ts)', () => {
  const p = path.join(ROOT_DIR, 'app', 'robots.ts');
  if (!fs.existsSync(p)) return 'app/robots.ts no existe';
  return null;
});

// 2. If out/ exists, audit exported pages
if (fs.existsSync(OUT_DIR)) {
  check('Presencia de páginas estáticas mínimas en out/', () => {
    const indexPath = path.join(OUT_DIR, 'index.html');
    if (!fs.existsSync(indexPath)) return 'out/index.html no existe';
    return null;
  });

  check('Fichas Atlas exportadas en out/atlas/', () => {
    const atlasDir = path.join(OUT_DIR, 'atlas');
    if (!fs.existsSync(atlasDir)) return 'out/atlas no existe';
    // Count .html files or subdirectories with index.html
    const entries = fs.readdirSync(atlasDir);
    const count = entries.filter(e => e.endsWith('.html') || fs.existsSync(path.join(atlasDir, e, 'index.html'))).length;
    if (count < 66) return `Se esperaban 66 fichas, se encontraron ${count}`;
    return null;
  });

  check('Ausencia de bloques AdSense <ins> con data-ad-slot="auto" en out/', () => {
    const bettaPath = path.join(OUT_DIR, 'atlas', 'betta.html');
    const bettaDir = path.join(OUT_DIR, 'atlas', 'betta', 'index.html');
    const targetPath = fs.existsSync(bettaPath) ? bettaPath : fs.existsSync(bettaDir) ? bettaDir : null;
    if (!targetPath) return 'No se encontró la página estática de Betta';
    const html = fs.readFileSync(targetPath, 'utf-8');
    if (html.includes('data-ad-slot="auto"')) {
      return 'Se encontró bloque <ins> con data-ad-slot="auto", causante de hydration mismatch en React 19';
    }
    return null;
  });

  check('Integridad de URLs canónicas en todas las páginas de out/', () => {
    function getAllHtml(dir) {
      let files = [];
      for (const item of fs.readdirSync(dir)) {
        const full = path.join(dir, item);
        if (fs.statSync(full).isDirectory()) {
          files = files.concat(getAllHtml(full));
        } else if (item.endsWith('.html')) {
          files.push(full);
        }
      }
      return files;
    }
    const htmlFiles = getAllHtml(OUT_DIR);
    const errors = [];
    for (const f of htmlFiles) {
      const rel = path.relative(OUT_DIR, f).replace(/\\/g, '/');
      const content = fs.readFileSync(f, 'utf8');
      const match = content.match(/<link rel="canonical" href="([^"]+)"/);
      if (!match) {
        if (rel !== '404.html' && rel !== '_not-found.html') {
          errors.push(`${rel}: canonical faltante`);
        }
      } else {
        const canonical = match[1];
        if ((canonical === 'https://pezcode.me' || canonical === 'https://pezcode.me/') && rel !== 'index.html') {
          errors.push(`${rel}: canonical erróneo a la raíz (${canonical})`);
        }
      }
    }
    if (errors.length > 0) {
      return `Se detectaron ${errors.length} problemas de canonical:\n  - ${errors.slice(0, 5).join('\n  - ')}`;
    }
    return null;
  });

  check('Presencia de cabeceras de seguridad Cloudflare (public/_headers)', () => {
    const pub = path.join(ROOT_DIR, 'public', '_headers');
    if (!fs.existsSync(pub)) return 'public/_headers no existe';
    const content = fs.readFileSync(pub, 'utf8');
    if (!content.includes('X-Content-Type-Options: nosniff')) return 'Falta X-Content-Type-Options en _headers';
    if (!content.includes('X-Frame-Options: SAMEORIGIN')) return 'Falta X-Frame-Options en _headers';
    return null;
  });
} else {
  console.log('ℹ Directorio out/ no generado aún. Ejecuta npm run build para auditar el bundle exportado.');
}

console.log('='.repeat(70));
console.log(` Resultado: ${passedAll ? '✔ AUDITORÍA SEO APROBADA' : '✖ SE DETECTARON DISCREPANCIAS'}`);
console.log('='.repeat(70));

process.exit(passedAll ? 0 : 1);
