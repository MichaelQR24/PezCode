/**
 * Verificación en vivo de Cloudflare Pages Preview contra la URL real desplegada.
 */
const previewUrl = 'https://8d0b871b.pezcode.pages.dev';

async function verifyPreview() {
  console.log('='.repeat(70));
  console.log(' VERIFICACIÓN EN VIVO: CLOUDFLARE PAGES PREVIEW');
  console.log(' URL:', previewUrl);
  console.log('='.repeat(70));

  // 1. Cabeceras en la raíz
  const rootRes = await fetch(previewUrl, { method: 'GET' });
  console.log('\n--- CABECERAS HTTP EN RAIZ (/) ---');
  console.log('Status HTTP:', rootRes.status);
  console.log('X-Robots-Tag:', rootRes.headers.get('x-robots-tag'));
  console.log('X-Content-Type-Options:', rootRes.headers.get('x-content-type-options'));
  console.log('X-Frame-Options:', rootRes.headers.get('x-frame-options'));
  console.log('Referrer-Policy:', rootRes.headers.get('referrer-policy'));
  console.log('CF-Ray:', rootRes.headers.get('cf-ray'));

  const rootHtml = await rootRes.text();
  const canonicalMatch = rootHtml.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i);
  console.log('Etiqueta Canonical en Home:', canonicalMatch ? canonicalMatch[1] : 'NO ENCONTRADA');

  // 2. Comprobación de rutas clave
  const routes = [
    '/atlas',
    '/atlas/betta',
    '/atlas/ancistrus',
    '/atlas/neon-tetra',
    '/aprende',
    '/aprende/ciclado',
    '/aprende/ich',
    '/calculadoras',
    '/compatibilidad',
    '/diagnostico',
    '/sitemap.xml',
    '/robots.txt'
  ];

  console.log('\n--- VERIFICACIÓN DE RUTAS CLAVE Y HISTORIAS ---');
  for (const r of routes) {
    const res = await fetch(previewUrl + r);
    const text = await res.text();
    const hasStory = text.includes('detras-del-cristal') || text.includes('Detrás del Cristal');
    const isFishDetail = r.startsWith('/atlas/') && r !== '/atlas';
    console.log(
      r.padEnd(24),
      '-> Status:', res.status,
      '| Bytes:', text.length,
      isFishDetail ? `| «Detrás del Cristal»: ${hasStory ? 'PRESENTE' : 'AUSENTE'}` : ''
    );
  }
}

verifyPreview();
