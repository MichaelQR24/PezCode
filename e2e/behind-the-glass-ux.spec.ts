import { test, expect } from '@playwright/test';
import path from 'path';
import fs from 'fs';

const ARTIFACT_DIR = 'C:/Users/USER/.gemini/antigravity/brain/020677f8-dc20-444e-aa57-5a4b0ece7289';

test.describe('UX y Visual Inspection: Detrás del Cristal', () => {
  // Test across both V2 and standard templates
  const testPages = [
    { slug: 'betta', type: 'V2', expectedStory: 'El respirador de los arrozales' },
    { slug: 'ancistrus', type: 'V2', expectedStory: 'El refugio de la madera oscura' },
    { slug: 'otocinclus', type: 'Estándar', expectedStory: 'La pecera más limpia de la casa' },
    { slug: 'cherry', type: 'Estándar', expectedStory: 'Una piel vacía entre las plantas' },
  ];

  for (const pageInfo of testPages) {
    test(`Renderizado, sin scroll horizontal e interactividad en /atlas/${pageInfo.slug} (${pageInfo.type})`, async ({ page, viewport, isMobile }) => {
      // 1. Pre-configurar consentimiento válido para que el CookieBanner nunca interfiera
      await page.addInitScript(() => {
        try {
          localStorage.setItem('pezcode-cookie-consent', JSON.stringify({
            version: 2,
            timestamp: Date.now(),
            technical: true,
            analytics: false,
            marketing: false
          }));
        } catch {}
      });

      // 2. Navegar a la ficha
      await page.goto(`/atlas/${pageInfo.slug}`, { waitUntil: 'domcontentloaded' });

      // 3. Localizar la sección Detrás del Cristal
      const section = page.locator('#detras-del-cristal');
      await expect(section).toBeVisible({ timeout: 10000 });
      await section.evaluate((el) => el.scrollIntoView({ block: 'start', inline: 'nearest' }));

      // 4. Verificar encabezado y título de la historia esperada
      const storyTitle = section.locator(`text="${pageInfo.expectedStory}"`);
      await expect(storyTitle).toBeVisible();

      // 5. Verificar presencia del disclaimer de transparencia editorial
      const disclaimer = section.locator('text="Transparencia editorial:"');
      await expect(disclaimer).toBeVisible();

      // 6. Verificar sección técnica "Lo que queda detrás de la historia"
      const technicalTitle = section.locator('text="Lo que queda detrás de la historia"');
      await expect(technicalTitle).toBeVisible();

      // 7. Verificar ausencia de desbordamiento horizontal en el viewport
      const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
      const clientWidth = await page.evaluate(() => document.documentElement.clientWidth);
      expect(scrollWidth, `Desbordamiento horizontal detectado en viewport ${viewport?.width}px`).toBeLessThanOrEqual(clientWidth + 1);

      // 8. Interacción de lectura: botón expandir / contraer
      const toggleBtn = section.locator('button[aria-controls="story-extended-text"]');
      if (await toggleBtn.isVisible().catch(() => false)) {
        await expect(toggleBtn).toHaveAttribute('aria-expanded', 'false');
        await expect(toggleBtn).toContainText('Leer historia completa');

        await toggleBtn.evaluate((el) => el.scrollIntoView({ block: 'center', inline: 'nearest' }));
        if (isMobile) {
          await toggleBtn.tap();
        } else {
          await toggleBtn.click();
        }
        await expect(toggleBtn).toHaveAttribute('aria-expanded', 'true');
        await expect(toggleBtn).toContainText('Contraer historia');

        // Volver a contraer asegurando centrado en vista
        await toggleBtn.evaluate((el) => el.scrollIntoView({ block: 'center', inline: 'nearest' }));
        if (isMobile) {
          await toggleBtn.tap();
        } else {
          await toggleBtn.click();
        }
        await expect(toggleBtn).toHaveAttribute('aria-expanded', 'false');
        await expect(toggleBtn).toContainText('Leer historia completa');
      }

      // 9. En pantallas seleccionadas (375px y 1440px en Betta), capturar screenshot para el informe de evidencia visual
      if ((viewport?.width === 375 || viewport?.width === 1440) && pageInfo.slug === 'betta') {
        const screenshotFilename = `behind-the-glass-betta-${viewport.width}px.png`;
        const localPath = path.join('.qa', 'screenshots', screenshotFilename);
        const artifactPath = path.join(ARTIFACT_DIR, screenshotFilename);

        // Ensure directories
        fs.mkdirSync(path.join('.qa', 'screenshots'), { recursive: true });
        if (fs.existsSync(ARTIFACT_DIR)) {
          fs.mkdirSync(ARTIFACT_DIR, { recursive: true });
        }

        await section.screenshot({ path: localPath });
        if (fs.existsSync(ARTIFACT_DIR)) {
          await section.screenshot({ path: artifactPath });
        }
      }
    });
  }

  test('Navegación fluida desde Índice de Contenido (TOC) en Ficha V2 (/atlas/betta)', async ({ page }) => {
    // 1. Pre-configurar consentimiento válido para evitar que el CookieBanner bloquee la vista
    await page.addInitScript(() => {
      try {
        localStorage.setItem('pezcode-cookie-consent', JSON.stringify({
          version: 2,
          timestamp: Date.now(),
          technical: true,
          analytics: false,
          marketing: false
        }));
      } catch {}
    });

    await page.goto('/atlas/betta', { waitUntil: 'domcontentloaded' });

    // Aceptar cookies si aún estuvieran visibles
    const cookieBtn = page.locator('button:has-text("Aceptar todo")');
    try {
      const isVisible = await cookieBtn.waitFor({ state: 'visible', timeout: 1500 }).then(() => true).catch(() => false);
      if (isVisible) {
        await cookieBtn.click();
        await expect(cookieBtn).not.toBeVisible({ timeout: 5000 });
      }
    } catch {}

    // El botón de índice debe incluir "Detrás del Cristal"
    const tocBtn = page.locator('nav[aria-label="Índice de la guía"] button:has-text("Detrás del Cristal")');
    await expect(tocBtn).toBeVisible({ timeout: 5000 });
    await tocBtn.scrollIntoViewIfNeeded();

    // Click en el enlace del índice
    await tocBtn.click();
    await page.waitForTimeout(600);

    // Verificar que la sección esté visible y en viewport
    const section = page.locator('#detras-del-cristal');
    await expect(section).toBeInViewport();
  });
});
