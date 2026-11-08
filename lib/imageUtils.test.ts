import { describe, it, expect } from 'vitest';
import { getOptimizedCloudinaryUrl } from './imageUtils';

describe('imageUtils - Cloudinary optimization', () => {
    it('debe devolver la imagen por defecto si la URL es nula, vacía o indefinida', () => {
        expect(getOptimizedCloudinaryUrl(null)).toBe('/pezcode_banner.png');
        expect(getOptimizedCloudinaryUrl(undefined)).toBe('/pezcode_banner.png');
        expect(getOptimizedCloudinaryUrl('')).toBe('/pezcode_banner.png');
    });

    it('debe devolver URLs locales o externas intactas', () => {
        expect(getOptimizedCloudinaryUrl('/local-image.jpg')).toBe('/local-image.jpg');
        expect(getOptimizedCloudinaryUrl('https://example.com/fish.png')).toBe('https://example.com/fish.png');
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

    it('no debe duplicar transformaciones si la URL ya contiene parámetros de optimización', () => {
        const alreadyOptimized = 'https://res.cloudinary.com/pezcode/image/upload/f_auto,q_auto,w_400,c_limit/v12345/ancistrus.png';
        expect(getOptimizedCloudinaryUrl(alreadyOptimized)).toBe(alreadyOptimized);
    });

    it('debe aplicar presets tipados correctamente', () => {
        const rawUrl = 'https://res.cloudinary.com/pezcode/image/upload/v12345/ancistrus.png';
        expect(getOptimizedCloudinaryUrl(rawUrl, 'thumbnail')).toBe('https://res.cloudinary.com/pezcode/image/upload/f_auto,q_auto,w_360,c_limit/v12345/ancistrus.png');
        expect(getOptimizedCloudinaryUrl(rawUrl, 'card')).toBe('https://res.cloudinary.com/pezcode/image/upload/f_auto,q_auto,w_440,c_limit/v12345/ancistrus.png');
        expect(getOptimizedCloudinaryUrl(rawUrl, 'hero')).toBe('https://res.cloudinary.com/pezcode/image/upload/f_auto,q_auto,w_800,c_limit/v12345/ancistrus.png');
        expect(getOptimizedCloudinaryUrl(rawUrl, 'heroMobile')).toBe('https://res.cloudinary.com/pezcode/image/upload/f_auto,q_auto,w_640,c_limit/v12345/ancistrus.png');
        expect(getOptimizedCloudinaryUrl(rawUrl, 'mini')).toBe('https://res.cloudinary.com/pezcode/image/upload/f_auto,q_auto,w_160,c_limit/v12345/ancistrus.png');
    });

    it('debe normalizar una URL existente cuando se solicita un preset diferente', () => {
        const existingUrl = 'https://res.cloudinary.com/pezcode/image/upload/f_auto,q_auto,w_1200,c_limit/v12345/ancistrus.png';
        const updated = getOptimizedCloudinaryUrl(existingUrl, 'thumbnail');
        expect(updated).toBe('https://res.cloudinary.com/pezcode/image/upload/f_auto,q_auto,w_360,c_limit/v12345/ancistrus.png');
    });
});

