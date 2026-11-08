const fs = require('fs');
const path = require('path');

const outDir = path.resolve('out');

// 1. Load articles
const articlesDataRaw = fs.readFileSync('app/aprende/articlesData.ts', 'utf8');
const articleIds = [];
const articleRegex = /id:\s*['"]([a-z0-9-]+)['"]/g;
let m;
while ((m = articleRegex.exec(articlesDataRaw)) !== null) {
  articleIds.push(m[1]);
}

// 2. Load fish
const fishData = JSON.parse(fs.readFileSync('scripts/fish-data-backup.json', 'utf8'));
const fishIds = fishData.map(f => f.id);

// 3. Static routes
const staticRoutes = [
  '/',
  '/aprende',
  '/atlas',
  '/avisos',
  '/buscador',
  '/calculadoras',
  '/compatibilidad',
  '/contacto',
  '/cookies',
  '/diagnostico',
  '/faq',
  '/glosario',
  '/privacidad',
  '/seguridad',
  '/sobre-nosotros',
  '/terminos',
  '/trucos-y-ahorro'
];

const allRoutes = [
  ...staticRoutes.map(r => ({ path: r, type: 'static_root' })),
  ...articleIds.map(id => ({ path: `/aprende/${id}`, type: 'article' })),
  ...fishIds.map(id => ({ path: `/atlas/${id}`, type: 'fish_profile' }))
];

console.log(`Auditing ${allRoutes.length} pages in out/ directory...`);

const auditResults = [];
const allInternalLinks = new Set();
const missingFiles = [];

allRoutes.forEach(route => {
  let htmlPath;
  if (route.path === '/') {
    htmlPath = path.join(outDir, 'index.html');
  } else {
    // Check both route.html and route/index.html
    const directHtml = path.join(outDir, route.path.replace(/^\//, '') + '.html');
    const nestedHtml = path.join(outDir, route.path.replace(/^\//, ''), 'index.html');
    if (fs.existsSync(directHtml)) {
      htmlPath = directHtml;
    } else if (fs.existsSync(nestedHtml)) {
      htmlPath = nestedHtml;
    } else {
      missingFiles.push(route.path);
      return;
    }
  }

  const html = fs.readFileSync(htmlPath, 'utf8');

  // 1. Title
  const titleMatch = html.match(/<title[^>]*>([^<]*)<\/title>/i);
  const title = titleMatch ? titleMatch[1].trim() : null;

  // 2. Description
  const descMatch = html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']*)["']/i) ||
                    html.match(/<meta[^>]*content=["']([^"']*)["'][^>]*name=["']description["']/i);
  const description = descMatch ? descMatch[1].trim() : null;

  // 3. Canonical
  const canonMatch = html.match(/<link[^>]*rel=["']canonical["'][^>]*href=["']([^"']*)["']/i) ||
                     html.match(/<link[^>]*href=["']([^"']*)["'][^>]*rel=["']canonical["']/i);
  const canonical = canonMatch ? canonMatch[1].trim() : null;

  // 4. Headings
  const h1Matches = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi) || [];
  const h2Matches = html.match(/<h2\b[^>]*>([\s\S]*?)<\/h2>/gi) || [];
  const h3Matches = html.match(/<h3\b[^>]*>([\s\S]*?)<\/h3>/gi) || [];

  // 5. OpenGraph
  const ogTitleMatch = html.match(/<meta[^>]*property=["']og:title["'][^>]*content=["']([^"']*)["']/i);
  const ogDescMatch = html.match(/<meta[^>]*property=["']og:description["'][^>]*content=["']([^"']*)["']/i);
  const ogImageMatch = html.match(/<meta[^>]*property=["']og:image["'][^>]*content=["']([^"']*)["']/i);

  // 6. Robots directive in meta
  const robotsMatch = html.match(/<meta[^>]*name=["']robots["'][^>]*content=["']([^"']*)["']/i);
  const robotsDirective = robotsMatch ? robotsMatch[1] : null;

  // 7. Check for orphaned AdSense ins tags
  const hasOrphanedAdSense = html.includes('data-ad-slot="auto"') || html.includes('class="adsbygoogle"');

  // 8. Collect internal links
  const linkMatches = html.match(/href=["'](\/[^"'#?]*)/g) || [];
  const internalLinks = linkMatches.map(l => l.replace(/^href=["']/, ''));
  internalLinks.forEach(l => allInternalLinks.add(l));

  // 9. Images alt tags check
  const imgMatches = html.match(/<img\b[^>]*>/gi) || [];
  const imagesWithoutAlt = imgMatches.filter(img => !img.includes('alt=') || /alt=["']\s*["']/.test(img));

  // Classification
  const issues = [];
  if (!title) issues.push('Falta <title>');
  if (!description) issues.push('Falta <meta name="description">');
  if (!canonical) issues.push('Falta <link rel="canonical">');
  if (h1Matches.length === 0) issues.push('Falta <h1>');
  if (h1Matches.length > 1) issues.push(`Múltiples <h1> (${h1Matches.length})`);
  if (hasOrphanedAdSense) issues.push('Bloque <ins> AdSense no canónico en body');
  if (imagesWithoutAlt.length > 0) issues.push(`${imagesWithoutAlt.length} imágenes sin alt o con alt vacío`);

  // Expected canonical format: https://pezcode.me/path (or https://pezcode.me for root)
  const expectedCanonical = route.path === '/' ? 'https://pezcode.me' : `https://pezcode.me${route.path}`;
  if (canonical && canonical !== expectedCanonical) {
    issues.push(`Canonical mismatch: obtenido "${canonical}", esperado "${expectedCanonical}"`);
  }

  let classification = 'CORRECTA';
  if (issues.length > 0) {
    classification = issues.some(i => i.includes('Falta <title>') || i.includes('Falta <h1>') || i.includes('Bloque <ins>'))
      ? 'REQUIERE MEJORAS'
      : 'REQUIERE MEJORAS';
  }

  auditResults.push({
    path: route.path,
    type: route.type,
    title,
    titleLength: title ? title.length : 0,
    descriptionLength: description ? description.length : 0,
    canonical,
    h1Count: h1Matches.length,
    h2Count: h2Matches.length,
    h3Count: h3Matches.length,
    hasOgTitle: !!ogTitleMatch,
    hasOgDesc: !!ogDescMatch,
    hasOgImage: !!ogImageMatch,
    robotsDirective,
    imagesCount: imgMatches.length,
    imagesWithoutAltCount: imagesWithoutAlt.length,
    hasOrphanedAdSense,
    issues,
    classification
  });
});

console.log('--- RESUMEN AUDITORÍA DE PÁGINAS ---');
console.log('Total páginas procesadas:', auditResults.length);
console.log('Faltantes físicas en out/:', missingFiles.length);

const classCounts = auditResults.reduce((acc, r) => {
  acc[r.classification] = (acc[r.classification] || 0) + 1;
  return acc;
}, {});
console.log('Clasificación de rutas:', classCounts);

// Check internal links validity
const validPagePaths = new Set(allRoutes.map(r => r.path));
validPagePaths.add('/');
validPagePaths.add('/robots.txt');
validPagePaths.add('/sitemap.xml');

const brokenInternalLinks = [];
allInternalLinks.forEach(link => {
  // Normalize link: remove trailing slash unless it is root
  const normalized = (link.length > 1 && link.endsWith('/')) ? link.slice(0, -1) : link;
  if (!validPagePaths.has(normalized)) {
    // Check if it exists as static asset in out/ (e.g. /favicon.ico, /images/...)
    const assetPath = path.join(outDir, link.replace(/^\//, ''));
    if (!fs.existsSync(assetPath)) {
      brokenInternalLinks.push(link);
    }
  }
});

console.log('Enlaces internos únicos evaluados:', allInternalLinks.size);
console.log('Enlaces internos rotos detectados:', brokenInternalLinks.length);
if (brokenInternalLinks.length > 0) {
  console.log('Detalle de enlaces rotos:', brokenInternalLinks);
}

// Dump full audit JSON
fs.writeFileSync('scripts/audit-fase18-routes-dump.json', JSON.stringify({
  summary: {
    totalPages: auditResults.length,
    classifications: classCounts,
    brokenLinksCount: brokenInternalLinks.length,
    brokenLinks: brokenInternalLinks
  },
  results: auditResults
}, null, 2));

console.log('Reporte completo guardado en scripts/audit-fase18-routes-dump.json');
