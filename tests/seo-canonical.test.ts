import fs from 'fs';
import path from 'path';
import { describe, it, expect } from 'vitest';
import sitemap from '@/app/sitemap';
import { metadata as homeMetadata } from '@/app/page';
import { metadata as pecesMetadata } from '@/app/peces/page';
import { metadata as privacidadMetadata } from '@/app/privacidad/page';
import { metadata as terminosMetadata } from '@/app/terminos/page';
import { metadata as cookiesMetadata } from '@/app/cookies/page';
import { metadata as avisosMetadata } from '@/app/avisos/page';
import { metadata as seguridadMetadata } from '@/app/seguridad/page';
import { metadata as contactoMetadata } from '@/app/contacto/page';
import { metadata as sobreNosotrosMetadata } from '@/app/sobre-nosotros/page';
import { validateExactCanonicals, validateSitemapCorrespondence } from '@/scripts/audit-seo';

const STAGED_ROUTE_FILES = [
  'app/atlas/_staged.page.tsx',
  'app/atlas/[fishId]/_staged.page.tsx',
  'app/aprende/_staged.page.tsx',
  'app/aprende/[articleId]/_staged.page.tsx',
  'app/calculadoras/_staged.page.tsx',
  'app/compatibilidad/_staged.page.tsx',
  'app/buscador/_staged.page.tsx',
  'app/diagnostico/_staged.page.tsx',
  'app/faq/_staged.page.tsx',
  'app/glosario/_staged.page.tsx',
  'app/trucos-y-ahorro/_staged.page.tsx',
];

const WITHDRAWN_PREFIXES = [
  'https://pezcode.me/atlas',
  'https://pezcode.me/aprende',
  'https://pezcode.me/calculadoras',
  'https://pezcode.me/compatibilidad',
  'https://pezcode.me/buscador',
  'https://pezcode.me/diagnostico',
  'https://pezcode.me/faq',
  'https://pezcode.me/glosario',
  'https://pezcode.me/trucos-y-ahorro',
];

describe('SEO Technical - Etapa 01 (Inicio) Canonical, Sitemap & Staged Routes', () => {
  describe('Sitemap integrity (Etapa 02.1)', () => {
    it('debe generar exactamente las 15 URLs activas únicas y válidas', async () => {
      const items = await sitemap();
      expect(items.length).toBe(15);

      const urls = items.map((i) => i.url);
      const uniqueUrls = new Set(urls);
      expect(uniqueUrls.size).toBe(urls.length);

      for (const url of urls) {
        expect(url.startsWith('https://pezcode.me')).toBe(true);
      }

      expect(urls).toEqual([
        'https://pezcode.me/',
        'https://pezcode.me/peces',
        'https://pezcode.me/sobre-nosotros',
        'https://pezcode.me/contacto',
        'https://pezcode.me/seguridad',
        'https://pezcode.me/privacidad',
        'https://pezcode.me/terminos',
        'https://pezcode.me/cookies',
        'https://pezcode.me/avisos',
        'https://pezcode.me/peces/betta',
        'https://pezcode.me/peces/guppy',
        'https://pezcode.me/peces/neon-tetra',
        'https://pezcode.me/peces/barbo-tigre',
        'https://pezcode.me/peces/ancistrus',
        'https://pezcode.me/peces/cory',
      ]);
    });

    it('no debe incluir rutas funcionales retiradas temporalmente en el sitemap', async () => {
      const items = await sitemap();
      const urls = items.map((i) => i.url);

      for (const prefix of WITHDRAWN_PREFIXES) {
        expect(urls.some((u) => u === prefix || u.startsWith(`${prefix}/`))).toBe(false);
      }
    });

    it('debe preservar todos los entrypoints retirados temporalmente como _staged.page.tsx', () => {
      for (const relPath of STAGED_ROUTE_FILES) {
        const stagedAbs = path.join(process.cwd(), relPath);
        const activeAbs = stagedAbs.replace('_staged.page.tsx', 'page.tsx');
        expect(fs.existsSync(stagedAbs), `Falta archivo preservado ${relPath}`).toBe(true);
        expect(fs.existsSync(activeAbs), `Ruta retirada aún activa: ${activeAbs}`).toBe(false);
      }
    });
  });

  describe('Canonical URLs in metadata', () => {
    it('app/layout.tsx no debe forzar canonical global a la raíz (evitando herencia errónea)', async () => {
      const { metadata } = await import('@/app/layout');
      expect(metadata.alternates?.canonical).toBeUndefined();
    });

    it('las páginas activas (Inicio + Peces + institucionales + legales) deben declarar su canonical específico', () => {
      expect(homeMetadata.alternates?.canonical).toBe('https://pezcode.me/');
      expect(pecesMetadata.alternates?.canonical).toBe('https://pezcode.me/peces');
      expect(contactoMetadata.alternates?.canonical).toBe('https://pezcode.me/contacto');
      expect(sobreNosotrosMetadata.alternates?.canonical).toBe('https://pezcode.me/sobre-nosotros');
      expect(privacidadMetadata.alternates?.canonical).toBe('https://pezcode.me/privacidad');
      expect(terminosMetadata.alternates?.canonical).toBe('https://pezcode.me/terminos');
      expect(cookiesMetadata.alternates?.canonical).toBe('https://pezcode.me/cookies');
      expect(avisosMetadata.alternates?.canonical).toBe('https://pezcode.me/avisos');
      expect(seguridadMetadata.alternates?.canonical).toBe('https://pezcode.me/seguridad');
    });
  });

  describe('Exact Canonical & Sitemap Validator Engine', () => {
    it('validateExactCanonicals debe validar fixtures limpios y detectar canónicos cruzados o faltantes', () => {
      const tempDir = path.join(process.cwd(), '.qa', '__test_canonical_fixtures__');
      try {
        fs.mkdirSync(path.join(tempDir, 'atlas'), { recursive: true });

        fs.writeFileSync(
          path.join(tempDir, 'index.html'),
          '<html><head><link rel="canonical" href="https://pezcode.me/" /></head></html>'
        );
        fs.writeFileSync(
          path.join(tempDir, 'atlas', 'betta.html'),
          '<html><head><link rel="canonical" href="https://pezcode.me/atlas/betta" /></head></html>'
        );
        fs.writeFileSync(
          path.join(tempDir, '404.html'),
          '<html><head><meta name="robots" content="noindex" /></head></html>'
        );

        const validRes = validateExactCanonicals(tempDir);
        expect(validRes.valid).toBe(true);
        expect(validRes.errors).toEqual([]);
        expect(validRes.indexableCount).toBe(2);

        fs.writeFileSync(
          path.join(tempDir, 'atlas', 'guppy.html'),
          '<html><head><link rel="canonical" href="https://pezcode.me/atlas/betta" /></head></html>'
        );
        const crossRes = validateExactCanonicals(tempDir);
        expect(crossRes.valid).toBe(false);
        expect(
          crossRes.errors.some(
            (e) => e.includes('Canonical cruzado o discrepante') || e.includes('duplicada')
          )
        ).toBe(true);

        fs.writeFileSync(
          path.join(tempDir, 'atlas', 'cory.html'),
          '<html><head><title>Sin canonical</title></head></html>'
        );
        const missingRes = validateExactCanonicals(tempDir);
        expect(missingRes.valid).toBe(false);
        expect(
          missingRes.errors.some((e) => e.includes('Falta etiqueta <link rel="canonical">'))
        ).toBe(true);
      } finally {
        if (fs.existsSync(tempDir)) {
          fs.rmSync(tempDir, { recursive: true, force: true });
        }
      }
    });

    it('validateSitemapCorrespondence debe validar correspondencia con fixtures y detectar URLs huérfanas', () => {
      const tempDir = path.join(process.cwd(), '.qa', '__test_sitemap_fixtures__');
      try {
        fs.mkdirSync(path.join(tempDir, 'atlas'), { recursive: true });

        fs.writeFileSync(
          path.join(tempDir, 'index.html'),
          '<html><head><link rel="canonical" href="https://pezcode.me/" /></head></html>'
        );
        fs.writeFileSync(
          path.join(tempDir, 'atlas', 'betta.html'),
          '<html><head><link rel="canonical" href="https://pezcode.me/atlas/betta" /></head></html>'
        );

        const validSitemap =
          '<urlset><url><loc>https://pezcode.me/</loc></url><url><loc>https://pezcode.me/atlas/betta</loc></url></urlset>';
        fs.writeFileSync(path.join(tempDir, 'sitemap.xml'), validSitemap);

        const validRes = validateSitemapCorrespondence(tempDir);
        expect(validRes.valid).toBe(true);
        expect(validRes.errors).toEqual([]);

        const orphanSitemap =
          '<urlset><url><loc>https://pezcode.me/</loc></url><url><loc>https://pezcode.me/atlas/betta</loc></url><url><loc>https://pezcode.me/atlas/404-fantasma</loc></url></urlset>';
        fs.writeFileSync(path.join(tempDir, 'sitemap.xml'), orphanSitemap);

        const orphanRes = validateSitemapCorrespondence(tempDir);
        expect(orphanRes.valid).toBe(false);
        expect(
          orphanRes.errors.some((e) => e.includes('sin página indexable correspondiente'))
        ).toBe(true);
      } finally {
        if (fs.existsSync(tempDir)) {
          fs.rmSync(tempDir, { recursive: true, force: true });
        }
      }
    });

    it('si el directorio out/ ya fue generado, debe cumplir correspondencia exacta de las 15 páginas activas', () => {
      const outPath = path.join(process.cwd(), 'out');
      if (fs.existsSync(outPath) && fs.existsSync(path.join(outPath, 'index.html'))) {
        const canonicalRes = validateExactCanonicals(outPath);
        expect(canonicalRes.valid).toBe(true);
        expect(canonicalRes.errors).toEqual([]);
        expect(canonicalRes.indexableCount).toBe(15);

        const sitemapRes = validateSitemapCorrespondence(outPath);
        expect(sitemapRes.valid).toBe(true);
        expect(sitemapRes.errors).toEqual([]);
        expect(sitemapRes.sitemapCount).toBe(15);
        expect(sitemapRes.indexableCount).toBe(15);
      }
    });
  });
});
