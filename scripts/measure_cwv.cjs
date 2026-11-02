const path = require('path');
const { spawn } = require('child_process');
const { chromium } = require(path.join(__dirname, '../node_modules/@playwright/test'));

const TARGET_PAGES = [
  '/',
  '/atlas',
  '/atlas/betta',
  '/atlas/cory',
  '/atlas/neon-tetra',
  '/aprende/ciclado',
  '/compatibilidad',
  '/atlas/guppy', // Legacy representative profile verified to exist
];

async function measurePage(browser, url, isMobile) {
  const context = await browser.newContext({
    viewport: isMobile ? { width: 375, height: 667 } : { width: 1440, height: 900 },
    isMobile: isMobile,
    hasTouch: isMobile,
  });
  const page = await context.newPage();

  // Track network requests
  const requests = [];
  page.on('request', req => {
    requests.push({
      url: req.url(),
      resourceType: req.resourceType(),
    });
  });

  // Collect performance entries in page
  await page.addInitScript(() => {
    window.__perfData = {
      lcp: 0,
      cls: 0,
      fcp: 0,
      lcpElement: null,
    };

    try {
      // FCP observer
      const paintObserver = new PerformanceObserver((entryList) => {
        for (const entry of entryList.getEntries()) {
          if (entry.name === 'first-contentful-paint') {
            window.__perfData.fcp = entry.startTime;
          }
        }
      });
      paintObserver.observe({ type: 'paint', buffered: true });

      // LCP observer
      const lcpObserver = new PerformanceObserver((entryList) => {
        const entries = entryList.getEntries();
        if (entries.length > 0) {
          const lastEntry = entries[entries.length - 1];
          window.__perfData.lcp = lastEntry.startTime;
          window.__perfData.lcpElement = lastEntry.element ? (lastEntry.element.tagName + (lastEntry.element.id ? '#' + lastEntry.element.id : '') + (lastEntry.element.className ? '.' + String(lastEntry.element.className).slice(0, 30) : '')) : null;
        }
      });
      lcpObserver.observe({ type: 'largest-contentful-paint', buffered: true });

      // CLS observer
      const clsObserver = new PerformanceObserver((entryList) => {
        for (const entry of entryList.getEntries()) {
          if (!entry.hadRecentInput) {
            window.__perfData.cls += entry.value;
          }
        }
      });
      clsObserver.observe({ type: 'layout-shift', buffered: true });
    } catch {
      // PerformanceObserver fallback
    }
  });

  await page.goto(url, { waitUntil: 'load', timeout: 30000 });
  await page.waitForTimeout(1000); // Allow LCP and layout shifts to stabilize

  const metrics = await page.evaluate(() => {
    const nav = performance.getEntriesByType('navigation')[0] || {};
    const resources = performance.getEntriesByType('resource');

    let totalJsBytes = 0;
    let totalImgBytes = 0;
    let totalCssBytes = 0;
    let totalBytes = 0;

    for (const res of resources) {
      const size = res.encodedBodySize || res.transferSize || 0;
      totalBytes += size;
      if (res.initiatorType === 'script' || res.name.endsWith('.js')) {
        totalJsBytes += size;
      } else if (res.initiatorType === 'img' || /\.(png|jpe?g|webp|svg|gif|avif)/i.test(res.name)) {
        totalImgBytes += size;
      } else if (res.initiatorType === 'css' || res.name.endsWith('.css')) {
        totalCssBytes += size;
      }
    }

    return {
      ttfb: Math.round(nav.responseStart - nav.requestStart) || Math.round(nav.responseStart) || 0,
      domContentLoaded: Math.round(nav.domContentLoadedEventEnd - nav.startTime) || 0,
      loadTime: Math.round(nav.loadEventEnd - nav.startTime) || 0,
      fcp: Math.round(window.__perfData.fcp || 0),
      lcp: Math.round(window.__perfData.lcp || 0),
      lcpElement: window.__perfData.lcpElement,
      cls: Number((window.__perfData.cls || 0).toFixed(4)),
      resourceCount: resources.length,
      totalJsBytes: Math.round(totalJsBytes / 1024),
      totalImgBytes: Math.round(totalImgBytes / 1024),
      totalCssBytes: Math.round(totalCssBytes / 1024),
      totalBytes: Math.round(totalBytes / 1024),
    };
  });

  const thirdPartyRequests = requests.filter(r => !r.url.startsWith('http://127.0.0.1:3000')).length;
  metrics.requestCount = requests.length;
  metrics.thirdPartyCount = thirdPartyRequests;

  await context.close();
  return metrics;
}

async function run() {
  const server = spawn('node', ['scripts/serve-out.js'], { stdio: 'ignore', cwd: path.join(__dirname, '..') });
  await new Promise(r => setTimeout(r, 2000));

  const results = {
    timestamp: new Date().toISOString(),
    mobile: {},
    desktop: {},
  };

  try {
    const browser = await chromium.launch({ headless: true });

    for (const pagePath of TARGET_PAGES) {
      const url = `http://127.0.0.1:3000${pagePath}`;
      console.log(`Measuring: ${pagePath}...`);

      const mobileRes = await measurePage(browser, url, true);
      results.mobile[pagePath] = mobileRes;

      const desktopRes = await measurePage(browser, url, false);
      results.desktop[pagePath] = desktopRes;
    }

    await browser.close();
  } finally {
    server.kill();
  }

  const outPath = process.argv[2] || '.qa/cwv-baseline.json';
  const fs = require('fs');
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, JSON.stringify(results, null, 2), 'utf8');
  console.log(`Results saved to ${outPath}`);
}

run().catch(console.error);

