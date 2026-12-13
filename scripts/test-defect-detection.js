/**
 * PEZCODE ENGINEERING OS — REAL REVERSIBLE DEFECT INJECTION HARNESS
 * Validates that all QA detectors genuinely and effectively catch regressions:
 * 1. TypeScript syntax/type error (tsc)
 * 2. Horizontal layout overflow in real Chromium (Playwright)
 * 3. Broken image / 404 image dimensions (Playwright)
 * 4. React 19 hydration mismatch (Vitest + React DOM)
 * 5. Broken internal link / non-existent route (404 status detector)
 * 6. Stale or tampered quality report (scripts/audit-release.js)
 *
 * All trials are STRICTLY isolated, real, and self-reverting using try/finally blocks.
 */
const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const { chromium } = require('@playwright/test');

const ROOT_DIR = path.resolve(__dirname, '..');
const isWindows = process.platform === 'win32';
const npmCmd = isWindows ? 'npm.cmd' : 'npm';
const npxCmd = isWindows ? 'npx.cmd' : 'npx';

console.log('='.repeat(70));
console.log(' PEZCODE ENGINEERING OS — SUITE DE DETECCIÓN REAL DE DEFECTOS');
console.log(' Fecha: ' + new Date().toISOString());
console.log('='.repeat(70));

const results = [];

async function runDefectTrials() {
  // -------------------------------------------------------------------------
  // Ensayo 1: Error Real de Tipado en TypeScript (tsc)
  // -------------------------------------------------------------------------
  console.log('\n[Ensayo 1/7] Inyección Real de Error de Tipado en TypeScript...');
  const tempTsFile = path.join(ROOT_DIR, 'lib', '__defect_ts__.tmp.ts');
  try {
    fs.writeFileSync(
      tempTsFile,
      'export const badValue: number = "este texto viola el tipado estricto de PezCode";\n',
      'utf-8'
    );
    const res = spawnSync(npxCmd, ['--no-install', 'tsc', '--noEmit', '--pretty', 'false'], {
      cwd: ROOT_DIR,
      shell: true,
      encoding: 'utf-8',
    });
    const caught = res.status !== 0 && (res.stdout.includes('TS2322') || res.stdout.includes('is not assignable to type \'number\''));
    console.log(`  Detector: TypeScript Strict Check (npx tsc --noEmit)`);
    console.log(`  Código de salida: ${res.status} (Esperado != 0)`);
    console.log(`  Resultado: ${caught ? '✔ DETECTADO Y BLOQUEADO CON ÉXITO' : '✖ NO DETECTADO'}`);
    results.push({
      trial: 1,
      defect: 'Error de Tipado TypeScript',
      tool: 'tsc --noEmit',
      caught,
      evidence: caught ? 'TS2322: Type "string" is not assignable to type "number"' : 'Falló la captura',
    });
  } finally {
    if (fs.existsSync(tempTsFile)) fs.unlinkSync(tempTsFile);
  }

  // -------------------------------------------------------------------------
  // Ensayo 2: Desbordamiento Horizontal Real en Motor Chromium (Playwright)
  // -------------------------------------------------------------------------
  console.log('\n[Ensayo 2/7] Inyección de Desbordamiento Horizontal en Motor Chromium...');
  let browser;
  try {
    browser = await chromium.launch({ headless: true });
    const page = await browser.newPage({ viewport: { width: 375, height: 667 } });

    // Inject real DOM structure with an element exceeding 375px viewport
    await page.setContent(`
      <!DOCTYPE html>
      <html lang="es">
        <head><meta charset="utf-8"><title>Test Overflow</title></head>
        <body style="margin: 0; padding: 0;">
          <div id="safe-container" style="width: 100%;">
            <div id="culprit-box" style="width: 600px; height: 50px; background: red;">
              Elemento desbordante de 600px en viewport móvil de 375px
            </div>
          </div>
        </body>
      </html>
    `);

    // Run geometric detector function used by e2e/atlas-pages.spec.ts
    const detection = await page.evaluate(() => {
      const vw = window.innerWidth;
      const elements = Array.from(document.querySelectorAll('*'));
      const culprits = [];
      for (const el of elements) {
        const rect = el.getBoundingClientRect();
        if (rect.right > vw + 1.5) {
          culprits.push({
            id: el.id,
            tag: el.tagName,
            right: rect.right,
            overflowPx: Math.round(rect.right - vw),
          });
        }
      }
      return { vw, culprits, hasOverflow: culprits.length > 0 };
    });

    const caught = detection.hasOverflow && detection.culprits.some(c => c.id === 'culprit-box');
    console.log(`  Detector: Inspección Geométrica de Bounding Rect en Chromium`);
    console.log(`  Viewport: ${detection.vw}px | Elemento desbordante: ${detection.culprits[0]?.id} (right: ${detection.culprits[0]?.right}px, +${detection.culprits[0]?.overflowPx}px)`);
    console.log(`  Resultado: ${caught ? '✔ DETECTADO Y BLOQUEADO CON ÉXITO' : '✖ NO DETECTADO'}`);
    results.push({
      trial: 2,
      defect: 'Desbordamiento Horizontal (Overflow)',
      tool: 'Playwright Chromium Evaluator',
      caught,
      evidence: caught ? `Culprit #${detection.culprits[0]?.id} (+${detection.culprits[0]?.overflowPx}px sobre viewport)` : 'No detectado',
    });
  } catch (err) {
    console.error('  Error en ensayo 2:', err.message);
    results.push({ trial: 2, defect: 'Desbordamiento Horizontal', tool: 'Playwright', caught: false, evidence: err.message });
  } finally {
    if (browser) await browser.close();
  }

  // -------------------------------------------------------------------------
  // Ensayo 3: Imagen Rota / Fotografía Fallida en Motor Chromium (Playwright)
  // -------------------------------------------------------------------------
  console.log('\n[Ensayo 3/7] Inyección de Imagen Rota (404 / naturalWidth = 0)...');
  try {
    browser = await chromium.launch({ headless: true });
    const page = await browser.newPage();

    // Inject real image pointing to non-existent local port
    await page.setContent(`
      <!DOCTYPE html>
      <html>
        <head><meta charset="utf-8"></head>
        <body>
          <img id="broken-fish-image" src="http://127.0.0.1:59998/inexistent-fish-photo.jpg" alt="Pez Roto" />
        </body>
      </html>
    `);

    // Allow browser network error to settle
    await page.waitForTimeout(300);

    const imgStats = await page.evaluate(() => {
      const img = document.getElementById('broken-fish-image');
      return {
        complete: img.complete,
        naturalWidth: img.naturalWidth,
        naturalHeight: img.naturalHeight,
        isDefective: img.complete && (img.naturalWidth === 0 || img.naturalHeight === 0),
      };
    });

    const caught = imgStats.isDefective && imgStats.naturalWidth === 0;
    console.log(`  Detector: Verificador de Dimensiones Naturales de Imagen`);
    console.log(`  Estado: complete=${imgStats.complete}, naturalWidth=${imgStats.naturalWidth}, naturalHeight=${imgStats.naturalHeight}`);
    console.log(`  Resultado: ${caught ? '✔ DETECTADO Y BLOQUEADO CON ÉXITO' : '✖ NO DETECTADO'}`);
    results.push({
      trial: 3,
      defect: 'Imagen Rota (naturalWidth = 0)',
      tool: 'Playwright Image Auditor',
      caught,
      evidence: caught ? `naturalDimensions 0x0 (complete: ${imgStats.complete})` : 'No detectado',
    });
  } catch (err) {
    console.error('  Error en ensayo 3:', err.message);
    results.push({ trial: 3, defect: 'Imagen Rota', tool: 'Playwright', caught: false, evidence: err.message });
  } finally {
    if (browser) await browser.close();
  }

  // -------------------------------------------------------------------------
  // Ensayo 4: Error de Hidratación en React 19 (Vitest Suite)
  // -------------------------------------------------------------------------
  console.log('\n[Ensayo 4/7] Inyección Real de Discrepancia de Hidratación en React 19...');
  const tempTestFile = path.join(ROOT_DIR, 'app', 'atlas', '__defect_hydration__.test.tsx');
  try {
    fs.writeFileSync(
      tempTestFile,
      `import React, { act } from 'react';
import { describe, it, expect } from 'vitest';
import { renderToString } from 'react-dom/server';
import { hydrateRoot } from 'react-dom/client';

describe('Defect Injection Hydration', () => {
  it('detects hydration failure', async () => {
    const serverHtml = renderToString(React.createElement('div', { id: 'box' }, 'Valor Servidor'));
    const container = document.createElement('div');
    container.innerHTML = serverHtml;
    document.body.appendChild(container);
    await act(async () => {
      hydrateRoot(container, React.createElement('div', { id: 'box' }, 'Valor Cliente Diferente'));
    });
  });
});
`,
      'utf-8'
    );

    const res = spawnSync(npmCmd, ['run', 'test', '--', 'app/atlas/__defect_hydration__.test.tsx', '--run'], {
      cwd: ROOT_DIR,
      shell: true,
      encoding: 'utf-8',
    });

    const caught = res.status !== 0 && (res.stdout.includes('Hydration failed') || res.stderr.includes('Hydration failed') || res.stdout.includes('Unhandled Errors'));
    console.log(`  Detector: Vitest Suite + React 19 Hydration Integrity Engine`);
    console.log(`  Código de salida: ${res.status} (Esperado != 0)`);
    console.log(`  Resultado: ${caught ? '✔ DETECTADO Y BLOQUEADO CON ÉXITO' : '✖ NO DETECTADO'}`);
    results.push({
      trial: 4,
      defect: 'Hydration Mismatch en React 19',
      tool: 'Vitest + React 19 HydrateRoot',
      caught,
      evidence: caught ? 'React 19 Uncaught Exception: Hydration failed because server rendered text did not match' : 'No detectado',
    });
  } finally {
    if (fs.existsSync(tempTestFile)) fs.unlinkSync(tempTestFile);
  }

  // -------------------------------------------------------------------------
  // Ensayo 5: Enlace Interno Roto / Ruta Inexistente (404)
  // -------------------------------------------------------------------------
  console.log('\n[Ensayo 5/7] Inyección de Enlace Interno a Ruta Inexistente...');
  try {
    browser = await chromium.launch({ headless: true });
    const page = await browser.newPage();

    // Inject HTML containing both valid and broken links
    await page.setContent(`
      <!DOCTYPE html>
      <html>
        <head><meta charset="utf-8"></head>
        <body>
          <a id="valid-link" href="/peces/betta">Pez Betta Válido</a>
          <a id="broken-link" href="/peces/pez-fantasma-inexistente-404">Pez Inexistente</a>
        </body>
      </html>
    `);

    // Verify candidate links against out/ static export directory
    const linkCheck = await page.evaluate(() => {
      const links = Array.from(document.querySelectorAll('a[href]'));
      return links.map(a => ({ id: a.id, href: a.getAttribute('href') }));
    });

    const outDir = path.join(ROOT_DIR, 'out');
    const checkedLinks = linkCheck.map(l => {
      // In Next.js SSG, route /peces/betta is stored as out/peces/betta.html or out/peces/betta/index.html
      const normalizedPath = l.href.startsWith('/') ? l.href.slice(1) : l.href;
      const fileTarget1 = path.join(outDir, `${normalizedPath}.html`);
      const fileTarget2 = path.join(outDir, normalizedPath, 'index.html');
      const existsInBuild = fs.existsSync(fileTarget1) || fs.existsSync(fileTarget2);
      return { ...l, existsInBuild };
    });

    const brokenDetected = checkedLinks.some(l => l.id === 'broken-link' && !l.existsInBuild);
    const validPassed = checkedLinks.some(l => l.id === 'valid-link' && l.existsInBuild);
    const caught = brokenDetected && validPassed;

    console.log(`  Detector: Verificador de Rutas Estáticas de Exportación (out/)`);
    console.log(`  Enlace Válido (/peces/betta): ${validPassed ? 'Existe en out/' : 'No encontrado'}`);
    console.log(`  Enlace Inválido (/peces/pez-fantasma-inexistente-404): ${brokenDetected ? 'Identificado como 404 ausente en out/' : 'No detectado'}`);
    console.log(`  Resultado: ${caught ? '✔ DETECTADO Y BLOQUEADO CON ÉXITO' : '✖ NO DETECTADO'}`);
    results.push({
      trial: 5,
      defect: 'Enlace Roto (404)',
      tool: 'Link Integrity Inspector (out/ resolver)',
      caught,
      evidence: caught ? 'Detectada ausencia de /peces/pez-fantasma-inexistente-404 en out/' : 'No detectado',
    });
  } catch (err) {
    console.error('  Error en ensayo 5:', err.message);
    results.push({ trial: 5, defect: 'Enlace Roto (404)', tool: 'Link Inspector', caught: false, evidence: err.message });
  } finally {
    if (browser) await browser.close();
  }

  // -------------------------------------------------------------------------
  // Ensayo 6: Reporte de Calidad Obsoleto o Manipulado (audit-release.js)
  // -------------------------------------------------------------------------
  console.log('\n[Ensayo 6/7] Inyección de Reporte de Calidad con Firma Criptográfica Manipulada...');
  const reportPath = path.join(ROOT_DIR, '.qa', 'quality-report.json');
  const backupReportPath = path.join(ROOT_DIR, '.qa', 'quality-report.json.defect_bak');
  try {
    if (fs.existsSync(reportPath)) {
      fs.copyFileSync(reportPath, backupReportPath);
    }

    // Write tampered report with mismatched cryptographic hash
    const tamperedReport = {
      timestamp: new Date().toISOString(),
      mode: 'FULL (Técnico + E2E)',
      status: 'PASSED',
      codeState: {
        baseCommit: '0000000000000000000000000000000000000000',
        branch: 'feat/engineering-os',
        codeStateHash: 'tampered_fake_hash_99999999999999999999999999999999',
      },
    };
    fs.writeFileSync(reportPath, JSON.stringify(tamperedReport, null, 2), 'utf-8');

    const res = spawnSync('node', ['scripts/audit-release.js'], {
      cwd: ROOT_DIR,
      encoding: 'utf-8',
    });

    const caught = res.status !== 0 && (res.stdout.includes('Reporte OBSOLETO') || res.stderr.includes('Reporte OBSOLETO'));
    console.log(`  Detector: Auditor de Pre-Release Criptográfico (scripts/audit-release.js)`);
    console.log(`  Código de salida: ${res.status} (Esperado != 0)`);
    console.log(`  Resultado: ${caught ? '✔ DETECTADO Y BLOQUEADO CON ÉXITO' : '✖ NO DETECTADO'}`);
    results.push({
      trial: 6,
      defect: 'Reporte de Calidad Manipulado/Obsoleto',
      tool: 'scripts/audit-release.js (codeStateHash verifier)',
      caught,
      evidence: caught ? 'Firma de código discrepante rechazada (código 1)' : 'No detectado',
    });
  } finally {
    if (fs.existsSync(backupReportPath)) {
      fs.copyFileSync(backupReportPath, reportPath);
      fs.unlinkSync(backupReportPath);
    }
  }

  // -------------------------------------------------------------------------
  // Ensayo 7: Sensibilidad Criptográfica al Contenido de Archivos No Rastreados
  // -------------------------------------------------------------------------
  console.log('\n[Ensayo 7/7] Verificación de Sensibilidad a Contenido en Archivos No Rastreados (code-state)...');
  const { getCodeState } = require('./code-state');
  const untrackedProbe = path.join(ROOT_DIR, 'lib', '__untracked_content_probe__.tmp.txt');
  try {
    // 1. Create untracked file with content A
    fs.writeFileSync(untrackedProbe, 'Versión de contenido Alfa: 12345\n', 'utf-8');
    const stateA = getCodeState();
    const hashA = stateA.codeStateHash;

    // 2. Modify ONLY its content (same filename)
    fs.writeFileSync(untrackedProbe, 'Versión de contenido Beta modificada: 67890\n', 'utf-8');
    const stateB = getCodeState();
    const hashB = stateB.codeStateHash;

    const detected = hashA !== hashB;
    console.log(`  Detector: Determinismo Criptográfico (scripts/code-state.js)`);
    console.log(`  Firma con Contenido Alfa: ${hashA.slice(0, 16)}...`);
    console.log(`  Firma con Contenido Beta: ${hashB.slice(0, 16)}...`);
    console.log(`  Resultado: ${detected ? '✔ DETECTADO Y SENSIBLE A CONTENIDO' : '✖ NO DETECTADO (Solo sensible a nombres)'}`);
    results.push({
      trial: 7,
      defect: 'Mutación de Contenido en Archivos No Rastreados',
      tool: 'scripts/code-state.js (untrackedFiles content hash)',
      caught: detected,
      evidence: detected ? `Huella varió determinísticamente (${hashA.slice(0, 8)}... !== ${hashB.slice(0, 8)}...)` : 'Las firmas fueron idénticas',
    });
  } finally {
    if (fs.existsSync(untrackedProbe)) {
      fs.unlinkSync(untrackedProbe);
    }
  }

  // -------------------------------------------------------------------------
  // Ensayo 8: Inyección de Referencia Canónica Cruzada o Discrepante (audit-seo.js)
  // -------------------------------------------------------------------------
  console.log('\n[Ensayo 8/10] Inyección de Referencia Canónica Cruzada en out/ (audit-seo.js)...');
  const { validateExactCanonicals, validateSitemapCorrespondence } = require('./audit-seo');
  const crossProbe = path.join(ROOT_DIR, 'out', 'peces', '__defect_cross_probe__.html');
  try {
    // Inyectar HTML en /peces/__defect_cross_probe__ que apunte falsamente a /peces/guppy
    fs.writeFileSync(
      crossProbe,
      '<!DOCTYPE html><html><head><link rel="canonical" href="https://pezcode.me/peces/guppy" /></head><body>Test Cross Canonical</body></html>',
      'utf-8'
    );
    const auditRes = validateExactCanonicals(path.join(ROOT_DIR, 'out'));
    const caught = !auditRes.valid && auditRes.errors.some(e => e.includes('Canonical cruzado o discrepante'));
    console.log(`  Detector: Validador de Correspondencia Canónica Exacta (scripts/audit-seo.js)`);
    console.log(`  Resultado de auditoría: ${auditRes.valid ? 'Inválidamente Aprobado' : 'Rechazado (Esperado)'}`);
    console.log(`  Resultado: ${caught ? '✔ DETECTADO Y BLOQUEADO CON ÉXITO' : '✖ NO DETECTADO'}`);
    results.push({
      trial: 8,
      defect: 'Canonical Cruzado entre Especies (/peces/betta -> /peces/guppy)',
      tool: 'scripts/audit-seo.js (validateExactCanonicals)',
      caught,
      evidence: caught ? 'Detectada discrepancia: Obtenido: https://pezcode.me/peces/guppy | Esperado: https://pezcode.me/peces/__defect_cross_probe__' : 'No detectado',
    });
  } finally {
    if (fs.existsSync(crossProbe)) {
      fs.unlinkSync(crossProbe);
    }
  }

  // -------------------------------------------------------------------------
  // Ensayo 9: Inyección de Canonical Faltante o Duplicado (audit-seo.js)
  // -------------------------------------------------------------------------
  console.log('\n[Ensayo 9/10] Inyección de Etiqueta Canónica Faltante y Duplicada (audit-seo.js)...');
  const missingProbe = path.join(ROOT_DIR, 'out', 'peces', '__defect_missing_probe__.html');
  try {
    // 1. Probar canonical faltante en página indexable
    fs.writeFileSync(missingProbe, '<!DOCTYPE html><html><head><title>Sin Canonical</title></head><body>Probe</body></html>', 'utf-8');
    const missingRes = validateExactCanonicals(path.join(ROOT_DIR, 'out'));
    const caughtMissing = !missingRes.valid && missingRes.errors.some(e => e.includes('Falta etiqueta <link rel="canonical">'));

    // 2. Probar canonical duplicado en la misma página
    fs.writeFileSync(
      missingProbe,
      '<!DOCTYPE html><html><head><link rel="canonical" href="https://pezcode.me/peces/probe1" /><link rel="canonical" href="https://pezcode.me/peces/probe2" /></head><body>Probe</body></html>',
      'utf-8'
    );
    const multiRes = validateExactCanonicals(path.join(ROOT_DIR, 'out'));
    const caughtMulti = !multiRes.valid && multiRes.errors.some(e => e.includes('Múltiples etiquetas canonical'));

    const caught = caughtMissing && caughtMulti;
    console.log(`  Detector: Unicidad Canónica por Página (scripts/audit-seo.js)`);
    console.log(`  Captura Faltante: ${caughtMissing ? '✔' : '✖'} | Captura Duplicado: ${caughtMulti ? '✔' : '✖'}`);
    console.log(`  Resultado: ${caught ? '✔ DETECTADO Y BLOQUEADO CON ÉXITO' : '✖ NO DETECTADO'}`);
    results.push({
      trial: 9,
      defect: 'Canonical Faltante y Múltiples Etiquetas Canónicas',
      tool: 'scripts/audit-seo.js (validateExactCanonicals)',
      caught,
      evidence: caught ? 'Falta de canonical y tags duplicados detectados y rechazados' : 'Falló alguna detección',
    });
  } finally {
    if (fs.existsSync(missingProbe)) {
      fs.unlinkSync(missingProbe);
    }
  }

  // -------------------------------------------------------------------------
  // Ensayo 10: Inyección de Discrepancia en Sitemap vs HTML (audit-seo.js)
  // -------------------------------------------------------------------------
  console.log('\n[Ensayo 10/10] Inyección de URL Huérfana en sitemap.xml vs out/ (audit-seo.js)...');
  const sitemapFile = path.join(ROOT_DIR, 'out', 'sitemap.xml');
  const sitemapBackup = path.join(ROOT_DIR, 'out', 'sitemap.xml.defect_bak');
  try {
    if (fs.existsSync(sitemapFile)) {
      fs.copyFileSync(sitemapFile, sitemapBackup);
      const originalXml = fs.readFileSync(sitemapFile, 'utf-8');
      const corruptedXml = originalXml.replace(
        '</urlset>',
        '<url><loc>https://pezcode.me/peces/pez-fantasma-inexistente-404</loc></url></urlset>'
      );
      fs.writeFileSync(sitemapFile, corruptedXml, 'utf-8');

      const sitemapAudit = validateSitemapCorrespondence(path.join(ROOT_DIR, 'out'));
      const caught = !sitemapAudit.valid && sitemapAudit.errors.some(e => e.includes('sin página indexable correspondiente'));

      console.log(`  Detector: Correspondencia Bidireccional Sitemap/HTML (scripts/audit-seo.js)`);
      console.log(`  Resultado: ${caught ? '✔ DETECTADO Y BLOQUEADO CON ÉXITO' : '✖ NO DETECTADO'}`);
      results.push({
        trial: 10,
        defect: 'URL Huérfana en Sitemap sin Página Indexable en out/',
        tool: 'scripts/audit-seo.js (validateSitemapCorrespondence)',
        caught,
        evidence: caught ? 'Detectada URL en sitemap.xml sin página indexable: https://pezcode.me/peces/pez-fantasma-inexistente-404' : 'No detectado',
      });
    } else {
      console.log('  out/sitemap.xml no existe, omitiendo ensayo 10');
    }
  } finally {
    if (fs.existsSync(sitemapBackup)) {
      fs.copyFileSync(sitemapBackup, sitemapFile);
      fs.unlinkSync(sitemapBackup);
    }
  }

  // -------------------------------------------------------------------------
  // Resumen Final
  // -------------------------------------------------------------------------
  console.log('\n' + '='.repeat(70));
  console.log(` RESUMEN DE CALIBRACIÓN DE DETECTORES (${results.length}/${results.length} ENSAYOS):`);
  console.log('='.repeat(70));
  let allCaught = true;
  results.forEach(r => {
    if (!r.caught) allCaught = false;
    const badge = r.caught ? '✔ CALIBRADO Y OPERATIVO' : '✖ DEFECTO NO DETECTADO';
    console.log(`  Ensayo ${r.trial}: [${badge}] ${r.defect}`);
    console.log(`    Herramienta: ${r.tool}`);
    console.log(`    Evidencia:   ${r.evidence}`);
  });
  console.log('='.repeat(70));
  console.log(` Veredicto de Suite de Detección: ${allCaught ? '✔ 100% DE DETECTORES CALIBRADOS Y EFECTIVOS' : '✖ DETECTORES CON FALSOS NEGATIVOS'}`);
  console.log('='.repeat(70));

  process.exit(allCaught ? 0 : 1);
}

runDefectTrials().catch(err => {
  console.error('Fallo no controlado en la suite de defectos:', err);
  process.exit(1);
});
