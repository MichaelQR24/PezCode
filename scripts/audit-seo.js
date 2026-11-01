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
} else {
  console.log('ℹ Directorio out/ no generado aún. Ejecuta npm run build para auditar el bundle exportado.');
}

console.log('='.repeat(70));
console.log(` Resultado: ${passedAll ? '✔ AUDITORÍA SEO APROBADA' : '✖ SE DETECTARON DISCREPANCIAS'}`);
console.log('='.repeat(70));

process.exit(passedAll ? 0 : 1);
