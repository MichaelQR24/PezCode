/**
 * Cloudinary Bandwidth Post-Optimization Measurement Script for PezCode
 * Uses Playwright to measure real network bytes transferred from res.cloudinary.com
 * across desktop and mobile viewports for all critical routes after optimization.
 *
 * Mejoras de precisión de red:
 * - Espera activa de todas las solicitudes HTTP en vuelo (inFlightRequests).
 * - Espera obligatoria de resolución de todos los buffers/cuerpos de respuesta (pendingResponsePromises).
 * - Cierre de contexto únicamente tras la finalización completa de las lecturas.
 */
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const http = require('http');

const PORT = 3089;
const BASE_URL = `http://127.0.0.1:${PORT}`;

const ROUTES = [
  { name: 'Home', path: '/' },
  { name: 'Peces Catalog', path: '/peces' },
  { name: 'Buscador', path: '/buscador' },
  { name: 'Ficha Estandar (Corydoras Panda)', path: '/peces/corydoras-panda' },
  { name: 'Ficha Editorial V2 (Betta)', path: '/peces/betta' },
  { name: 'Ficha Editorial V2 (Ancistrus)', path: '/peces/ancistrus' },
  { name: 'Compatibilidad', path: '/compatibilidad' },
  { name: 'Calculadoras', path: '/calculadoras' },
];

const VIEWPORTS = [
  { name: 'desktop', width: 1280, height: 800 },
  { name: 'mobile', width: 375, height: 667, isMobile: true, hasTouch: true },
];

function waitForServer(url, timeoutMs = 15000) {
  const start = Date.now();
  return new Promise((resolve, reject) => {
    function check() {
      http.get(url, () => {
        resolve();
      }).on('error', () => {
        if (Date.now() - start > timeoutMs) {
          reject(new Error(`Timeout waiting for server at ${url}`));
        } else {
          setTimeout(check, 250);
        }
      });
    }
    check();
  });
}

async function measurePage(browser, route, viewport, scroll = false) {
  const context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    isMobile: viewport.isMobile,
    hasTouch: viewport.hasTouch,
    deviceScaleFactor: viewport.isMobile ? 2 : 1,
  });

  const page = await context.newPage();
  const cloudinaryRequests = [];
  const pendingResponsePromises = [];
  const inFlightRequests = new Set();

  page.on('request', (req) => {
    if (new URL(req.url()).hostname === 'res.cloudinary.com') {
      inFlightRequests.add(req);
    }
  });

  page.on('requestfinished', (req) => inFlightRequests.delete(req));
  page.on('requestfailed', (req) => inFlightRequests.delete(req));

  page.on('response', (response) => {
    const url = response.url();
    if (new URL(url).hostname === 'res.cloudinary.com') {
      const promise = (async () => {
        let bodySize = 0;
        try {
          const body = await response.body();
          bodySize = body.length;
        } catch {
          const cl = response.headers()['content-length'];
          bodySize = cl ? parseInt(cl, 10) : 0;
        }
        cloudinaryRequests.push({
          url,
          status: response.status(),
          contentType: response.headers()['content-type'] || 'unknown',
          bytes: bodySize,
        });
      })();
      pendingResponsePromises.push(promise);
    }
  });

  const fullUrl = `${BASE_URL}${route.path}`;
  await page.goto(fullUrl, { waitUntil: 'load', timeout: 30000 });
  await page.waitForTimeout(2000);

  if (scroll) {
    // Scroll down gradually to capture lazy-loaded images
    await page.evaluate(async () => {
      await new Promise((resolve) => {
        let totalHeight = 0;
        const distance = 400;
        const timer = setInterval(() => {
          const scrollHeight = document.body.scrollHeight;
          window.scrollBy(0, distance);
          totalHeight += distance;
          if (totalHeight >= scrollHeight) {
            clearInterval(timer);
            resolve();
          }
        }, 100);
      });
    });
    await page.waitForTimeout(2000);
  }

  // 1. Esperar activamente a que terminen todas las solicitudes de red en vuelo
  const startWait = Date.now();
  while (inFlightRequests.size > 0 && Date.now() - startWait < 10000) {
    await page.waitForTimeout(100);
  }

  // 2. Esperar a que se resuelvan todas las lecturas de bytes asíncronas
  await Promise.all(pendingResponsePromises);

  await context.close();

  const totalBytes = cloudinaryRequests.reduce((sum, r) => sum + r.bytes, 0);
  return {
    route: route.name,
    path: route.path,
    viewport: viewport.name,
    scrolled: scroll,
    imageCount: cloudinaryRequests.length,
    totalBytes,
    totalKB: (totalBytes / 1024).toFixed(1),
    totalMB: (totalBytes / (1024 * 1024)).toFixed(2),
    avgBytesPerImage: cloudinaryRequests.length > 0 ? Math.round(totalBytes / cloudinaryRequests.length) : 0,
    requests: cloudinaryRequests,
  };
}

async function run() {
  console.log('--- Iniciando Medición Post-Optimización Cloudinary (Con espera estricta de red) ---');
  
  const serverProcess = spawn('node', ['scripts/serve-out.js'], {
    env: { ...process.env, PORT: String(PORT) },
    stdio: 'ignore',
  });

  try {
    await waitForServer(BASE_URL);
    console.log(`Servidor local activo en ${BASE_URL}`);

    const browser = await chromium.launch({ headless: true });
    const results = [];

    for (const route of ROUTES) {
      for (const vp of VIEWPORTS) {
        console.log(`Midiendo [${route.name}] (${vp.name}) - Sin scroll...`);
        const initialRes = await measurePage(browser, route, vp, false);
        results.push(initialRes);

        if (route.path === '/peces' || route.path === '/buscador') {
          console.log(`Midiendo [${route.name}] (${vp.name}) - Con scroll completo...`);
          const scrolledRes = await measurePage(browser, route, vp, true);
          results.push(scrolledRes);
        }
      }
    }

    await browser.close();

    const outputPath = path.resolve(__dirname, 'cloudinary-optimized-raw.json');
    fs.writeFileSync(outputPath, JSON.stringify(results, null, 2), 'utf-8');
    console.log(`\nResultados detallados guardados en: ${outputPath}`);

    // Cargar baseline para calcular delta
    const baselinePath = path.resolve(__dirname, 'cloudinary-baseline-raw.json');
    let baselineData = [];
    if (fs.existsSync(baselinePath)) {
      baselineData = JSON.parse(fs.readFileSync(baselinePath, 'utf-8'));
    }

    console.log('\n================== COMPARATIVA ANTES VS DESPUÉS ==================');
    console.log(
      'Ruta'.padEnd(24) +
      'VP'.padEnd(9) +
      'Scroll'.padEnd(8) +
      'Imgs(A->D)'.padEnd(12) +
      'Antes'.padEnd(14) +
      'Después'.padEnd(14) +
      'Ahorro (%)'
    );
    console.log('-'.repeat(90));

    for (let i = 0; i < results.length; i++) {
      const opt = results[i];
      const base = baselineData[i] || { totalBytes: 0, imageCount: 0, totalKB: '0' };
      const savedBytes = base.totalBytes - opt.totalBytes;
      const pctSaved = base.totalBytes > 0 ? ((savedBytes / base.totalBytes) * 100).toFixed(1) : '0.0';

      const baseDisplay = base.totalBytes > 1024 * 1024
        ? `${(base.totalBytes / (1024 * 1024)).toFixed(2)} MB`
        : `${(base.totalBytes / 1024).toFixed(1)} KB`;
      const optDisplay = opt.totalBytes > 1024 * 1024
        ? `${(opt.totalBytes / (1024 * 1024)).toFixed(2)} MB`
        : `${(opt.totalBytes / 1024).toFixed(1)} KB`;

      console.log(
        opt.route.padEnd(24) +
        opt.viewport.slice(0, 7).padEnd(9) +
        (opt.scrolled ? 'Sí' : 'No').padEnd(8) +
        `${base.imageCount} -> ${opt.imageCount}`.padEnd(12) +
        baseDisplay.padEnd(14) +
        optDisplay.padEnd(14) +
        `${pctSaved}%`
      );
    }
    console.log('==================================================================\n');

  } finally {
    serverProcess.kill();
  }
}

run().catch((err) => {
  console.error('Error durante la medición:', err);
  process.exit(1);
});
