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
});

