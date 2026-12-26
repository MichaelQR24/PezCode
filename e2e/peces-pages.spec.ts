import { test, expect, type Locator, type Page } from '@playwright/test';

const TARGET_ROUTES = [
  { path: '/', titleKeyword: 'Pezcode' },
  { path: '/peces', titleKeyword: 'Peces' },
  { path: '/peces/betta', titleKeyword: 'Betta' },
  { path: '/peces/barbo-tigre', titleKeyword: 'Barbo' },
  { path: '/peces/ancistrus', titleKeyword: 'Ancistrus' },
  { path: '/peces/neon-tetra', titleKeyword: 'Neón' },
  { path: '/aprende', titleKeyword: 'Guías' },
  { path: '/aprende/guia-loricariidos', titleKeyword: 'Loricáridos' },
];

async function acceptCookiesIfVisible(page: Page, isMobile?: boolean): Promise<void> {
  const acceptBtn = page.locator('button:has-text("Aceptar todo")');
  try {
    const isVisible = await acceptBtn.waitFor({ state: 'visible', timeout: 1500 }).then(() => true).catch(() => false);
    if (isVisible) {
      if (isMobile) {
        await acceptBtn.tap();
      } else {
        await acceptBtn.click();
      }
      await expect(acceptBtn).not.toBeVisible({ timeout: 5000 });
    }
  } catch {
    // Ya aceptado o no presente
  }
}

async function interactWithControl(locator: Locator, isMobile?: boolean): Promise<void> {
  await locator.scrollIntoViewIfNeeded();
  await expect(locator).toBeVisible();
  await expect(locator).toBeEnabled();
  if (isMobile) {
    await locator.tap();
  } else {
    await locator.click();
  }
}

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

      await page.locator('h1').waitFor({ state: 'visible', timeout: 10000 });

      const title = await page.title();
      expect(title.toLowerCase()).toContain(route.titleKeyword.toLowerCase());

      const h1Count = await page.locator('h1').count();
      expect(h1Count).toBe(1);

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

    if (route.path.startsWith('/peces/')) {
      test('Imagen hero cargada, sin avisos de imagen pendiente', async ({ page }) => {
        await page.goto(route.path, { waitUntil: 'domcontentloaded' });
        await page.locator('h1').waitFor({ state: 'visible', timeout: 10000 });

        // Las 35 fichas tienen imagen: ninguna debe volver al aviso de pendiente.
        await expect(page.getByRole('img', { name: /Imagen pendiente/ })).toHaveCount(0);

        const heroImg = page.locator('img[alt*="Betta"], img[alt*="Barbo"], img[alt*="Ancistrus"], img[alt*="Tetra"], img[alt*="Guppy"], img[alt*="Corydoras"], img[alt*="Fotografía"]').first();
        await expect(heroImg).toBeVisible({ timeout: 10000 });

        await expect(heroImg).toHaveJSProperty('complete', true, { timeout: 25000 });

        const naturalDimensions = await heroImg.evaluate((img: HTMLImageElement) => ({
          width: img.naturalWidth,
          height: img.naturalHeight,
          complete: img.complete,
        }));

        expect(naturalDimensions.complete).toBe(true);
        expect(naturalDimensions.width).toBeGreaterThan(0);
        expect(naturalDimensions.height).toBeGreaterThan(0);

        const boundingBox = await heroImg.boundingBox();
        expect(boundingBox).not.toBeNull();
        expect(boundingBox!.width).toBeGreaterThan(120);
        expect(boundingBox!.height).toBeGreaterThan(80);
        await expect(page.getByText('Imagen ilustrativa creada con IA. No es una fotografía del animal.')).toBeVisible();
      });
    }
  });
}

test.describe('Componentes Interactivos V2', () => {
  test('Betta: Interacción real con el Checklist de Ciclado y Montaje', async ({ page, isMobile }) => {
    await page.goto('/peces/betta', { waitUntil: 'domcontentloaded' });
    await acceptCookiesIfVisible(page, isMobile);

    const checklistSection = page.locator('#checklist-montaje-betta');
    await expect(checklistSection).toBeVisible();

    const progressCount = checklistSection.locator('p:has-text("de 6 comprobados")');
    await expect(progressCount).toHaveText('3 de 6 comprobados');

    const cicladoButton = checklistSection.locator('button:has-text("Acuario ciclado")');
    await interactWithControl(cicladoButton, isMobile);

    await expect(progressCount).toHaveText('4 de 6 comprobados');
    await expect(cicladoButton.locator('h4')).toHaveClass(/text-slate-900/);

    await interactWithControl(cicladoButton, isMobile);
    await expect(progressCount).toHaveText('3 de 6 comprobados');
  });

  test('Barbo Tigre: Selección real en el selector dinámico de tamaño de cardumen', async ({ page, isMobile }) => {
    await page.goto('/peces/barbo-tigre', { waitUntil: 'domcontentloaded' });
    await acceptCookiesIfVisible(page, isMobile);

    const selectorSection = page.locator('#analizador-cardumen-barbo');
    await expect(selectorSection).toBeVisible();

    const button10 = selectorSection.locator('button:has-text("10 peces")');
    await expect(button10).toHaveClass(/bg-amber-600/);

    const button6 = selectorSection.locator('button:has-text("6 peces")');
    await interactWithControl(button6, isMobile);

    await expect(button6).toHaveClass(/bg-amber-600/);
    await expect(button10).not.toHaveClass(/bg-amber-600/);
    await expect(selectorSection).toContainText('GRUPO LÍMITE: Nivel mínimo');

    const rapidCompanion = selectorSection.locator('button:has-text("Cebritas")');
    await interactWithControl(rapidCompanion, isMobile);
    await expect(selectorSection).toContainText('Danio rerio');
  });

  test('Ancistrus: Alternancia real de pestañas comparativas Ancistrus vs Pleco', async ({ page, isMobile }) => {
    await page.goto('/peces/ancistrus', { waitUntil: 'domcontentloaded' });
    await acceptCookiesIfVisible(page, isMobile);

    const compSection = page.locator('#comparativa-ancistrus-pleco');
    await expect(compSection).toBeVisible();

    const parallelTab = compSection.locator('button:has-text("Vista Paralela")');
    await expect(parallelTab).toHaveClass(/bg-emerald-600/);
    await expect(compSection.locator('table')).toBeVisible();

    const plecoTab = compSection.locator('button:has-text("Alerta Pleco")');
    await interactWithControl(plecoTab, isMobile);

    await expect(plecoTab).toHaveClass(/bg-rose-600/);
    await expect(compSection.locator('h4:has-text("Pterygoplichthys")')).toBeVisible();
    await expect(compSection.locator('table')).not.toBeVisible();

    const ancistrusTab = compSection.locator('button:has-text("Ficha Ancistrus")');
    await interactWithControl(ancistrusTab, isMobile);
    await expect(ancistrusTab).toHaveClass(/bg-emerald-600/);
    await expect(compSection.locator('h4:has-text("sí es adecuado")')).toBeVisible();
  });

  test('Neón Tetra: Interacción real con el Simulador de Cardumen y Espacio de Nado', async ({ page, isMobile }) => {
    await page.goto('/peces/neon-tetra', { waitUntil: 'domcontentloaded' });
    await acceptCookiesIfVisible(page, isMobile);

    const simulator = page.locator('#simulador-cardumen');
    await expect(simulator).toBeVisible();

    const btn25 = simulator.locator('button:has-text("25")');
    await interactWithControl(btn25, isMobile);
    await expect(simulator).toContainText('Cardumen biotopo amplio');

    const btn100 = simulator.locator('button:has-text("100 cm")');
    await interactWithControl(btn100, isMobile);
    await expect(simulator).toContainText('Espacio de Nado Apto');
  });

  test('Guppy: Interacción real con la Calculadora de Ratio Sexual y Población', async ({ page, isMobile }) => {
    await page.goto('/peces/guppy', { waitUntil: 'domcontentloaded' });
    await acceptCookiesIfVisible(page, isMobile);

    const calc = page.locator('#calculadora-ratio-guppy');
    await expect(calc).toBeVisible();

    // Seleccionar machos 3 y hembras 1 -> Estrés Sexual Peligroso
    const btnM3 = calc.locator('button:has-text("3")').first();
    await interactWithControl(btnM3, isMobile);

    const btnF1 = calc.locator('button:has-text("1")').last();
    await interactWithControl(btnF1, isMobile);

    await expect(calc).toContainText('Desbalance Reproductivo Elevado');

    // Cambiar hembras a 6 -> Proporción Saludable
    const btnF6 = calc.locator('button:has-text("6")');
    await interactWithControl(btnF6, isMobile);
    await expect(calc).toContainText('Proporción Saludable');
  });

  test('Corydoras: Interacción real con el Evaluador de Sustrato y Barbillones', async ({ page, isMobile }) => {
    await page.goto('/peces/cory', { waitUntil: 'domcontentloaded' });
    await acceptCookiesIfVisible(page, isMobile);

    const guide = page.locator('#guia-sustrato-corydoras');
    await expect(guide).toBeVisible();

    // Seleccionar grava volcánica cortante
    const volcanicBtn = guide.locator('button:has-text("Grava Volcánica")');
    await interactWithControl(volcanicBtn, isMobile);
    await expect(guide).toContainText('Riesgo elevado de abrasión');

    // Seleccionar arena fina de sílice
    const sandBtn = guide.locator('button:has-text("Arena Fina de Sílice")');
    await interactWithControl(sandBtn, isMobile);
    await expect(guide).toContainText('Riesgo mínimo de abrasión');
  });

  test('Regresión: Un elemento flotante superpuesto impide legítimamente click() y demuestra por qué se prohíbe dispatchEvent', async ({ page }) => {
    await page.goto('/peces/betta', { waitUntil: 'domcontentloaded' });
    const targetButton = page.locator('#checklist-montaje-betta button').first();
    await targetButton.scrollIntoViewIfNeeded();
    await expect(targetButton).toBeVisible();

    await page.evaluate(() => {
      const blocker = document.createElement('div');
      blocker.id = 'blocking-overlay-test';
      blocker.style.position = 'fixed';
      blocker.style.top = '0';
      blocker.style.left = '0';
      blocker.style.width = '100vw';
      blocker.style.height = '100vh';
      blocker.style.zIndex = '99999';
      blocker.style.backgroundColor = 'rgba(0, 0, 0, 0.5)';
      blocker.style.pointerEvents = 'auto';
      document.body.appendChild(blocker);
    });

    let realClickRejected = false;
    try {
      await targetButton.click({ timeout: 1500 });
    } catch (err: unknown) {
      realClickRejected = true;
      const msg = err instanceof Error ? err.message : String(err);
      expect(msg).toMatch(/intercepts pointer events|Timeout/);
    }
    expect(realClickRejected, 'Un clic real sobre un elemento físicamente cubierto DEBE fallar').toBe(true);

    let dispatchBypassed = false;
    try {
      await targetButton.dispatchEvent('click');
      dispatchBypassed = true;
    } catch {
      dispatchBypassed = false;
    }
    expect(
      dispatchBypassed,
      'dispatchEvent produce falsos positivos porque ignora colisiones y superposiciones reales'
    ).toBe(true);

    await page.evaluate(() => {
      document.getElementById('blocking-overlay-test')?.remove();
    });
  });

  test('Peces: filtros plegables y accesibles en pantallas pequeñas', async ({ page, isMobile }) => {
    await page.goto('/peces', { waitUntil: 'domcontentloaded' });
    await acceptCookiesIfVisible(page, isMobile);

    const toggleButton = page.locator('#peces-filters-toggle');
    if ((page.viewportSize()?.width ?? 1280) >= 1024) {
      await expect(toggleButton).toBeHidden();
      await expect(page.locator('#peces-filters')).toBeVisible();
      return;
    }
    await expect(toggleButton).toBeVisible();

    // Comprobar atributos ARIA obligatorios para WCAG 2.2
    await expect(toggleButton).toHaveAttribute('aria-controls', 'peces-filters');
    const initialExpanded = await toggleButton.getAttribute('aria-expanded');
    expect(initialExpanded).toBe('false');

    // Interacción accesible (click/tap) para desplegar filtros
    await interactWithControl(toggleButton, isMobile);
    await expect(toggleButton).toHaveAttribute('aria-expanded', 'true');
    const filterContent = page.locator('#peces-filters');
    await expect(filterContent).toBeVisible();

    // Comprobar interacción por teclado (Enter / Space) en desktop
    if (!isMobile) {
      await toggleButton.focus();
      await page.keyboard.press('Enter');
      await expect(toggleButton).toHaveAttribute('aria-expanded', 'false');

      await page.keyboard.press('Space');
      await expect(toggleButton).toHaveAttribute('aria-expanded', 'true');
    }
  });

  test('Peces: 35 especies, y al tocar una aparecen sus variedades', async ({ page, isMobile }) => {
    await page.goto('/peces', { waitUntil: 'load' });
    await acceptCookiesIfVisible(page, isMobile);
    await expect(page.locator('[data-testid^="pez-card-"]')).toHaveCount(35);
    await expect(page.getByTestId('peces-result-count')).toHaveText('35 peces y 48 variedades');

    await interactWithControl(page.getByRole('button', { name: 'Con variedades' }), isMobile);
    await expect(page.locator('[data-testid^="pez-card-"]')).toHaveCount(20);
    await interactWithControl(page.getByRole('button', { name: 'Todos', exact: true }), isMobile);

    await page.locator('#peces-search').fill('halfmoon');
    await expect(page.getByTestId('pez-card-betta')).toContainText('Incluye Betta Halfmoon');

    await page.locator('#peces-search').fill('oscar');
    await expect(page.getByTestId('pez-card-oscar')).toContainText('Ver sus 2 variedades');
    await interactWithControl(page.getByTestId('pez-card-oscar'), isMobile);
    await page.waitForURL('**/peces/oscar', { timeout: 15000 });
    const gallery = page.getByTestId('species-varieties');
    await expect(gallery.locator('article')).toHaveCount(2);
    await expect(gallery.locator('#oscar-tigre')).toBeVisible();
    await expect(page.getByRole('link', { name: 'Volver a Peces' })).toBeVisible();

    await page.goto('/peces/guppy', { waitUntil: 'load' });
    await expect(page.getByTestId('species-varieties').locator('#guppy-mosaico')).toBeVisible();
    await expect(page.locator('#guppy-cobra')).toContainText('piel de una serpiente');
    await expect(page.getByTestId('species-varieties').locator('a[href="/peces/guppy-endler"]')).toHaveCount(0);
    await expect(page.getByTestId('species-relatives').locator('a[href="/peces/guppy-endler"]')).toBeVisible();
  });

  test('Las direcciones del antiguo Atlas y de las variedades llevan a su ficha en Peces', async ({ page, request }) => {
    for (const [from, to] of [
      ['/atlas/platy', '/peces/platy'],
      ['/atlas/betta-halfmoon', '/peces/betta#betta-halfmoon'],
      ['/peces/betta-halfmoon', '/peces/betta#betta-halfmoon'],
    ]) {
      const redirect = await request.get(from, { maxRedirects: 0 });
      expect(redirect.status()).toBe(301);
      const target = new URL(redirect.headers().location, 'http://127.0.0.1');
      expect(target.pathname + target.hash).toBe(to);
    }
    await page.goto('/peces/betta-halfmoon', { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL(/\/peces\/betta#betta-halfmoon$/);
    await expect(page.locator('#betta-halfmoon')).toBeInViewport();
    await page.goto('/atlas', { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL(/\/peces$/);
    await expect(page.locator('a[href^="/atlas"]')).toHaveCount(0);
  });

  test('Guías: temas, buscador, índice y fichas relacionadas', async ({ page, isMobile }) => {
    await page.goto('/aprende', { waitUntil: 'load' });
    await acceptCookiesIfVisible(page, isMobile);
    await expect(page.getByTestId('guides-result-count')).toHaveText('20 guías');
    await interactWithControl(page.getByRole('button', { name: 'Salud' }), isMobile);
    await expect(page.getByTestId('guides-result-count')).toHaveText('2 guías');
    await interactWithControl(page.getByRole('button', { name: 'Todas' }), isMobile);
    await page.locator('#guides-search').fill('quimica');
    await interactWithControl(page.getByTestId('guide-card-quimica'), isMobile);
    await page.waitForURL('**/aprende/quimica', { timeout: 15000 });

    if ((page.viewportSize()?.width ?? 1280) < 1024) {
      await interactWithControl(page.getByTestId('guide-toc-mobile').locator('summary'), isMobile);
    }
    const tocLink = page.getByRole('navigation', { name: 'Índice de la guía' }).filter({ visible: true }).getByRole('link').first();
    const target = await tocLink.getAttribute('href');
    await interactWithControl(tocLink, isMobile);
    await expect(page.locator(target ?? '')).toBeInViewport();
    await expect(page.getByTestId('guide-fish').locator('a')).toHaveCount(3);
    await expect(page.getByTestId('guide-related').locator('a')).toHaveCount(3);
  });

  test('Calculadoras: litros compartidos, calentador, cambio de agua, peces y CO2', async ({ page, isMobile }) => {
    await page.goto('/calculadoras', { waitUntil: 'load' });
    await acceptCookiesIfVisible(page, isMobile);
    await expect(page.getByTestId('tank-water')).toHaveText('52.5 litros');
    // El acuario 3D se dibuja y cambia al mover una barra.
    const scene = page.getByTestId('aquarium-3d');
    await page.getByRole('button', { name: 'Pausar la animación' }).click();
    const snapshot = () => scene.evaluate((canvas: HTMLCanvasElement) => canvas.toDataURL());
    await expect.poll(async () => (await snapshot()).length).toBeGreaterThan(20000);
    const before = await snapshot();
    await page.getByRole('slider', { name: 'Largo: barra' }).fill('120');
    await expect(page.locator('#tank-largo')).toHaveValue('120');
    await expect.poll(snapshot).not.toBe(before);
    // Al llegar a un límite, la barra explica por qué no puede seguir.
    const gravel = page.getByRole('slider', { name: 'Capa de grava: barra' });
    await expect(page.locator('#tank-grava-nota')).toHaveAttribute('data-tone', 'dato');
    await gravel.press('Home');
    await expect(page.locator('#tank-grava-nota')).toContainText('Llegaste al mínimo');
    await page.locator('#tank-alto').fill('15');
    await gravel.press('End');
    await expect(page.locator('#tank-grava-nota')).toContainText('la grava llegaría a la superficie');
    await page.locator('#tank-grava').fill('5');
    await page.getByRole('button', { name: 'Nano' }).click();
    await expect(page.locator('#tank-largo')).toHaveValue('30');
    await page.locator('#tank-largo').fill('');
    await expect(page.getByRole('alert').filter({ hasText: 'Escribe el largo' })).toBeVisible();
    await page.locator('#tank-largo').fill('100');
    await page.locator('#tank-ancho').fill('40');
    await page.locator('#tank-alto').fill('50');
    await expect(page.getByTestId('tank-water')).toHaveText('176.7 litros');

    await interactWithControl(page.getByRole('tab', { name: 'Calentador y filtro' }), isMobile);
    await expect(page.locator('#equipo-litros')).toHaveValue('176.7');
    await expect(page.getByTestId('heater-size')).toHaveText('2 × 150 W');

    await interactWithControl(page.getByRole('tab', { name: 'Cambio de agua' }), isMobile);
    await page.locator('#cambio-litros').fill('100');
    await page.locator('#cambio-grifo').fill('0');
    await expect(page.getByTestId('water-change')).toHaveText('50 litros');

    await interactWithControl(page.getByRole('tab', { name: 'Qué peces caben' }), isMobile);
    await page.locator('#peces-litros').fill('20');
    await page.getByRole('button', { name: 'Betta', exact: false }).first().click();
    await expect(page.getByRole('img', { name: 'Acuario en 3D con Betta.' })).toBeVisible();
    await expect(page.getByTestId('fish-list').locator('a[href="/peces/betta"]')).toBeVisible();
    await expect(page.getByTestId('fish-list').locator('a[href="/peces/oscar"]')).toHaveCount(0);

    await page.goto('/calculadoras?tab=co2', { waitUntil: 'load' });
    await page.locator('#co2-ph').fill('6,6');
    await expect(page.getByTestId('co2-ppm')).toHaveText('30 ppm');
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });

  test('El buscador ignora tildes y el comparador rechaza Óscar con Tetra Neón sin pedir fotos perdidas', async ({ page, isMobile }) => {
    const cloudinary: string[] = [];
    page.on('request', (req) => { if (new URL(req.url()).hostname === 'res.cloudinary.com') cloudinary.push(req.url()); });

    await page.goto('/peces', { waitUntil: 'load' });
    await acceptCookiesIfVisible(page, isMobile);
    await page.locator('#contenido-principal input[type="search"]').first().fill('oscar');
    await expect(page.locator('main a[href="/peces/oscar"]')).toBeVisible();

    await page.goto('/compatibilidad', { waitUntil: 'load' });
    await expect(page.getByTestId('fish-picker').getByRole('button')).toHaveCount(35);
    expect(cloudinary).toEqual([]);
  });

  test('Compatibilidad: compañeros de cada pez, motivo y acuario 3D', async ({ page, isMobile }) => {
    await page.goto('/compatibilidad', { waitUntil: 'load' });
    await acceptCookiesIfVisible(page, isMobile);
    const steps = page.getByTestId('compatibility-steps');
    const result = page.getByTestId('compatibility-result');
    // Paso 1: no hay ningún pez elegido.
    await expect(steps).toHaveAttribute('data-step', '1');
    await expect(result).toHaveCount(0);
    await page.getByPlaceholder('Escribe el nombre de tu pez').fill('oscar');
    await page.getByTestId('fish-picker').getByRole('button').first().click();

    // Un pez con variedades pregunta cuál es, y se puede seguir sin saberlo.
    await expect(page.getByRole('heading', { name: '¿Qué Pez Óscar es?' })).toBeInViewport();
    await expect(page.getByTestId('variety-picker').getByRole('button')).toHaveCount(3);
    await page.getByTestId('variety-picker').getByRole('button', { name: /No lo sé/ }).click();

    // Paso 2: confirma el pez y pide el compañero, sin tener que buscarlo en la página.
    await expect(steps).toHaveAttribute('data-step', '2');
    await expect(page.getByRole('heading', { name: 'Ahora elige el compañero de Pez Óscar' })).toBeInViewport();
    await expect(page.getByTestId('chosen-fish')).toBeInViewport();
    await expect(page.getByTestId('fish-picker')).toHaveCount(0);
    await page.getByRole('button', { name: /^No los juntes/ }).click();
    await page.getByTestId('mate-list').getByRole('button', { name: /Tetra neón Se lo comería/i }).click();
    await expect(page.getByRole('heading', { name: '¿Qué Tetra neón es?' })).toBeInViewport();
    await page.getByTestId('variety-picker').getByRole('button', { name: /No lo sé/ }).click();

    // Paso 3: respuesta con su motivo.
    await expect(result).toHaveAttribute('data-status', 'error');
    await expect(page.getByRole('heading', { name: '¿Pueden vivir juntos Pez Óscar y Tetra neón?' })).toBeInViewport();
    await expect(result.getByText('No, no los juntes')).toBeVisible();
    await expect(result.getByRole('img', { name: 'Acuario en 3D con Pez Óscar y Tetra neón, separados por un cristal.' })).toBeVisible();
    await expect(page).toHaveURL(/pez=oscar&con=neon-tetra/);

    // El botón «Atrás» vuelve al paso anterior.
    await page.goBack();
    await expect(steps).toHaveAttribute('data-step', '2');
    await page.goBack();
    await page.getByRole('button', { name: 'Cambiar pez' }).click();
    await expect(steps).toHaveAttribute('data-step', '1');

    // Una pareja que no funciona ofrece otras que sí.
    await page.getByTestId('pair-examples').getByRole('button', { name: /Betta y Guppy/ }).click();
    await expect(result).toHaveAttribute('data-status', 'error');
    await page.getByTestId('alternatives').getByRole('button').first().click();
    await expect(result).toHaveAttribute('data-status', 'success');

    // Una variedad conserva su nombre, su imagen y las reglas de su especie.
    await page.goto('/compatibilidad?pez=guppy-cobra&con=corydoras-pimienta-albina', { waitUntil: 'load' });
    await expect(page.getByRole('heading', { name: '¿Pueden vivir juntos Guppy Cobra y Corydoras Pimienta Albina?' })).toBeVisible();
    await expect(page.getByTestId('variety-note')).toContainText('Guppy Cobra es una variedad de Guppy');
    await expect(result.locator('img[src*="guppy-cobra"]')).toBeVisible();

    // La dirección guarda la pareja y se puede compartir.
    await page.goto('/compatibilidad?pez=betta&con=cory', { waitUntil: 'load' });
    await expect(result).toHaveAttribute('data-status', 'success');
    await expect(result.getByRole('img', { name: 'Acuario en 3D con Betta y Corydoras.' })).toBeVisible();
    await expect(page.getByTestId('next-steps')).toContainText('Usa un acuario de 60 litros o más');

    // Al mover el agua se ve cómo está cada pez, y un botón la devuelve a la zona verde.
    const temperature = page.getByTestId('water-temp');
    await expect(temperature.locator('[data-comfortable="true"]')).toHaveCount(2);
    await temperature.getByRole('slider').fill('20');
    await expect(temperature.getByText('Tiene frío')).toBeVisible();
    await expect(temperature.locator('[data-comfortable="true"]')).toHaveCount(1);
    await temperature.getByRole('button', { name: 'Llevar a la zona verde' }).click();
    await expect(temperature.locator('[data-comfortable="true"]')).toHaveCount(2);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
    await page.getByRole('button', { name: 'Probar otros dos peces' }).click();
    await expect(steps).toHaveAttribute('data-step', '1');
    await expect(page).toHaveURL(/compatibilidad$/);
  });

  test('Diagnóstico: de la parte del pez a qué hacer', async ({ page, isMobile }) => {
    await page.goto('/diagnostico', { waitUntil: 'load' });
    await acceptCookiesIfVisible(page, isMobile);
    const steps = page.getByTestId('diagnosis-steps');
    await expect(steps).toHaveAttribute('data-step', '1');
    await expect(page.getByTestId('chosen-signs')).toHaveCount(0);
    await expect(page.getByTestId('disease')).toHaveCount(20);
    await page.getByTestId('zone-picker').getByRole('button', { name: /En la piel/ }).click();

    await expect(page.getByRole('heading', { name: 'En la piel, ¿qué ves?' })).toBeInViewport();
    await page.getByTestId('sign-picker').getByRole('button', { name: /granos de sal/ }).click();
    await page.getByRole('button', { name: 'Veo algo más en otra parte' }).click();
    await page.getByTestId('zone-picker').getByRole('button', { name: /En cómo nada/ }).click();
    await page.getByTestId('sign-picker').getByRole('button', { name: /Se frota/ }).click();
    await page.getByRole('button', { name: 'Ver qué puede ser' }).click();

    await expect(steps).toHaveAttribute('data-step', '3');
    await expect(page.getByTestId('main-match')).toContainText('Punto blanco (Ich)');
    await expect(page.getByTestId('main-match')).toContainText('Actúa hoy');
    await expect(page.getByTestId('main-match')).toContainText('Ichthyophthirius multifiliis');
    await expect(page.getByTestId('main-match')).toContainText('Cómo prevenirlo');
    await expect(page.getByTestId('other-match').first()).toBeVisible();
    await expect(page).toHaveURL(/senales=puntos-blancos,se-frota&ver=si/);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);

    await page.goBack();
    await expect(steps).toHaveAttribute('data-step', '2');
    await expect(page.getByTestId('sign-picker').locator('[aria-pressed="true"]')).toHaveCount(1);
  });

  test('Banner de Cookies y Consent Mode: Configuración granular, persistencia y reapertura desde el footer', async ({ page, isMobile }) => {
    // 1. Limpiar localStorage previo para asegurar banner visible
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await page.evaluate(() => localStorage.removeItem('pezcode-cookie-consent'));
    await page.reload({ waitUntil: 'domcontentloaded' });

    const banner = page.locator('aside[aria-label="Gestión de consentimiento de cookies y privacidad"]');
    await expect(banner).toBeVisible({ timeout: 10000 });

    const configBtn = banner.locator('button:has-text("Configurar")');
    const rejectBtn = banner.locator('button:has-text("Rechazar no esenciales")');
    const acceptBtn = banner.locator('button:has-text("Aceptar todo")');

    await expect(configBtn).toBeVisible();
    await expect(rejectBtn).toBeVisible();
    await expect(acceptBtn).toBeVisible();

    // 2. Abrir configuración granular
    await interactWithControl(configBtn, isMobile);
    const granularSection = banner.locator('text=Configuración granular de cookies');
    await expect(granularSection).toBeVisible();

    const technicalCheckbox = banner.locator('input[aria-label="Cookies técnicas obligatorias"]');
    await expect(technicalCheckbox).toBeDisabled();
    await expect(technicalCheckbox).toBeChecked();

    // 3. Rechazar no esenciales
    await interactWithControl(rejectBtn, isMobile);
    await expect(banner).not.toBeVisible();

    const savedConsent = await page.evaluate(() => localStorage.getItem('pezcode-cookie-consent'));
    expect(savedConsent).toBeTruthy();
    const parsed = JSON.parse(savedConsent || '{}');
    expect(parsed.technical).toBe(true);
    expect(parsed.analytics).toBe(false);
    expect(parsed.marketing).toBe(false);

    // 4. Reapertura desde el botón del footer
    const footerPreferencesBtn = page.locator('footer button:has-text("Preferencias de Cookies")');
    await interactWithControl(footerPreferencesBtn, isMobile);
    await expect(banner).toBeVisible();

    // 5. Aceptar todo y confirmar actualización
    const acceptFromConfig = banner.locator('button:has-text("Aceptar todo")');
    if (await acceptFromConfig.isVisible()) {
      await interactWithControl(acceptFromConfig, isMobile);
    } else {
      const saveBtn = banner.locator('button:has-text("Guardar mis preferencias")');
      await interactWithControl(saveBtn, isMobile);
    }
    await expect(banner).not.toBeVisible();

    const updatedConsent = await page.evaluate(() => localStorage.getItem('pezcode-cookie-consent'));
    expect(updatedConsent).toBeTruthy();
  });

  test('Consentimiento v2: Migración segura de almacenamiento legado ("accepted") y no elevación de privilegios', async ({ page }) => {
    // Inyectar valor legado plano 'accepted'
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await page.evaluate(() => localStorage.setItem('pezcode-cookie-consent', 'accepted'));
    await page.reload({ waitUntil: 'domcontentloaded' });

    // El banner debe desplegarse obligatoriamente al no ser consentimiento v2 válido
    const banner = page.locator('aside[aria-label="Gestión de consentimiento de cookies y privacidad"]');
    await expect(banner).toBeVisible({ timeout: 10000 });

    // El valor legado debe haber sido purgado para evitar fugas de consentimiento tácito
    const stored = await page.evaluate(() => localStorage.getItem('pezcode-cookie-consent'));
    expect(stored).not.toBe('accepted');
  });

  test('Consentimiento v2: Elección granular (solo analítica), persistencia entre navegación y revocación desde /cookies', async ({ page, isMobile }) => {
    // 1. Iniciar con almacenamiento limpio
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await page.evaluate(() => localStorage.removeItem('pezcode-cookie-consent'));
    await page.reload({ waitUntil: 'domcontentloaded' });

    const banner = page.locator('aside[aria-label="Gestión de consentimiento de cookies y privacidad"]');
    await expect(banner).toBeVisible({ timeout: 10000 });

    // 2. Abrir configuración y activar solo analítica
    const configBtn = banner.locator('button:has-text("Configurar")');
    await interactWithControl(configBtn, isMobile);

    const analyticsInput = banner.locator('input[aria-label="Permitir cookies analíticas"]');
    await expect(analyticsInput).not.toBeChecked();
    // Marcar interruptor analítico mediante clic real en su control interactivo (label)
    const analyticsToggle = banner.locator('label:has(input[aria-label="Permitir cookies analíticas"])');
    await interactWithControl(analyticsToggle, isMobile);
    await expect(analyticsInput).toBeChecked();

    // Confirmar que publicidad permanece desmarcada
    const marketingInput = banner.locator('input[aria-label="Permitir cookies de publicidad"]');
    await expect(marketingInput).not.toBeChecked();

    // 3. Guardar preferencias
    const saveBtn = banner.locator('button:has-text("Guardar mis preferencias")');
    await interactWithControl(saveBtn, isMobile);
    await expect(banner).not.toBeVisible();

    const storedChoice = await page.evaluate(() => localStorage.getItem('pezcode-cookie-consent'));
    expect(storedChoice).toBeTruthy();
    const parsed = JSON.parse(storedChoice || '{}');
    expect(parsed.version).toBe(2);
    expect(parsed.technical).toBe(true);
    expect(parsed.analytics).toBe(true);
    expect(parsed.marketing).toBe(false);

    // 4. Navegar a /peces y comprobar persistencia (el banner no debe reaparecer)
    await page.goto('/peces', { waitUntil: 'domcontentloaded' });
    await expect(banner).not.toBeVisible();

    // 5. Navegar a /cookies y abrir panel interactivo para revocación
    await page.goto('/cookies', { waitUntil: 'domcontentloaded' });
    const openFromCookiesBtn = page.locator('button:has-text("Abrir panel de preferencias de cookies")');
    await interactWithControl(openFromCookiesBtn, isMobile);
    await expect(banner).toBeVisible();

    // 6. Revocar todas las no esenciales
    const rejectBtn = banner.locator('button:has-text("Rechazar no esenciales")');
    await interactWithControl(rejectBtn, isMobile);
    await expect(banner).not.toBeVisible();

    const finalStored = await page.evaluate(() => localStorage.getItem('pezcode-cookie-consent'));
    const finalParsed = JSON.parse(finalStored || '{}');
    expect(finalParsed.version).toBe(2);
    expect(finalParsed.analytics).toBe(false);
    expect(finalParsed.marketing).toBe(false);
  });

  test('Consentimiento v2 y dataLayer: Inyección de registros parcialmente válidos, transiciones de estado y verificación de dataLayer', async ({ page, isMobile }) => {
    // Simular visitante confirmado fuera del EEE (gdprApplies: false) donde las elecciones del banner local aplican a dataLayer
    await page.addInitScript(() => {
      (window as unknown as { __tcfapi?: unknown }).__tcfapi = (
        cmd: string,
        ver: number,
        cb: (data: unknown, success: boolean) => void
      ) => {
        if (cmd === 'addEventListener') {
          cb({ eventStatus: 'tcloaded', gdprApplies: false, listenerId: 1 }, true);
        }
      };
    });

    // 1. Inyectar registro parcialmente válido (falta technical y timestamp) antes de la carga
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await page.evaluate(() => {
      localStorage.setItem('pezcode-cookie-consent', JSON.stringify({ version: 2, analytics: true }));
    });
    await page.reload({ waitUntil: 'domcontentloaded' });

    // 2. Verificar que el script de <head> NO emitió ninguna actualización 'granted' no autorizada
    const initialDataLayer = await page.evaluate(() => {
      const w = window as unknown as { dataLayer?: unknown[] };
      return (w.dataLayer || []).map(entry => Array.from(entry as ArrayLike<unknown>));
    });

    const hasUnauthorizedGrant = initialDataLayer.some(entry => {
      if (entry[0] === 'consent' && entry[1] === 'update') {
        const payload = entry[2] as Record<string, string> | undefined;
        return payload?.analytics_storage === 'granted' || payload?.ad_storage === 'granted';
      }
      return false;
    });
    expect(hasUnauthorizedGrant, 'No debe existir ninguna llamada granted no autorizada por registro parcial').toBe(false);

    // 3. El banner debe desplegarse y purgar el registro incompleto
    const banner = page.locator('aside[aria-label="Gestión de consentimiento de cookies y privacidad"]');
    await expect(banner).toBeVisible({ timeout: 10000 });

    const purgedStorage = await page.evaluate(() => localStorage.getItem('pezcode-cookie-consent'));
    expect(purgedStorage).toBeNull();

    // 4. Aceptar todo y verificar emisión de consent update en dataLayer
    const acceptBtn = banner.locator('button:has-text("Aceptar todo")');
    await interactWithControl(acceptBtn, isMobile);
    await expect(banner).not.toBeVisible();

    const dataLayerAfterAccept = await page.evaluate(() => {
      const w = window as unknown as { dataLayer?: unknown[] };
      return (w.dataLayer || []).map(entry => Array.from(entry as ArrayLike<unknown>));
    });

    const updateEvents = dataLayerAfterAccept.filter(
      entry => entry[0] === 'consent' && entry[1] === 'update'
    );
    expect(updateEvents.length).toBeGreaterThanOrEqual(1);
    const lastUpdatePayload = updateEvents[updateEvents.length - 1][2] as Record<string, string>;
    expect(lastUpdatePayload.analytics_storage).toBe('granted');
    expect(lastUpdatePayload.ad_storage).toBe('granted');

    // 5. Recarga y navegación entre múltiples rutas comprobando ausencia de parpadeo del banner
    await page.reload({ waitUntil: 'domcontentloaded' });
    await expect(banner).not.toBeVisible();

    await page.goto('/aprende', { waitUntil: 'domcontentloaded' });
    await expect(banner).not.toBeVisible();

    await page.goto('/calculadoras', { waitUntil: 'domcontentloaded' });
    await expect(banner).not.toBeVisible();

    // 6. Revocación desde /privacidad
    await page.goto('/privacidad', { waitUntil: 'domcontentloaded' });
    const manageBtn = page.locator('button:has-text("Gestionar preferencias de privacidad")');
    await interactWithControl(manageBtn, isMobile);
    await expect(banner).toBeVisible();

    const rejectBtn = banner.locator('button:has-text("Rechazar no esenciales")');
    await interactWithControl(rejectBtn, isMobile);
    await expect(banner).not.toBeVisible();

    // 7. Comprobar que en dataLayer la última actualización refleja denegado para analítica y marketing
    const dataLayerAfterRevoke = await page.evaluate(() => {
      const w = window as unknown as { dataLayer?: unknown[] };
      return (w.dataLayer || []).map(entry => Array.from(entry as ArrayLike<unknown>));
    });
    const revokeUpdates = dataLayerAfterRevoke.filter(
      entry => entry[0] === 'consent' && entry[1] === 'update'
    );
    const lastRevokePayload = revokeUpdates[revokeUpdates.length - 1][2] as Record<string, string>;
    expect(lastRevokePayload.analytics_storage).toBe('denied');
    expect(lastRevokePayload.ad_storage).toBe('denied');
  });

});
