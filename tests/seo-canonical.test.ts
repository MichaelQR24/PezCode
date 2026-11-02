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
            expect(uniqueUrls.size).toBe(urls.length); // Sin duplicados

            // Todas deben comenzar con https://pezcode.me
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
        it('validateExactCanonicals debe validar con éxito el directorio out/ sin errores ni canónicos cruzados', () => {
            const res = validateExactCanonicals();
            expect(res.valid).toBe(true);
            expect(res.errors).toEqual([]);
            expect(res.indexableCount).toBe(103);
        });

        it('validateSitemapCorrespondence debe confirmar correspondencia exacta 103 a 103 sin huérfanas', () => {
            const res = validateSitemapCorrespondence();
            expect(res.valid).toBe(true);
            expect(res.errors).toEqual([]);
            expect(res.sitemapCount).toBe(103);
            expect(res.indexableCount).toBe(103);
        });
    });
});
