import fs from 'fs';
import path from 'path';
import { describe, it, expect } from 'vitest';
import sitemap from '@/app/sitemap';
import { metadata as homeMetadata } from '@/app/page';
import { metadata as atlasMetadata } from '@/app/atlas/page';
import { metadata as aprendeMetadata } from '@/app/aprende/page';
import { metadata as compatibilidadMetadata } from '@/app/compatibilidad/page';
import { metadata as calculadorasMetadata } from '@/app/calculadoras/page';
import { metadata as buscadorMetadata } from '@/app/buscador/page';
import { metadata as trucosMetadata } from '@/app/trucos-y-ahorro/page';
import { metadata as glosarioMetadata } from '@/app/glosario/page';
import { metadata as faqMetadata } from '@/app/faq/page';
import { metadata as privacidadMetadata } from '@/app/privacidad/page';
import { metadata as terminosMetadata } from '@/app/terminos/page';
import { metadata as cookiesMetadata } from '@/app/cookies/page';
import { metadata as avisosMetadata } from '@/app/avisos/page';
import { metadata as seguridadMetadata } from '@/app/seguridad/page';
import { metadata as contactoMetadata } from '@/app/contacto/page';
import { metadata as sobreNosotrosMetadata } from '@/app/sobre-nosotros/page';
import { validateExactCanonicals, validateSitemapCorrespondence } from '@/scripts/audit-seo';

describe('SEO Technical - Canonical & Sitemap Audits', () => {
    describe('Sitemap integrity', () => {
        it('debe generar al menos 103 URLs indexables únicas y válidas', async () => {
            const items = await sitemap();
            expect(items.length).toBeGreaterThanOrEqual(103);

            const urls = items.map(i => i.url);
            const uniqueUrls = new Set(urls);
            expect(uniqueUrls.size).toBe(urls.length);

            for (const url of urls) {
                expect(url.startsWith('https://pezcode.me')).toBe(true);
            }
        });

        it('debe contener las 66 especies del Atlas en el sitemap', async () => {
            const items = await sitemap();
            const atlasItems = items.filter(i => i.url.startsWith('https://pezcode.me/atlas/'));
            expect(atlasItems.length).toBe(66);
        });

        it('debe contener las 20 guías de aprende en el sitemap', async () => {
            const items = await sitemap();
            const guideItems = items.filter(i => i.url.startsWith('https://pezcode.me/aprende/'));
            expect(guideItems.length).toBe(20);
        });
    });

    describe('Canonical URLs in metadata', () => {
        it('app/layout.tsx no debe forzar canonical global a la raíz (evitando herencia errónea)', async () => {
            const { metadata } = await import('@/app/layout');
            expect(metadata.alternates?.canonical).toBeUndefined();
        });

        it('las páginas principales deben declarar su canonical específico no nulo y diferente de home', () => {
            expect(homeMetadata.alternates?.canonical).toBe('https://pezcode.me/');
            expect(atlasMetadata.alternates?.canonical).toBe('https://pezcode.me/atlas');
            expect(aprendeMetadata.alternates?.canonical).toBe('https://pezcode.me/aprende');
            expect(compatibilidadMetadata.alternates?.canonical).toBe('https://pezcode.me/compatibilidad');
            expect(calculadorasMetadata.alternates?.canonical).toBe('https://pezcode.me/calculadoras');
            expect(buscadorMetadata.alternates?.canonical).toBe('https://pezcode.me/buscador');
            expect(trucosMetadata.alternates?.canonical).toBe('https://pezcode.me/trucos-y-ahorro');
            expect(glosarioMetadata.alternates?.canonical).toBe('https://pezcode.me/glosario');
            expect(faqMetadata.alternates?.canonical).toBe('https://pezcode.me/faq');
            expect(contactoMetadata.alternates?.canonical).toBe('https://pezcode.me/contacto');
            expect(sobreNosotrosMetadata.alternates?.canonical).toBe('https://pezcode.me/sobre-nosotros');
        });

        it('las páginas legales deben declarar canonical específico', () => {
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

                // 1. Fixtures válidos
                fs.writeFileSync(path.join(tempDir, 'index.html'), '<html><head><link rel="canonical" href="https://pezcode.me/" /></head></html>');
                fs.writeFileSync(path.join(tempDir, 'atlas', 'betta.html'), '<html><head><link rel="canonical" href="https://pezcode.me/atlas/betta" /></head></html>');
                fs.writeFileSync(path.join(tempDir, '404.html'), '<html><head><meta name="robots" content="noindex" /></head></html>');

                const validRes = validateExactCanonicals(tempDir);
                expect(validRes.valid).toBe(true);
                expect(validRes.errors).toEqual([]);
                expect(validRes.indexableCount).toBe(2);

                // 2. Inyección negativa de canonical cruzado
                fs.writeFileSync(path.join(tempDir, 'atlas', 'guppy.html'), '<html><head><link rel="canonical" href="https://pezcode.me/atlas/betta" /></head></html>');
                const crossRes = validateExactCanonicals(tempDir);
                expect(crossRes.valid).toBe(false);
                expect(crossRes.errors.some(e => e.includes('Canonical cruzado o discrepante') || e.includes('duplicada'))).toBe(true);

                // 3. Inyección de canonical faltante
                fs.writeFileSync(path.join(tempDir, 'atlas', 'cory.html'), '<html><head><title>Sin canonical</title></head></html>');
                const missingRes = validateExactCanonicals(tempDir);
                expect(missingRes.valid).toBe(false);
                expect(missingRes.errors.some(e => e.includes('Falta etiqueta <link rel="canonical">'))).toBe(true);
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

                fs.writeFileSync(path.join(tempDir, 'index.html'), '<html><head><link rel="canonical" href="https://pezcode.me/" /></head></html>');
                fs.writeFileSync(path.join(tempDir, 'atlas', 'betta.html'), '<html><head><link rel="canonical" href="https://pezcode.me/atlas/betta" /></head></html>');

                const validSitemap = '<urlset><url><loc>https://pezcode.me/</loc></url><url><loc>https://pezcode.me/atlas/betta</loc></url></urlset>';
                fs.writeFileSync(path.join(tempDir, 'sitemap.xml'), validSitemap);

                const validRes = validateSitemapCorrespondence(tempDir);
                expect(validRes.valid).toBe(true);
                expect(validRes.errors).toEqual([]);

                const orphanSitemap = '<urlset><url><loc>https://pezcode.me/</loc></url><url><loc>https://pezcode.me/atlas/betta</loc></url><url><loc>https://pezcode.me/atlas/404-fantasma</loc></url></urlset>';
                fs.writeFileSync(path.join(tempDir, 'sitemap.xml'), orphanSitemap);

                const orphanRes = validateSitemapCorrespondence(tempDir);
                expect(orphanRes.valid).toBe(false);
                expect(orphanRes.errors.some(e => e.includes('sin página indexable correspondiente'))).toBe(true);
            } finally {
                if (fs.existsSync(tempDir)) {
                    fs.rmSync(tempDir, { recursive: true, force: true });
                }
            }
        });

        it('si el directorio out/ ya fue generado, debe cumplir la correspondencia completa de las 103 páginas', () => {
            const outPath = path.join(process.cwd(), 'out');
            if (fs.existsSync(outPath) && fs.existsSync(path.join(outPath, 'index.html'))) {
                const canonicalRes = validateExactCanonicals(outPath);
                expect(canonicalRes.valid).toBe(true);
                expect(canonicalRes.errors).toEqual([]);
                expect(canonicalRes.indexableCount).toBe(103);

                const sitemapRes = validateSitemapCorrespondence(outPath);
                expect(sitemapRes.valid).toBe(true);
                expect(sitemapRes.errors).toEqual([]);
                expect(sitemapRes.sitemapCount).toBe(103);
                expect(sitemapRes.indexableCount).toBe(103);
            }
        });
    });
});
