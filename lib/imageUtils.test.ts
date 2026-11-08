import { describe, it, expect } from 'vitest';
import { getOptimizedCloudinaryUrl } from './imageUtils';

describe('imageUtils - Cloudinary optimization & normalization', () => {
    it('debe devolver la imagen por defecto si la URL es nula, vacía o indefinida', () => {
        expect(getOptimizedCloudinaryUrl(null)).toBe('/pezcode_banner.png');
        expect(getOptimizedCloudinaryUrl(undefined)).toBe('/pezcode_banner.png');
        expect(getOptimizedCloudinaryUrl('')).toBe('/pezcode_banner.png');
        expect(getOptimizedCloudinaryUrl('   ')).toBe('/pezcode_banner.png');
    });

    it('debe devolver URLs locales o externas intactas', () => {
        expect(getOptimizedCloudinaryUrl('/local-image.jpg')).toBe('/local-image.jpg');
        expect(getOptimizedCloudinaryUrl('https://example.com/fish.png')).toBe('https://example.com/fish.png');
        expect(getOptimizedCloudinaryUrl('https://images.unsplash.com/photo-123')).toBe('https://images.unsplash.com/photo-123');
    });

    it('debe inyectar transformaciones f_auto, q_auto, w_800, c_limit por defecto en URLs de Cloudinary', () => {
        const rawUrl = 'https://res.cloudinary.com/pezcode/image/upload/v12345/ancistrus.png';
        const optimized = getOptimizedCloudinaryUrl(rawUrl);
        expect(optimized).toBe('https://res.cloudinary.com/pezcode/image/upload/f_auto,q_auto,w_800,c_limit/v12345/ancistrus.png');
    });

    it('debe aceptar opciones personalizadas de width y quality', () => {
        const rawUrl = 'https://res.cloudinary.com/pezcode/image/upload/v12345/ancistrus.png';
        const optimized = getOptimizedCloudinaryUrl(rawUrl, { width: 600, quality: 80 });
        expect(optimized).toBe('https://res.cloudinary.com/pezcode/image/upload/f_auto,q_80,w_600,c_limit/v12345/ancistrus.png');
    });

    it('no debe duplicar transformaciones si la URL ya contiene exactamente los parámetros objetivo', () => {
        const alreadyOptimized = 'https://res.cloudinary.com/pezcode/image/upload/f_auto,q_auto,w_440,c_limit/v12345/ancistrus.png';
        expect(getOptimizedCloudinaryUrl(alreadyOptimized, 'card')).toBe(alreadyOptimized);
    });

    it('debe aplicar presets tipados correctamente', () => {
        const rawUrl = 'https://res.cloudinary.com/pezcode/image/upload/v12345/ancistrus.png';
        expect(getOptimizedCloudinaryUrl(rawUrl, 'thumbnail')).toBe('https://res.cloudinary.com/pezcode/image/upload/f_auto,q_auto,w_360,c_limit/v12345/ancistrus.png');
        expect(getOptimizedCloudinaryUrl(rawUrl, 'card')).toBe('https://res.cloudinary.com/pezcode/image/upload/f_auto,q_auto,w_440,c_limit/v12345/ancistrus.png');
        expect(getOptimizedCloudinaryUrl(rawUrl, 'hero')).toBe('https://res.cloudinary.com/pezcode/image/upload/f_auto,q_auto,w_800,c_limit/v12345/ancistrus.png');
        expect(getOptimizedCloudinaryUrl(rawUrl, 'heroMobile')).toBe('https://res.cloudinary.com/pezcode/image/upload/f_auto,q_auto,w_640,c_limit/v12345/ancistrus.png');
        expect(getOptimizedCloudinaryUrl(rawUrl, 'mini')).toBe('https://res.cloudinary.com/pezcode/image/upload/f_auto,q_auto,w_160,c_limit/v12345/ancistrus.png');
    });

    describe('Normalización avanzada de URLs Cloudinary', () => {
        it('debe normalizar URLs con transformaciones previas simples', () => {
            const existingUrl = 'https://res.cloudinary.com/pezcode/image/upload/f_auto,q_auto,w_1200,c_limit/v12345/ancistrus.png';
            const updated = getOptimizedCloudinaryUrl(existingUrl, 'thumbnail');
            expect(updated).toBe('https://res.cloudinary.com/pezcode/image/upload/f_auto,q_auto,w_360,c_limit/v12345/ancistrus.png');
        });

        it('debe normalizar URLs con segmentos múltiples encadenados', () => {
            const multiSegmentUrl = 'https://res.cloudinary.com/duzblxx5e/image/upload/w_500/c_limit/f_auto/v1766699106/pezancistrus_h9u5pu.png';
            const normalized = getOptimizedCloudinaryUrl(multiSegmentUrl, 'card');
            expect(normalized).toBe('https://res.cloudinary.com/duzblxx5e/image/upload/f_auto,q_auto,w_440,c_limit/v1766699106/pezancistrus_h9u5pu.png');
        });

        it('debe eliminar parámetros de efectos obsoletos como e_blur o e_sharpen al normalizar', () => {
            const blurredUrl = 'https://res.cloudinary.com/duzblxx5e/image/upload/e_blur:1000,q_1,f_auto,w_50/v1766627618/pezguppy_kbotgb.png';
            const normalizedHero = getOptimizedCloudinaryUrl(blurredUrl, 'hero');
            expect(normalizedHero).toBe('https://res.cloudinary.com/duzblxx5e/image/upload/f_auto,q_auto,w_800,c_limit/v1766627618/pezguppy_kbotgb.png');

            const sharpenUrl = 'https://res.cloudinary.com/duzblxx5e/image/upload/e_sharpen,c_fill,w_300,h_200/v12345/barbo.jpg';
            const normalizedThumb = getOptimizedCloudinaryUrl(sharpenUrl, 'thumbnail');
            expect(normalizedThumb).toBe('https://res.cloudinary.com/duzblxx5e/image/upload/f_auto,q_auto,w_360,c_limit/v12345/barbo.jpg');
        });

        it('debe manejar correctamente diferentes extensiones de formato (.png, .jpg, .jpeg, .webp, .avif)', () => {
            const formats = ['png', 'jpg', 'jpeg', 'webp', 'avif'];
            formats.forEach(ext => {
                const url = `https://res.cloudinary.com/duzblxx5e/image/upload/v12345/especie.${ext}`;
                const result = getOptimizedCloudinaryUrl(url, 'card');
                expect(result).toBe(`https://res.cloudinary.com/duzblxx5e/image/upload/f_auto,q_auto,w_440,c_limit/v12345/especie.${ext}`);
            });
        });

        it('debe normalizar URLs de Cloudinary sin segmento de versión v\\d+/', () => {
            const urlWithoutVersion = 'https://res.cloudinary.com/duzblxx5e/image/upload/pezguppy.avif';
            expect(getOptimizedCloudinaryUrl(urlWithoutVersion, 'thumbnail')).toBe(
                'https://res.cloudinary.com/duzblxx5e/image/upload/f_auto,q_auto,w_360,c_limit/pezguppy.avif'
            );

            const transformedNoVersion = 'https://res.cloudinary.com/duzblxx5e/image/upload/w_200,c_fit/pezguppy.webp';
            expect(getOptimizedCloudinaryUrl(transformedNoVersion, 'hero')).toBe(
                'https://res.cloudinary.com/duzblxx5e/image/upload/f_auto,q_auto,w_800,c_limit/pezguppy.webp'
            );
        });

        it('debe preservar carpetas anidadas en el public ID', () => {
            const nestedUrl = 'https://res.cloudinary.com/duzblxx5e/image/upload/v9999/catalogo/sudamerica/siluriformes/ancistrus_macho.jpg';
            expect(getOptimizedCloudinaryUrl(nestedUrl, 'hero')).toBe(
                'https://res.cloudinary.com/duzblxx5e/image/upload/f_auto,q_auto,w_800,c_limit/v9999/catalogo/sudamerica/siluriformes/ancistrus_macho.jpg'
            );
        });
    });
});
