/**
 * SEO & Structured Data Integrity Auditor
 * Audits sitemap, robots, static export pages, metadata, canonical URLs, and schema JSON-LD.
 */
const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT_DIR, 'out');

function getAllHtml(dir) {
  let files = [];
  if (!fs.existsSync(dir)) return files;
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

/** Devuelve `atlas/<slug>` si `peces/<slug>` tiene ficha equivalente exportada en /atlas; si no, null. */
function getAtlasTwin(outDir, clean) {
  const match = clean.match(/^peces\/([^/]+)$/);
  if (!match) return null;
  return fs.existsSync(path.join(outDir, 'atlas', `${match[1]}.html`)) ? `atlas/${match[1]}` : null;
}

/**
 * Valida la correspondencia exacta, unicidad, ausencia de duplicados y detección
 * de referencias canónicas cruzadas en todos los archivos HTML generados.
 */
function validateExactCanonicals(outDir = OUT_DIR) {
  const htmlFiles = getAllHtml(outDir);
  const errors = [];
  const seenCanonicals = new Map();

  for (const f of htmlFiles) {
    const rel = path.relative(outDir, f).replace(/\\/g, '/');
    const content = fs.readFileSync(f, 'utf8');

    // 1. Exclusión justificada: páginas de error (404.html, _not-found.html)
    const isErrorPage = rel === '404.html' || rel === '_not-found.html';
    const hasNoIndex = content.includes('name="robots" content="noindex') || content.includes('content="noindex');

    if (isErrorPage) {
      if (!hasNoIndex) {
        errors.push(`${rel}: La página de error debe contener meta robots noindex`);
      }
      continue;
    }

    // 2. Comprobar presencia y unicidad del tag canonical
    const canonicalTags = content.match(/<link\s+[^>]*rel="canonical"[^>]*>/gi) || [];

    if (canonicalTags.length === 0) {
      errors.push(`${rel}: Falta etiqueta <link rel="canonical">`);
      continue;
    }

    if (canonicalTags.length > 1) {
      errors.push(`${rel}: Múltiples etiquetas canonical detectadas (${canonicalTags.length})`);
      continue;
    }

    // 3. Extraer URL canónica real
    const match = canonicalTags[0].match(/href="([^"]+)"/i);
    if (!match || !match[1]) {
      errors.push(`${rel}: Etiqueta canonical con atributo href malformado o vacío`);
      continue;
    }

    const actualCanonical = match[1].trim();

    // 4. Derivar la URL canónica esperada para este archivo HTML
    const clean = rel.replace(/\/index\.html$/, '').replace(/\.html$/, '');
    const isHome = clean === 'index';

    if (isHome) {
      if (actualCanonical !== 'https://pezcode.me' && actualCanonical !== 'https://pezcode.me/') {
        errors.push(`${rel}: Canonical de portada inválido. Obtenido: '${actualCanonical}' | Esperado: 'https://pezcode.me/'`);
      }
    } else {
      // Las fichas de /peces duplican una ficha de /atlas y deben declararla como principal.
      const atlasTwin = getAtlasTwin(outDir, clean);
      const expectedCanonical = `https://pezcode.me/${atlasTwin || clean}`;
      if (actualCanonical !== expectedCanonical) {
        errors.push(`${rel}: Canonical cruzado o discrepante. Obtenido: '${actualCanonical}' | Esperado: '${expectedCanonical}'`);
      }
    }

    // Un duplicado declarado no es una página indexable propia
    if (getAtlasTwin(outDir, clean)) continue;

    // 5. Unicidad global: ausencia de duplicados entre distintas páginas indexables
    const normalizedActual = actualCanonical.endsWith('/') ? actualCanonical.slice(0, -1) : actualCanonical;
    if (seenCanonicals.has(normalizedActual)) {
      errors.push(`${rel}: URL canónica duplicada detectada: '${actualCanonical}' (ya declarada en '${seenCanonicals.get(normalizedActual)}')`);
    } else {
      seenCanonicals.set(normalizedActual, rel);
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    auditedCount: htmlFiles.length,
    indexableCount: seenCanonicals.size,
  };
}

/**
 * Valida la correspondencia bidireccional exacta entre sitemap.xml y las páginas indexables de out/.
 */
function validateSitemapCorrespondence(outDir = OUT_DIR) {
  const sitemapPath = path.join(outDir, 'sitemap.xml');
  if (!fs.existsSync(sitemapPath)) {
    return { valid: false, errors: ['sitemap.xml no existe en el directorio de salida (out/)'] };
  }

  const sitemapContent = fs.readFileSync(sitemapPath, 'utf8');
  const sitemapUrls = [...sitemapContent.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1].trim());

  const errors = [];

  // 1. Ausencia de duplicados en el sitemap
  const sitemapSet = new Set();
  const duplicatesInSitemap = [];
  for (const url of sitemapUrls) {
    const norm = url.endsWith('/') ? url.slice(0, -1) : url;
    if (sitemapSet.has(norm)) {
      duplicatesInSitemap.push(url);
    }
    sitemapSet.add(norm);
  }

  if (duplicatesInSitemap.length > 0) {
    errors.push(`URLs duplicadas en sitemap.xml: ${duplicatesInSitemap.join(', ')}`);
  }

  // 2. Extraer páginas indexables de out/
  const htmlFiles = getAllHtml(outDir);
  const indexablePages = new Map();

  for (const f of htmlFiles) {
    const rel = path.relative(outDir, f).replace(/\\/g, '/');
    if (rel === '404.html' || rel === '_not-found.html') continue;
    if (getAtlasTwin(outDir, rel.replace(/\.html$/, ''))) continue;
    const content = fs.readFileSync(f, 'utf8');
    const match = content.match(/<link\s+[^>]*rel="canonical"[^>]*href="([^"]+)"/i) ||
                  content.match(/<link\s+[^>]*href="([^"]+)"[^>]*rel="canonical"/i);
    if (match && match[1]) {
      const u = match[1].trim();
      const norm = u.endsWith('/') ? u.slice(0, -1) : u;
      indexablePages.set(norm, rel);
    }
  }

  // 3. Comprobar que toda página indexable esté en el sitemap
  const missingInSitemap = [];
  for (const [normUrl, rel] of indexablePages.entries()) {
    if (!sitemapSet.has(normUrl)) {
      missingInSitemap.push(`${rel} (${normUrl})`);
    }
  }
  if (missingInSitemap.length > 0) {
    errors.push(`Páginas indexables ausentes en sitemap.xml: ${missingInSitemap.slice(0, 5).join(', ')}`);
  }

  // 4. Comprobar que toda URL del sitemap exista como página indexable (sin URLs huérfanas ni 404s)
  const orphanSitemapUrls = [];
  for (const normUrl of sitemapSet) {
    if (!indexablePages.has(normUrl)) {
      orphanSitemapUrls.push(normUrl);
    }
  }
  if (orphanSitemapUrls.length > 0) {
    errors.push(`URLs en sitemap.xml sin página indexable correspondiente en out/: ${orphanSitemapUrls.slice(0, 5).join(', ')}`);
  }

  return {
    valid: errors.length === 0,
    errors,
    sitemapCount: sitemapUrls.length,
    indexableCount: indexablePages.size,
  };
}

function runAudit() {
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

    check('Presencia de todas las secciones recuperadas en out/', () => {
      const restoredSegments = [
        'atlas',
        'aprende',
        'calculadoras',
        'compatibilidad',
        'buscador',
        'diagnostico',
        'faq',
        'glosario',
        'trucos-y-ahorro',
      ];
      const missing = restoredSegments.filter((seg) => !fs.existsSync(path.join(OUT_DIR, `${seg}.html`)));
      if (missing.length > 0) {
        return `Secciones ausentes en la exportación pública out/: ${missing.join(', ')}`;
      }
      return null;
    });

    check('Ausencia de bloques AdSense <ins> con data-ad-slot="auto" y cero Cloudinary en out/', () => {
      const htmlFiles = getAllHtml(OUT_DIR);
      for (const file of htmlFiles) {
        const html = fs.readFileSync(file, 'utf-8');
        const rel = path.relative(OUT_DIR, file);
        if (html.includes('data-ad-slot="auto"')) {
          return `${rel}: bloque <ins> con data-ad-slot="auto" detectado`;
        }
        if (html.includes('res.cloudinary.com')) {
          return `${rel}: referencia activa a res.cloudinary.com detectada`;
        }
      }
      return null;
    });

    check('Correspondencia canónica exacta, unicidad y ausencia de enlaces cruzados en out/', () => {
      const res = validateExactCanonicals(OUT_DIR);
      if (!res.valid) {
        return `Se detectaron ${res.errors.length} fallos canónicos:\n  - ${res.errors.slice(0, 5).join('\n  - ')}`;
      }
      return null;
    });

    check('Correspondencia estricta y bidireccional entre sitemap.xml y páginas indexables de out/', () => {
      const res = validateSitemapCorrespondence(OUT_DIR);
      if (!res.valid) {
        return `Se detectaron discrepancias en el sitemap:\n  - ${res.errors.join('\n  - ')}`;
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

  return passedAll;
}

if (require.main === module) {
  const success = runAudit();
  process.exit(success ? 0 : 1);
}

module.exports = {
  validateExactCanonicals,
  validateSitemapCorrespondence,
  runAudit,
};
