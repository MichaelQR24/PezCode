import fs from 'fs';
import path from 'path';
import { describe, it, expect } from 'vitest';
import { SHORT_VARIETIES } from '@/lib/shortVarieties';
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
import fishBackup from '@/scripts/fish-data-backup.json';
import { articlesDatabase } from '@/app/aprende/articlesData';
import { validateExactCanonicals, validateSitemapCorrespondence } from '@/scripts/audit-seo';

const RECOVERED_ROUTE_FILES = [
  'app/peces/page.tsx',
  'app/peces/[slug]/page.tsx',
  'app/aprende/page.tsx',
  'app/aprende/[articleId]/page.tsx',
  'app/calculadoras/page.tsx',
  'app/compatibilidad/page.tsx',
  'app/diagnostico/page.tsx',
  'app/faq/page.tsx',
  'app/glosario/page.tsx',
  'app/trucos-y-ahorro/page.tsx',
];

const RECOVERED_SECTIONS = [
  '/peces',
  '/aprende',
  '/calculadoras',
  '/compatibilidad',
  '/diagnostico',
  '/faq',
  '/glosario',
  '/trucos-y-ahorro',
];

/** 8 páginas propias + 8 secciones + 35 fichas de Peces + 20 guías. */
const EXPECTED_INDEXABLE = 71;

describe('SEO Technical - Etapa 01 (Inicio) Canonical, Sitemap & Recovered Routes', () => {
  describe('Sitemap integrity (Etapa 02.1)', () => {
    it('debe generar exactamente las 71 URLs indexables únicas y válidas', async () => {
      const urls = (await sitemap()).map((i) => i.url);
      const expected = [
        '/', '/sobre-nosotros', '/contacto', '/seguridad', '/privacidad', '/terminos', '/cookies', '/avisos',
        ...RECOVERED_SECTIONS,
        ...fishBackup.map((fish) => `/peces/${fish.id}`),
        ...articlesDatabase.map((article) => `/aprende/${article.id}`),
      ].map((route) => `https://pezcode.me${route}`);

      expect(urls.length).toBe(EXPECTED_INDEXABLE);
      expect(new Set(urls).size).toBe(urls.length);
      expect([...urls].sort()).toEqual(expected.sort());
    });

    it('las fichas de /peces se declaran canónicas a sí mismas', async () => {
      const { generateMetadata } = await import('@/app/peces/[slug]/page');
      for (const slug of ['betta', 'platy', 'cory', 'oscar']) {
        const metadata = await generateMetadata({ params: Promise.resolve({ slug }) });
        expect(metadata.alternates?.canonical).toBe(`https://pezcode.me/peces/${slug}`);
      }
    });

    it('el antiguo buscador lleva a Peces', () => {
      expect(fs.existsSync(path.join(process.cwd(), 'app/buscador'))).toBe(false);
      const rules = fs.readFileSync(path.join(process.cwd(), 'public/_redirects'), 'utf8').split('\n');
      expect(rules).toEqual(expect.arrayContaining(['/buscador /peces 301', '/buscador/ /peces 301']));
    });

    it('el antiguo Atlas ya no existe y sus direcciones llevan a Peces', () => {
      expect(fs.existsSync(path.join(process.cwd(), 'app/atlas'))).toBe(false);
      const rules = fs.readFileSync(path.join(process.cwd(), 'public/_redirects'), 'utf8').split('\n');
      expect(rules).toEqual(expect.arrayContaining(['/atlas /peces 301', '/atlas/ /peces 301', '/atlas/* /peces/:splat 301']));
    });

    it('todas las rutas recuperadas están activas y ninguna redirección las oculta', () => {
      for (const relPath of RECOVERED_ROUTE_FILES) {
        expect(fs.existsSync(path.join(process.cwd(), relPath)), `Falta ${relPath}`).toBe(true);
      }
      const rules = fs
        .readFileSync(path.join(process.cwd(), 'public/_redirects'), 'utf8')
        .split('\n')
        .filter((line) => line.trim() && !line.startsWith('#'));
      for (const section of RECOVERED_SECTIONS) {
        expect(rules.some((rule) => rule.split(' ')[0].replace(/\/$/, '') === section)).toBe(false);
      }
      const sources = new Set(rules.map((rule) => rule.split(' ')[0].replace(/\/$/, '')));
      for (const fish of fishBackup) expect(sources.has(`/peces/${fish.id}`), fish.id).toBe(false);
    });

    it('las direcciones de las 31 variedades que tuvieron página llevan a la ficha de su especie', () => {
      const rules = fs.readFileSync(path.join(process.cwd(), 'public/_redirects'), 'utf8').split('\n');
      const moved = rules.filter((rule) => /^\/peces\/[a-z-]+ /.test(rule));
      expect(moved).toHaveLength(31);
      for (const rule of moved) {
        const [from, to, status] = rule.split(' ');
        const variety = SHORT_VARIETIES.find((item) => `/peces/${item.id}` === from);
        expect(to).toBe(`/peces/${variety?.speciesId}#${variety?.id}`);
        expect(status).toBe('301');
        expect(rules).toEqual(expect.arrayContaining([`${from}/ ${to} 301`, `${from.replace('/peces/', '/atlas/')} ${to} 301`]));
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
        fs.mkdirSync(path.join(tempDir, 'peces'), { recursive: true });

        fs.writeFileSync(
          path.join(tempDir, 'index.html'),
          '<html><head><link rel="canonical" href="https://pezcode.me/" /></head></html>'
        );
        fs.writeFileSync(
          path.join(tempDir, 'peces', 'betta.html'),
          '<html><head><link rel="canonical" href="https://pezcode.me/peces/betta" /></head></html>'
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
          path.join(tempDir, 'peces', 'guppy.html'),
          '<html><head><link rel="canonical" href="https://pezcode.me/peces/betta" /></head></html>'
        );
        const crossRes = validateExactCanonicals(tempDir);
        expect(crossRes.valid).toBe(false);
        expect(
          crossRes.errors.some(
            (e) => e.includes('Canonical cruzado o discrepante') || e.includes('duplicada')
          )
        ).toBe(true);

        fs.writeFileSync(
          path.join(tempDir, 'peces', 'cory.html'),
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
        fs.mkdirSync(path.join(tempDir, 'peces'), { recursive: true });

        fs.writeFileSync(
          path.join(tempDir, 'index.html'),
          '<html><head><link rel="canonical" href="https://pezcode.me/" /></head></html>'
        );
        fs.writeFileSync(
          path.join(tempDir, 'peces', 'betta.html'),
          '<html><head><link rel="canonical" href="https://pezcode.me/peces/betta" /></head></html>'
        );

        const validSitemap =
          '<urlset><url><loc>https://pezcode.me/</loc></url><url><loc>https://pezcode.me/peces/betta</loc></url></urlset>';
        fs.writeFileSync(path.join(tempDir, 'sitemap.xml'), validSitemap);

        const validRes = validateSitemapCorrespondence(tempDir);
        expect(validRes.valid).toBe(true);
        expect(validRes.errors).toEqual([]);

        const orphanSitemap =
          '<urlset><url><loc>https://pezcode.me/</loc></url><url><loc>https://pezcode.me/peces/betta</loc></url><url><loc>https://pezcode.me/peces/404-fantasma</loc></url></urlset>';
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

    it('si el directorio out/ ya fue generado, debe cumplir correspondencia exacta de las páginas indexables', () => {
      const outPath = path.join(process.cwd(), 'out');
      if (fs.existsSync(outPath) && fs.existsSync(path.join(outPath, 'index.html'))) {
        const canonicalRes = validateExactCanonicals(outPath);
        expect(canonicalRes.valid).toBe(true);
        expect(canonicalRes.errors).toEqual([]);
        expect(canonicalRes.indexableCount).toBe(EXPECTED_INDEXABLE);

        const sitemapRes = validateSitemapCorrespondence(outPath);
        expect(sitemapRes.valid).toBe(true);
        expect(sitemapRes.errors).toEqual([]);
        expect(sitemapRes.sitemapCount).toBe(EXPECTED_INDEXABLE);
        expect(sitemapRes.indexableCount).toBe(EXPECTED_INDEXABLE);
      }
    });
  });
});
