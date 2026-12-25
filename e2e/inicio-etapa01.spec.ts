import { test, expect, type Page } from '@playwright/test';
import { existsSync, readFileSync } from 'node:fs';

async function acceptCookiesIfVisible(page: Page): Promise<void> {
  const acceptBtn = page.locator('button:has-text("Aceptar todo")');
  try {
    const isVisible = await acceptBtn
      .waitFor({ state: 'visible', timeout: 1500 })
      .then(() => true)
      .catch(() => false);
    if (isVisible) {
      await acceptBtn.click();
      await expect(acceptBtn).not.toBeVisible({ timeout: 5000 });
    }
  } catch {
    // Banner ya aceptado o no presente
  }
}

const ACTIVE_ROUTES = [
  { path: '/', titleKeyword: 'Pezcode' },
  { path: '/peces', titleKeyword: 'Peces' },
  { path: '/peces/betta', titleKeyword: 'Betta' },
  { path: '/peces/guppy', titleKeyword: 'Guppy' },
  { path: '/sobre-nosotros', titleKeyword: 'Pezcode' },
  { path: '/contacto', titleKeyword: 'Contacto' },
  { path: '/seguridad', titleKeyword: 'Seguridad' },
  { path: '/privacidad', titleKeyword: 'Privacidad' },
  { path: '/terminos', titleKeyword: 'Términos' },
  { path: '/cookies', titleKeyword: 'Cookies' },
  { path: '/avisos', titleKeyword: 'Avisos' },
  { path: '/peces/oscar', titleKeyword: 'Óscar' },
  { path: '/aprende', titleKeyword: 'Pezcode' },
  { path: '/calculadoras', titleKeyword: 'Calculadora' },
  { path: '/compatibilidad', titleKeyword: 'Compatib' },
  { path: '/buscador', titleKeyword: 'Pezcode' },
  { path: '/diagnostico', titleKeyword: 'Diagn' },
  { path: '/faq', titleKeyword: 'Pezcode' },
  { path: '/glosario', titleKeyword: 'Glosario' },
  { path: '/trucos-y-ahorro', titleKeyword: 'Trucos' },
];

const RECOVERED_ROUTES = [
  '/peces',
  '/peces/betta',
  '/aprende',
  '/calculadoras',
  '/compatibilidad',
  '/buscador',
  '/diagnostico',
  '/faq',
  '/glosario',
  '/trucos-y-ahorro',
];

const NAV_LABELS = ['Inicio', 'Peces', 'Guías', 'Calculadoras', 'Compatibilidad', 'Diagnóstico'];

test.describe('Etapa 01 — Inicio (PezCode Original)', () => {
  for (const route of ACTIVE_ROUTES) {
    test(`Ruta activa ${route.path}: 200, H1 único, cero overflow, cero imágenes rotas y cero Cloudinary`, async ({ page }) => {
      const pageErrors: string[] = [];
      const hydrationErrors: string[] = [];
      const localHttpErrors: string[] = [];
      const cloudinaryRequests: string[] = [];

      page.on('pageerror', (err) => pageErrors.push(err.message));
      page.on('console', (msg) => {
        if (msg.type() === 'error') {
          const text = msg.text();
          if (
            text.includes('Hydration failed') ||
            text.includes('Minified React error') ||
            text.includes('Uncaught Error') ||
            /hydrat/i.test(text)
          ) {
            hydrationErrors.push(text);
          }
        }
      });
      page.on('request', (req) => {
        if (req.url().includes('res.cloudinary.com')) {
          cloudinaryRequests.push(req.url());
        }
      });
      page.on('response', (res) => {
        const url = res.url();
        const isNextStaticPrefetch = url.includes('?_rsc=') && url.includes('__next.');
        if (
          res.status() >= 400 &&
          !isNextStaticPrefetch &&
          (url.includes('127.0.0.1') || url.includes('localhost') || url.includes('pezcode.me'))
        ) {
          localHttpErrors.push(`${res.status()} ${url}`);
        }
      });

      const response = await page.goto(route.path, { waitUntil: 'load' });
      expect(response?.status()).toBe(200);

      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('h1').first()).toBeVisible();

      const title = await page.title();
      expect(title.toLowerCase()).toContain(route.titleKeyword.toLowerCase());

      // Cero overflow horizontal
      const hasOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth
      );
      expect(hasOverflow).toBe(false);

      // Los desplegables cerrados no cargan sus imágenes: se abren para comprobarlas también.
      await page.locator('details').evaluateAll((items: HTMLDetailsElement[]) => items.forEach((item) => { item.open = true; }));
      // Cargar también las imágenes diferidas antes de comprobar su integridad.
      for (const img of await page.locator('img[loading="lazy"]').all()) {
        await img.scrollIntoViewIfNeeded();
        await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
      }
      // Todas las imágenes <img> cargadas y reales
      const brokenImages = await page.evaluate(() => {
        return Array.from(document.querySelectorAll<HTMLImageElement>('img'))
          .filter((img) => !img.complete || img.naturalWidth === 0)
          .map((img) => img.src);
      });
      expect(brokenImages).toEqual([]);

      // Cero peticiones a Cloudinary
      expect(cloudinaryRequests).toEqual([]);

      // Cero errores locales HTTP, runtime o hidratación React 19
      expect(localHttpErrors).toEqual([]);
      expect(pageErrors).toEqual([]);
      expect(hydrationErrors).toEqual([]);
    });
  }

  test('Navegación principal (escritorio y móvil) muestra todas las secciones', async ({ page }) => {
    await page.goto('/?ref=test#calculadora-litraje', { waitUntil: 'load' });

    // Barra promocional oculta en Inicio (incluyendo anclas y parámetros de consulta)
    const promoBar = page.locator('[aria-label="Aviso de utilidad"]');
    await expect(promoBar).toHaveCount(0);

    const viewportWidth = page.viewportSize()?.width ?? 1280;
    const nav = page.locator('nav').first();

    if (viewportWidth >= 1280) {
      const navText = await nav.innerText();
      for (const label of NAV_LABELS) {
        expect(navText).toContain(label);
      }
    } else {
      const menuBtn = page.locator('button[aria-controls="mobile-menu"]');
      await expect(menuBtn).toBeVisible();
      await menuBtn.click();
      const mobileMenu = page.locator('#mobile-menu');
      await expect(mobileMenu).toBeVisible();
      const mobileText = await mobileMenu.innerText();
      for (const label of NAV_LABELS) {
        expect(mobileText).toContain(label);
      }
      await menuBtn.click();
      await expect(mobileMenu).toBeHidden();
    }

    // Visible en /peces y /peces/betta, y al hacer clic vuelve a /#calculadora-litraje ocultándose
    await page.goto('/peces/betta', { waitUntil: 'load' });
    await expect(promoBar).toBeVisible();
    const promoLink = promoBar.locator('a');
    await expect(promoLink).toHaveAttribute('href', '/#calculadora-litraje');
    await promoLink.click();
    await page.waitForURL('**/#calculadora-litraje');
    await expect(page.locator('#calculadora-litraje')).toBeVisible();
    await expect(promoBar).toHaveCount(0);
  });

  test('Home 2.0: portada adaptativa y búsqueda desde navegación', async ({ page }) => {
    await page.goto('/', { waitUntil: 'load' });
    await acceptCookiesIfVisible(page);
    const layout = page.getByTestId('home-hero-layout');
    const heading = layout.locator('h1');
    const calculator = layout.locator('#calculadora-litraje');
    await expect(heading).toBeVisible();
    await expect(calculator).toBeVisible();
    const titleBox = await heading.boundingBox();
    const calcBox = await calculator.boundingBox();
    expect(titleBox).not.toBeNull();
    expect(calcBox).not.toBeNull();
    if (!titleBox || !calcBox) throw new Error('Falta la geometría del hero');
    if ((page.viewportSize()?.width ?? 1280) >= 1280) {
      expect(calcBox.x).toBeGreaterThan(titleBox.x + titleBox.width - 1);
    } else {
      expect(calcBox.y).toBeGreaterThan(titleBox.y + titleBox.height);
    }

    const menuButton = page.getByRole('button', { name: 'Abrir menú principal' });
    if (await menuButton.isVisible()) await menuButton.click();
    const search = page.getByRole('searchbox', { name: 'Buscar especies en PezCode' });
    await expect(search).toBeVisible();
    await search.fill('guppy');
    await page.getByRole('button', { name: 'Ir a resultados de peces' }).click();
    await page.waitForURL(url => (url.pathname === '/peces' || url.pathname === '/peces/') && url.searchParams.get('q') === 'guppy');
    await expect(page.locator('#peces-search')).toHaveValue('guppy');
    await expect(page.getByTestId('peces-result-count')).toContainText('2 peces y 5 variedades');
  });

  test('Home 2.0: cuatro pilares y categorías enlazadas a filtros reales', async ({ page }) => {
    await page.goto('/', { waitUntil: 'load' });
    await acceptCookiesIfVisible(page);
    await expect(page.getByTestId('home-pillars').locator('article')).toHaveCount(4);
    await expect(page.getByTestId('home-category-grid').locator('a')).toHaveCount(4);
    const categories = [
      ['principiantes', 18], ['comunitarios', 22], ['acuario-60l', 19], ['cuidados-especificos', 13],
    ] as const;
    for (const [category, count] of categories) {
      await page.getByTestId(`home-category-${category}`).click();
      await page.waitForURL(url => url.searchParams.get('categoria') === category);
      await expect(page.getByTestId('peces-result-count')).toContainText(`${count} peces`);
      await expect(page.getByTestId('transferred-volume-banner')).toHaveCount(0);
      await page.goto('/', { waitUntil: 'load' });
    }
  });

  test('Transferencia de volumen estimado desde Inicio hacia Peces, filtros y navegación a ficha', async ({ page }) => {
    await page.goto('/', { waitUntil: 'load' });
    await acceptCookiesIfVisible(page);

    // 60 x 30 x 35 cm @ 90% => 56.7 L estimados
    const exploreLink = page.getByTestId('explore-peces-with-volume');
    await expect(exploreLink).toBeVisible();
    await exploreLink.click();

    await page.waitForURL('**/peces**');
    await expect(page.getByTestId('transferred-volume-banner')).toContainText('56.7 L');
    await expect(page.getByTestId('peces-result-count')).toContainText('7 peces');

    // Quitar filtro de volumen -> todos los peces
    await page.getByRole('button', { name: /Quitar filtro de volumen/i }).click();
    await expect(page.getByTestId('peces-result-count')).toContainText('35 peces y 48 variedades');

    // Buscador + combinación de filtros
    await page.locator('#peces-search').fill('Puntigrus');
    await expect(page.getByTestId('peces-result-count')).toContainText('1 pez y 3 variedades');
    await expect(page.getByTestId('pez-card-barbo-tigre')).toBeVisible();

    // Limpiar y abrir ficha individual de Betta
    await page.getByRole('button', { name: 'Limpiar', exact: true }).click();
    await expect(page.getByTestId('peces-result-count')).toContainText('35 peces y 48 variedades');
    await page.getByTestId('pez-card-betta').click();

    await page.waitForURL('**/peces/betta**');
    await expect(page.locator('h1')).toContainText('Betta');
    await expect(page.getByTestId('species-varieties').locator('a')).toHaveCount(4);
  });

  test('Calculadora interactiva en portada azul: cálculo exacto, cambio de unidad, llenado y validación', async ({ page }) => {
    await page.goto('/', { waitUntil: 'load' });
    await acceptCookiesIfVisible(page);

    const calc = page.locator('#calculadora-litraje');
    await expect(calc).toBeVisible();

    // Valores iniciales 60 x 30 x 35 cm @ 90% => 63.0 L bruto / 56.7 L agua estimada
    await expect(page.getByTestId('gross-liters-value')).toContainText('63.0');
    await expect(page.getByTestId('gross-gallons-value')).toContainText('16.6');
    await expect(page.getByTestId('estimated-water-liters-value')).toContainText('56.7');
    await expect(page.getByTestId('estimated-water-gallons-value')).toContainText('15.0');

    // Diagrama SVG visible con etiquetas de dimensiones
    const diagram = calc.locator('svg[role="img"]');
    await expect(diagram).toBeVisible();
    await expect(diagram).toContainText('Largo: 60 cm');

    // Actualización instantánea: 80 x 40 x 45 cm => 144.0 L bruto, 129.6 L al 90%
    await page.locator('#calc-largo').fill('80');
    await page.locator('#calc-ancho').fill('40');
    await page.locator('#calc-alto').fill('45');
    await expect(page.getByTestId('gross-liters-value')).toContainText('144.0');
    await expect(page.getByTestId('estimated-water-liters-value')).toContainText('129.6');

    // Cambiar nivel de llenado a 100%
    await page.locator('#calc-llenado').fill('100');
    await expect(page.getByTestId('estimated-water-liters-value')).toContainText('144.0');

    // Cambiar unidad a pulgadas y volver a cm sin pérdida de precisión
    const inchBtn = page.getByRole('button', { name: /Pulgadas/i });
    await inchBtn.scrollIntoViewIfNeeded();
    await inchBtn.click();
    await expect(page.locator('#calc-largo')).toHaveValue('31.5');
    await expect(page.getByTestId('gross-liters-value')).toContainText('144.0');
    await expect(diagram).toContainText('in');

    const cmBtn = page.getByRole('button', { name: /Centímetros/i });
    await cmBtn.click();
    await expect(page.locator('#calc-largo')).toHaveValue('80');
    await expect(page.getByTestId('gross-liters-value')).toContainText('144.0');

    // Validar entrada negativa / vacía
    await page.locator('#calc-largo').fill('-10');
    await expect(calc.locator('[role="alert"]')).toBeVisible();

    await page.locator('#calc-largo').fill('');
    await expect(calc.locator('[role="alert"]')).toBeVisible();
  });

  test('Home 2.0: guías desplegables, ancla educativa y footer accesible', async ({ page }) => {
    await page.goto('/', { waitUntil: 'load' });
    await acceptCookiesIfVisible(page);
    const education = page.getByTestId('home-education-grid');
    await expect(education.locator('article')).toHaveCount(4);
    const first = education.locator('details').first();
    await expect(first).not.toHaveAttribute('open', '');
    await first.locator('summary').click();
    await expect(first).toHaveAttribute('open', '');
    await expect(first.locator('p')).toBeVisible();
    await first.locator('summary').click();
    await expect(first).not.toHaveAttribute('open', '');
    const footer = page.getByTestId('site-footer');
    await expect(footer.getByRole('link', { name: 'Política de privacidad' })).toHaveAttribute('href', '/privacidad');
    await expect(footer.getByRole('button', { name: /preferencias de cookies/i })).toBeVisible();
    await footer.getByRole('link', { name: 'Guías esenciales' }).click();
    await expect(page.locator('#fundamentos-acuario')).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  });

  test('Home 2.0: interacción táctil, teclado y movimiento reducido', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/', { waitUntil: 'load' });
    await acceptCookiesIfVisible(page);
    const skip = page.getByRole('link', { name: 'Saltar al contenido principal' });
    await expect(skip).toHaveAttribute('href', '#contenido-principal');
    await skip.focus();
    await expect(skip).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.locator('main#contenido-principal')).toBeFocused();
    const slider = page.locator('#calc-llenado');
    const box = await slider.boundingBox();
    expect(box?.height ?? 0).toBeGreaterThanOrEqual(44);
    const animation = await page.locator('svg[class*="animate-wave"]').first().evaluate(el => getComputedStyle(el).animationName);
    expect(animation).toBe('none');
    const menu = page.locator('button[aria-controls="mobile-menu"]');
    if (await menu.isVisible()) {
      await menu.click();
      await expect(page.locator('#mobile-menu')).toBeVisible();
      await page.locator('#mobile-menu input').focus();
      await page.keyboard.press('Escape');
      await expect(page.locator('#mobile-menu')).toHaveCount(0);
      await expect(menu).toBeFocused();
    }
    await page.locator('#calc-largo').fill('1000');
    await page.locator('#calc-ancho').fill('1000');
    await page.locator('#calc-alto').fill('1000');
    await expect(page.getByTestId('gross-liters-value')).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  });

  test('Exportación: cabeceras de seguridad y noindex exclusivamente en Preview', () => {
    const headers = readFileSync('out/_headers', 'utf8');
    expect(headers).toContain('X-Content-Type-Options: nosniff');
    expect(headers).toContain('X-Frame-Options: SAMEORIGIN');
    const branch = process.env.CF_PAGES_BRANCH || process.env.GITHUB_REF_NAME || '';
    const isPreview = (Boolean(branch) && branch !== 'main') || process.env.CF_PAGES_ENVIRONMENT === 'preview';
    if (isPreview) {
      expect(headers).toContain('X-Robots-Tag: noindex, nofollow');
    } else {
      expect(headers).not.toContain('X-Robots-Tag: noindex');
    }
  });

  test('Portada: fondo responsive local o respaldo sin peticiones rotas', async ({ page }) => {
    await page.goto('/', { waitUntil: 'load' });
    const desktop = '/images/home/pezcode-home-hero-desktop.webp';
    const mobile = '/images/home/pezcode-home-hero-mobile.webp';
    const hasArtwork = [desktop, mobile].every(path => existsSync('out' + path));
    const picture = page.getByTestId('home-hero-picture');
    if (!hasArtwork) {
      await expect(picture).toHaveCount(0);
    } else {
      const img = picture.locator('img');
      await expect(img).toHaveJSProperty('complete', true);
      expect(await img.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
      const expectedPath = (page.viewportSize()?.width ?? 1440) <= 600 ? mobile : desktop;
      expect(await img.evaluate((el: HTMLImageElement) => new URL(el.currentSrc).pathname)).toBe(expectedPath);
    }
    await expect(page.locator('#calculadora-litraje')).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  });

  test('Home: imágenes educativas locales con carga diferida y respaldo', async ({ page }) => {
    await page.goto('/', { waitUntil: 'load' });
    await acceptCookiesIfVisible(page);
    const grid = page.getByTestId('home-education-grid');
    const cards = grid.locator('article');
    await expect(cards).toHaveCount(4);
    const files = ['ciclado', 'filtracion', 'alimentacion', 'mantenimiento'];
    for (let i = 0; i < files.length; i++) {
      const path = '/images/home/home-guia-' + files[i] + '.webp';
      const img = cards.nth(i).locator('img');
      if (existsSync('out' + path)) {
        await expect(img).toHaveAttribute('src', path);
        await expect(img).toHaveAttribute('loading', 'lazy');
        await img.scrollIntoViewIfNeeded();
        await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
      } else {
        await expect(img).toHaveCount(0);
      }
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  });

  test('Pez del día: ilustración local de Preview y respaldo editorial', async ({ page }) => {
    await page.goto('/', { waitUntil: 'load' });
    await acceptCookiesIfVisible(page);
    const branch = process.env.CF_PAGES_BRANCH || process.env.GITHUB_REF_NAME || '';
    const isPreview = (Boolean(branch) && branch !== 'main') || process.env.CF_PAGES_ENVIRONMENT === 'preview';
    const daily = page.getByTestId('fish-of-the-day-preview');
    if (!isPreview) {
      await expect(daily).toHaveCount(0);
      return;
    }
    await expect(daily).toBeVisible();
    const href = await daily.getByRole('link', { name: 'Ver ficha completa' }).getAttribute('href');
    const slug = href?.split('/').filter(Boolean).pop();
    expect(['betta', 'guppy', 'neon-tetra', 'barbo-tigre', 'cory', 'ancistrus']).toContain(slug);
    const filename = slug === 'cory' ? 'corydoras-paleatus' : slug;
    const path = '/images/peces/ilustraciones/' + filename + '.webp';
    const img = daily.locator('img');
    if (existsSync('out' + path)) {
      await expect(img).toHaveAttribute('src', path);
      await img.scrollIntoViewIfNeeded();
      await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
    } else {
      await expect(img).toHaveCount(0);
      await expect(daily.getByRole('img', { name: /Imagen pendiente/ })).toBeVisible();
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  });

  test('Home: proporciones de imagen y controles dentro de su contenedor', async ({ page }) => {
    await page.goto('/', { waitUntil: 'load' });
    await acceptCookiesIfVisible(page);
    const picture = page.getByTestId('home-hero-picture');
    if (await picture.count()) {
      const photoBox = await picture.boundingBox();
      const shadeBox = await page.getByTestId('home-hero-shade').boundingBox();
      expect(photoBox).not.toBeNull();
      expect(shadeBox).not.toBeNull();
      if (photoBox && shadeBox) {
        expect(Math.abs(photoBox.height - shadeBox.height)).toBeLessThan(2);
        expect(Math.abs(photoBox.y - shadeBox.y)).toBeLessThan(2);
      }
    }
    const calculator = page.locator('#calculadora-litraje');
    const unit = calculator.getByRole('group', { name: 'Unidad de medida' });
    const bounds = await calculator.boundingBox();
    const unitBounds = await unit.boundingBox();
    expect(bounds).not.toBeNull();
    expect(unitBounds).not.toBeNull();
    if (bounds && unitBounds) {
      expect(unitBounds.x).toBeGreaterThanOrEqual(bounds.x);
      expect(unitBounds.x + unitBounds.width).toBeLessThanOrEqual(bounds.x + bounds.width + 1);
    }
    for (const image of await page.getByTestId('home-education-grid').locator('img').all()) {
      await image.scrollIntoViewIfNeeded();
      const box = await image.boundingBox();
      expect(box?.height ?? 0).toBeGreaterThan(0);
      if (box) expect(Math.abs(box.width / box.height - 16 / 9)).toBeLessThan(0.04);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  });

  test('Todos los enlaces internos de Inicio tienen destino válido y las rutas recuperadas están publicadas', async ({ page, request }) => {
    await page.goto('/', { waitUntil: 'load' });

    const internalHrefs = await page.evaluate(() => {
      return Array.from(document.querySelectorAll<HTMLAnchorElement>('a[href]'))
        .map((a) => a.getAttribute('href') || '')
        .filter((href) => href.startsWith('/'));
    });

    expect(internalHrefs.length).toBeGreaterThan(0);

    const uniquePaths = new Set(internalHrefs.map((h) => h.split('#')[0] || '/'));
    for (const p of uniquePaths) {
      const res = await request.get(p);
      expect(res.status(), `Ruta interna enlazada rota: ${p}`).toBe(200);
    }

    for (const route of RECOVERED_ROUTES) {
      const res = await request.get(route);
      expect(res.status(), `Ruta recuperada no publicada: ${route}`).toBe(200);
    }
  });
});
