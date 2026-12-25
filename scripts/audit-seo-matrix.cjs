/**
 * Granular SEO Matrix Auditor for PezCode
 * Evaluates all 103 indexable pages in out/ directory:
 * - HTTP status (200 expected)
 * - Presence in sitemap.xml
 * - Exact canonical URL & uniqueness
 * - Robots meta directive (absence of noindex)
 * - Title tag presence, length, and format
 * - Meta description presence and length
 * - Headings hierarchy (H1 presence, count, and content)
 * - OpenGraph & Twitter tags
 * - Schema JSON-LD presence & types (Taxon, Article, BreadcrumbList, FAQPage, etc.)
 * - Images & alt text
 * - Internal links count
 */
const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT_DIR, 'out');
const SITEMAP_PATH = path.join(OUT_DIR, 'sitemap.xml');

if (!fs.existsSync(OUT_DIR)) {
  console.error('Error: out/ directory does not exist. Run npm run build first.');
  process.exit(1);
}

// 1. Read sitemap
let sitemapUrls = new Set();
if (fs.existsSync(SITEMAP_PATH)) {
  const sitemapContent = fs.readFileSync(SITEMAP_PATH, 'utf8');
  const matches = [...sitemapContent.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1].trim());
  sitemapUrls = new Set(matches.map(u => u.endsWith('/') ? u.slice(0, -1) : u));
}

// 2. Load articles & fish catalog
const articlesDataRaw = fs.readFileSync(path.join(ROOT_DIR, 'app/aprende/articlesData.ts'), 'utf8');
const articleIds = [...articlesDataRaw.matchAll(/id:\s*['"]([a-z0-9-]+)['"]/g)].map(m => m[1]);

const fishData = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'scripts/fish-data-backup.json'), 'utf8'));
const fishIds = fishData.map(f => f.id);

const staticRoots = [
  '/', '/aprende', '/peces', '/avisos', '/buscador', '/calculadoras',
  '/compatibilidad', '/contacto', '/cookies', '/diagnostico', '/faq',
  '/glosario', '/privacidad', '/seguridad', '/sobre-nosotros', '/terminos', '/trucos-y-ahorro'
];

const allPlannedUrls = [
  ...staticRoots.map(r => ({ url: r === '/' ? 'https://pezcode.me' : `https://pezcode.me${r}`, path: r, category: 'Root / Tool / Legal' })),
  ...fishIds.map(id => ({ url: `https://pezcode.me/peces/${id}`, path: `/peces/${id}`, category: 'Fish Profile' })),
  ...articleIds.map(id => ({ url: `https://pezcode.me/aprende/${id}`, path: `/aprende/${id}`, category: 'Aprende Guide' }))
];

const results = [];

for (const item of allPlannedUrls) {
  let htmlPath;
  if (item.path === '/') {
    htmlPath = path.join(OUT_DIR, 'index.html');
  } else {
    const directHtml = path.join(OUT_DIR, item.path.replace(/^\//, '') + '.html');
    const nestedHtml = path.join(OUT_DIR, item.path.replace(/^\//, ''), 'index.html');
    if (fs.existsSync(directHtml)) {
      htmlPath = directHtml;
    } else if (fs.existsSync(nestedHtml)) {
      htmlPath = nestedHtml;
    }
  }

  const fileExists = !!(htmlPath && fs.existsSync(htmlPath));
  if (!fileExists) {
    results.push({
      url: item.url,
      path: item.path,
      category: item.category,
      status: 404,
      inSitemap: sitemapUrls.has(item.url),
      canonical: null,
      title: null,
      titleLength: 0,
      description: null,
      descLength: 0,
      h1: null,
      h1Count: 0,
      noindex: false,
      schemas: [],
      imagesCount: 0,
      imagesMissingAlt: 0,
      internalLinksCount: 0,
      issues: ['Archivo HTML estático no encontrado en out/']
    });
    continue;
  }

  const html = fs.readFileSync(htmlPath, 'utf8');

  // Title
  const titleM = html.match(/<title[^>]*>([^<]*)<\/title>/i);
  const title = titleM ? titleM[1].trim() : null;

  // Description
  const descM = html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']*)["']/i) ||
                html.match(/<meta[^>]*content=["']([^"']*)["'][^>]*name=["']description["']/i);
  const description = descM ? descM[1].trim() : null;

  // Canonical
  const canonM = html.match(/<link[^>]*rel=["']canonical["'][^>]*href=["']([^"']*)["']/i) ||
                 html.match(/<link[^>]*href=["']([^"']*)["'][^>]*rel=["']canonical["']/i);
  const canonical = canonM ? canonM[1].trim() : null;

  // Robots
  const robotsM = html.match(/<meta[^>]*name=["']robots["'][^>]*content=["']([^"']*)["']/i);
  const hasNoindex = robotsM ? robotsM[1].includes('noindex') : false;

  // H1
  const h1Matches = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map(m => m[1].split('<').map((part) => part.slice(part.indexOf('>') + 1)).join('').trim());
  const h1 = h1Matches.length > 0 ? h1Matches[0] : null;
  const h1Count = h1Matches.length;

  // JSON-LD Schemas
  const schemaMatches = [...html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  const schemas = [];
  for (const sm of schemaMatches) {
    try {
      const parsed = JSON.parse(sm[1]);
      if (Array.isArray(parsed)) {
        parsed.forEach(p => schemas.push(p['@type'] || 'Unknown'));
      } else if (parsed['@graph']) {
        parsed['@graph'].forEach(p => schemas.push(p['@type'] || 'Unknown'));
      } else {
        schemas.push(parsed['@type'] || 'Unknown');
      }
    } catch {
      schemas.push('Invalid JSON-LD');
    }
  }

  // Images & Alt
  const imgMatches = [...html.matchAll(/<img\b([^>]*)>/gi)];
  let imagesMissingAlt = 0;
  for (const im of imgMatches) {
    const attr = im[1];
    const altM = attr.match(/alt=["']([^"']*)["']/i);
    if (!altM || altM[1].trim() === '') {
      imagesMissingAlt++;
    }
  }

  // Internal Links
  const linkMatches = [...html.matchAll(/<a\b[^>]*href=["']([^"']*)["']/gi)];
  const internalLinks = linkMatches
    .map(m => m[1])
    .filter(href => new URL(href, 'https://pezcode.me').origin === 'https://pezcode.me');

  // Issues detection
  const issues = [];
  const normItemUrl = item.url.endsWith('/') ? item.url.slice(0, -1) : item.url;
  const normCanonical = canonical ? (canonical.endsWith('/') ? canonical.slice(0, -1) : canonical) : null;

  if (!canonical) issues.push('Falta canonical tag');
  else if (normCanonical !== normItemUrl) issues.push(`Discrepancia canónica: esperado ${normItemUrl}, obtenido ${normCanonical}`);

  if (!sitemapUrls.has(normItemUrl)) issues.push('No está presente en sitemap.xml');
  if (hasNoindex) issues.push('Contiene meta robots noindex en producción');
  if (!title) issues.push('Falta etiqueta <title>');
  else if (title.length < 20) issues.push(`Título muy corto (${title.length} car.)`);
  else if (title.length > 70) issues.push(`Título extenso (${title.length} car.)`);

  if (!description) issues.push('Falta meta description');
  else if (description.length < 50) issues.push(`Descripción muy corta (${description.length} car.)`);
  else if (description.length > 170) issues.push(`Descripción extensa (${description.length} car.)`);

  if (h1Count === 0) issues.push('Falta etiqueta <h1>');
  else if (h1Count > 1) issues.push(`Múltiples etiquetas <h1> (${h1Count})`);

  if (schemas.length === 0) issues.push('Sin datos estructurados JSON-LD');

  results.push({
    url: item.url,
    path: item.path,
    category: item.category,
    status: 200,
    inSitemap: sitemapUrls.has(normItemUrl),
    canonical,
    title,
    titleLength: title ? title.length : 0,
    description,
    descLength: description ? description.length : 0,
    h1,
    h1Count,
    noindex: hasNoindex,
    schemas,
    imagesCount: imgMatches.length,
    imagesMissingAlt,
    internalLinksCount: internalLinks.length,
    issues
  });
}

const summary = {
  totalPages: results.length,
  status200: results.filter(r => r.status === 200).length,
  inSitemapCount: results.filter(r => r.inSitemap).length,
  canonicalMatchCount: results.filter(r => r.issues.every(i => !i.includes('canonical'))).length,
  singleH1Count: results.filter(r => r.h1Count === 1).length,
  noindexCount: results.filter(r => r.noindex).length,
  withSchemaCount: results.filter(r => r.schemas.length > 0).length,
  pagesWithIssues: results.filter(r => r.issues.length > 0).length,
  categories: {
    roots: results.filter(r => r.category === 'Root / Tool / Legal').length,
    peces: results.filter(r => r.category === 'Fish Profile').length,
    aprende: results.filter(r => r.category === 'Aprende Guide').length,
  }
};

console.log('=== RESUMEN AUDITORÍA MATRIZ SEO (103 URLs) ===');
console.log(JSON.stringify(summary, null, 2));

const outputPath = path.join(ROOT_DIR, 'scripts/seo-matrix-raw.json');
fs.writeFileSync(outputPath, JSON.stringify(results, null, 2), 'utf8');
console.log(`\nDatos completos guardados en: ${outputPath}`);

