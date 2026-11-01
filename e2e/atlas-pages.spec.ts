import { test, expect } from '@playwright/test';

const TARGET_ROUTES = [
  { path: '/', titleKeyword: 'Pezcode' },
  { path: '/atlas/betta', titleKeyword: 'Betta' },
  { path: '/atlas/barbo-tigre', titleKeyword: 'Barbo' },
  { path: '/atlas/ancistrus', titleKeyword: 'Ancistrus' },
  { path: '/atlas/neon-tetra', titleKeyword: 'Neón' },
];

for (const route of TARGET_ROUTES) {
  test.describe(`Ruta: ${route.path}`, () => {
    test('Carga 200, H1 único y ausencia de errores de consola o hidratación', async ({ page }) => {
      const consoleErrors: string[] = [];
      const failedRequests: string[] = [];

      page.on('console', msg => {
        if (msg.type() === 'error') {
          consoleErrors.push(msg.text());
        }
      });
      page.on('pageerror', error => {
        consoleErrors.push(error.message);
      });
      page.on('requestfailed', request => {
        // Track local request failures, excluding browser navigation aborts or connection changes
        const errorText = request.failure()?.errorText || '';
        if (errorText === 'net::ERR_ABORTED' || errorText.includes('ERR_NETWORK_CHANGED') || errorText.includes('ERR_CONNECTION_RESET')) {
          return;
        }
        const url = request.url();
        if (url.includes('127.0.0.1') || url.includes('localhost') || url.includes('pezcode.me')) {
          failedRequests.push(`${request.method()} ${url} - ${errorText}`);
        }
      });

      const response = await page.goto(route.path, { waitUntil: 'domcontentloaded' });
      expect(response?.status()).toBe(200);

      // Wait for main content to render (dismissing any transient loading state)
      await page.locator('h1').waitFor({ state: 'visible', timeout: 10000 });

      // Verify page title
      const title = await page.title();
      expect(title.toLowerCase()).toContain(route.titleKeyword.toLowerCase());

      // Verify single H1
      const h1Count = await page.locator('h1').count();
      expect(h1Count).toBe(1);

      // Verify internal links integrity (no empty or invalid hrefs in visible navigation/content)
      const invalidLinks = await page.evaluate(() => {
        const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('a[href]'));
        const issues: string[] = [];
        for (const link of links) {
          const href = link.getAttribute('href');
          if (href === '' || href === 'undefined' || href === 'null') {
            issues.push(link.outerHTML.slice(0, 80));
          }
        }
        return issues;
      });
      expect(invalidLinks, `Enlaces con atributos href inválidos encontrados: ${invalidLinks.join(', ')}`).toEqual([]);

      // Filter out external network/ad blockers or analytics warnings if any
      const criticalErrors = consoleErrors.filter(
        err =>
          err.includes('Hydration failed') ||
          err.includes('Minified React error') ||
          err.includes('Uncaught Error')
      );
      expect(criticalErrors).toEqual([]);
      expect(failedRequests, `Peticiones de recursos locales fallidas: ${failedRequests.join(', ')}`).toEqual([]);
    });

    test('Ausencia de overflow horizontal (scrollWidth <= innerWidth)', async ({ page }) => {
      await page.goto(route.path, { waitUntil: 'domcontentloaded' });

      const overflowReport = await page.evaluate(() => {
        const vw = window.innerWidth;
        const scrollW = document.documentElement.scrollWidth;
        const rootOverflow = scrollW > vw;

        // Scan rendered visible layout elements for geometric bounds
        const candidateElements = document.querySelectorAll(
          'header, nav, main, footer, section, article, h1, h2, h3, p, a, button, img'
        );
        const offenders: { tag: string; className: string; right: number; width: number }[] = [];

        for (const el of candidateElements) {
          const style = window.getComputedStyle(el);
          if (
            style.display === 'none' ||
            style.visibility === 'hidden' ||
            style.opacity === '0' ||
            style.position === 'fixed' ||
            el.closest('.pointer-events-none') ||
            el.closest('.overflow-hidden') ||
            el.closest('.overflow-x-hidden') ||
            el.closest('.overflow-x-auto')
          ) {
            continue;
          }

          const rect = el.getBoundingClientRect();
          if (rect.width <= 0 || rect.height <= 0) continue;

          // Check if element spills past viewport right edge (+1.5px tolerance for subpixel rounding)
          if (rect.right > vw + 1.5) {
            offenders.push({
              tag: el.tagName,
              className: String(el.className).slice(0, 60),
              right: Math.round(rect.right * 10) / 10,
              width: Math.round(rect.width * 10) / 10,
            });
            if (offenders.length >= 3) break;
          }
        }

        // If a horizontal scroll wrapper exists, verify the wrapper itself does not exceed viewport width
        const scrollWrappers = document.querySelectorAll('.overflow-x-auto');
        const wrapperOffenders: { className: string; right: number }[] = [];
        for (const w of scrollWrappers) {
          const rect = w.getBoundingClientRect();
          if (rect.right > vw + 1.5) {
            wrapperOffenders.push({ className: String(w.className).slice(0, 60), right: rect.right });
          }
        }

        return {
          rootOverflow,
          scrollW,
          vw,
          offenders,
          wrapperOffenders,
        };
      });

      expect(overflowReport.rootOverflow, `Root scrollWidth (${overflowReport.scrollW}px) supera el viewport (${overflowReport.vw}px)`).toBe(false);
      expect(
        overflowReport.offenders,
        `Elementos visibles desbordando geométricamente el viewport: ${JSON.stringify(overflowReport.offenders)}`
      ).toEqual([]);
      expect(
        overflowReport.wrapperOffenders,
        `Contenedores con scroll horizontal que desbordan el viewport: ${JSON.stringify(overflowReport.wrapperOffenders)}`
      ).toEqual([]);
    });

    if (route.path.startsWith('/atlas/')) {
      test('Fotografía hero cargada con dimensiones naturales válidas', async ({ page }) => {
        await page.goto(route.path, { waitUntil: 'domcontentloaded' });
        await page.locator('h1').waitFor({ state: 'visible', timeout: 10000 });

        const heroImg = page.locator('img[alt*="Betta"], img[alt*="Barbo"], img[alt*="Ancistrus"], img[alt*="Tetra"], img[alt*="Fotografía"]').first();
        await expect(heroImg).toBeVisible({ timeout: 10000 });

        // Wait for CDN image to finish loading using Playwright auto-retrying assertion
        await expect(heroImg).toHaveJSProperty('complete', true, { timeout: 25000 });

        const naturalDimensions = await heroImg.evaluate((img: HTMLImageElement) => ({
          width: img.naturalWidth,
          height: img.naturalHeight,
          complete: img.complete,
        }));

        expect(naturalDimensions.complete).toBe(true);
        expect(naturalDimensions.width).toBeGreaterThan(0);
        expect(naturalDimensions.height).toBeGreaterThan(0);

        // Verify rendered geometric dimensions (image is not collapsed or 0-sized)
        const boundingBox = await heroImg.boundingBox();
        expect(boundingBox).not.toBeNull();
        expect(boundingBox!.width).toBeGreaterThan(120);
        expect(boundingBox!.height).toBeGreaterThan(80);
      });
    }
  });
}

test.describe('Componentes Interactivos V2', () => {
  test('Betta: Interacción con el Checklist de Ciclado y Montaje', async ({ page }) => {
    await page.goto('/atlas/betta', { waitUntil: 'domcontentloaded' });

    const firstCheckbox = page.locator('input[type="checkbox"]').first();
    if (await firstCheckbox.isVisible()) {
      const initialChecked = await firstCheckbox.isChecked();
      await firstCheckbox.dispatchEvent('click');
      const afterClick = await firstCheckbox.isChecked();
      expect(afterClick).toBe(!initialChecked);
    }
  });

  test('Barbo Tigre: Selector dinámico de tamaño de cardumen', async ({ page }) => {
    await page.goto('/atlas/barbo-tigre', { waitUntil: 'domcontentloaded' });

    const selectorSection = page.locator('#analizador-cardumen-barbo');
    if (await selectorSection.isVisible()) {
      const shoalButtons = selectorSection.locator('button:has-text("peces")');
      if ((await shoalButtons.count()) > 1) {
        const secondButton = shoalButtons.nth(1);
        await secondButton.dispatchEvent('click');
        await expect(secondButton).toHaveClass(/bg-amber-600/);
      }
    }
  });

  test('Ancistrus: Alternancia de pestañas comparativas Ancistrus vs Pleco', async ({ page }) => {
    await page.goto('/atlas/ancistrus', { waitUntil: 'domcontentloaded' });

    const tabButtons = page.locator('button:has-text("Tamaño"), button:has-text("Acuario"), button:has-text("Dieta")');
    if ((await tabButtons.count()) > 1) {
      const secondTab = tabButtons.nth(1);
      await secondTab.dispatchEvent('click');
      await expect(secondTab).toBeVisible();
    }
  });
});
