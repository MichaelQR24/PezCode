import { describe, it, expect } from 'vitest';
import { existsSync } from 'node:fs';
import fishBackup from '../scripts/fish-data-backup.json';
import {
    getSpeciesImageAlt,
    getSpeciesImageSrc,
    isAiSpeciesImage,
    getSpeciesShareImageUrl,
    extractCloudinaryPublicId,
    getAbsoluteImageUrl,
    getOptimizedCloudinaryUrl,
    resolveLocalSpeciesImage,
    type CloudinaryPreset,
    type CloudinaryTransformOptions,
} from './imageUtils';
import { LOCAL_IMAGE_MANIFEST, PUBLIC_ID_TO_SPECIES_ID, type LocalImageVariant } from './localImageManifest';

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
            const multiSegmentUrl = 'https://res.cloudinary.com/duzblxx5e/image/upload/w_500/c_limit/f_auto/v1766699106/pez_de_prueba.png';
            const normalized = getOptimizedCloudinaryUrl(multiSegmentUrl, 'card');
            expect(normalized).toBe('https://res.cloudinary.com/duzblxx5e/image/upload/f_auto,q_auto,w_440,c_limit/v1766699106/pez_de_prueba.png');
        });

        it('debe eliminar parámetros de efectos obsoletos como e_blur o e_sharpen al normalizar', () => {
            const blurredUrl = 'https://res.cloudinary.com/duzblxx5e/image/upload/e_blur:1000,q_1,f_auto,w_50/v1766627618/pez_de_prueba.png';
            const normalizedHero = getOptimizedCloudinaryUrl(blurredUrl, 'hero');
            expect(normalizedHero).toBe('https://res.cloudinary.com/duzblxx5e/image/upload/f_auto,q_auto,w_800,c_limit/v1766627618/pez_de_prueba.png');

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

const AI_IMAGE_IDS = [
    'ancistrus', 'arlequin', 'barbo-tigre', 'betta', 'borrachito', 'borrachito-verdadero', 'cherry',
    'chupa-algas-chino', 'ciclido-limon', 'cory', 'corydoras-panda', 'corydoras-pimienta', 'corydoras-sterbai',
    'disco', 'escalar', 'falso-zorro-volador', 'goldfish', 'gourami-perla', 'guppy', 'guppy-endler',
    'killi-payaso', 'kuhli', 'locha-kuhli-negra', 'molly', 'neon-tetra', 'oscar', 'otocinclus',
    'otocinclus-zebra', 'pez-hacha', 'platy', 'ramirezi', 'sae', 'swordtail', 'zebra',
];

describe('imageUtils - resolución de imágenes locales', () => {
    const bettaUrl = 'https://res.cloudinary.com/duzblxx5e/image/upload/v1766706766/pezbetta_blvsvx.png';
    const availableBetta = { ...LOCAL_IMAGE_MANIFEST.betta, available: true };

    it('cubre las 66 especies del respaldo con ambas claves y archivos locales de cada imagen disponible', () => {
        expect(fishBackup).toHaveLength(66);
        expect(Object.keys(LOCAL_IMAGE_MANIFEST)).toHaveLength(66);
        expect(Object.keys(PUBLIC_ID_TO_SPECIES_ID)).toHaveLength(66);

        for (const { id, image } of fishBackup) {
            const publicId = new URL(image).pathname.split('/upload/')[1]
                .replace(/^v\d+\//, '').replace(/\.[^/.]+$/, '').toLowerCase();
            const isReady = AI_IMAGE_IDS.includes(id);
            expect(LOCAL_IMAGE_MANIFEST[id]).toEqual({
                speciesId: id,
                cloudinaryPublicId: publicId,
                available: isReady,
                ...(isReady && { aiGenerated: true, sourceHash: expect.any(String) }),
                variants: {
                    hero: `/images/species/${id}-hero.webp`,
                    card: `/images/species/${id}-card.webp`,
                    mini: `/images/species/${id}-mini.webp`,
                },
            });
            if (isReady) {
                for (const file of Object.values(LOCAL_IMAGE_MANIFEST[id].variants)) {
                    expect(existsSync(`public${file}`), file).toBe(true);
                }
            }
            expect(PUBLIC_ID_TO_SPECIES_ID[publicId]).toBe(id);
        }
    });

    it.each([
        ['Fish.PNG', 'fish'],
        ['v123/Fish.JPG', 'fish'],
        ['w_200,c_fit/e_sharpen/Fish.webp', 'fish'],
        ['w_200/catalogo/Sudamerica/Fish.AVIF?cache=1#image', 'catalogo/sudamerica/fish'],
        ['t_named/v123/Catalogo/Sudamerica/Fish.png', 'catalogo/sudamerica/fish'],
    ])('extrae el public ID de %s', (path, expected) => {
        expect(extractCloudinaryPublicId(`https://res.cloudinary.com/pezcode/image/upload/${path}`)).toBe(expected);
    });

    it('descarta rutas locales y URLs de otros orígenes', () => {
        expect(extractCloudinaryPublicId('/images/species/betta-hero.webp')).toBeNull();
        expect(extractCloudinaryPublicId('https://example.com/res.cloudinary.com/pezcode/image/upload/Fish.png')).toBeNull();
    });

    const variants: [CloudinaryPreset | CloudinaryTransformOptions | undefined, LocalImageVariant][] = [
        ['hero', 'hero'],
        ['heroMobile', 'hero'],
        ['card', 'card'],
        ['thumbnail', 'card'],
        ['mini', 'mini'],
        [{ width: 220 }, 'mini'],
        [{ width: 221 }, 'card'],
        [{ width: 480 }, 'card'],
        [{ width: 481 }, 'hero'],
        [{ quality: 80 }, 'hero'],
        [undefined, 'hero'],
    ];

    it.each(variants)('resuelve %j a la variante %s por especie y URL', (options, variant) => {
        const manifest = { betta: availableBetta };
        const expected = `/images/species/betta-${variant}.webp`;
        expect(resolveLocalSpeciesImage('betta', options, manifest)).toBe(expected);
        expect(resolveLocalSpeciesImage(bettaUrl, options, manifest)).toBe(expected);
    });

    it('devuelve null para imágenes ausentes o no disponibles', () => {
        expect(resolveLocalSpeciesImage(null)).toBeNull();
        expect(resolveLocalSpeciesImage('desconocida')).toBeNull();
        expect(resolveLocalSpeciesImage('betta', 'hero', { betta: { ...LOCAL_IMAGE_MANIFEST.betta, available: false } })).toBeNull();
        expect(resolveLocalSpeciesImage(bettaUrl, 'hero', {})).toBeNull();
    });

    it('prefiere la imagen local disponible y construye la URL absoluta', () => {
        const originalBetta = LOCAL_IMAGE_MANIFEST.betta;
        LOCAL_IMAGE_MANIFEST.betta = availableBetta;
        try {
            expect(getOptimizedCloudinaryUrl(bettaUrl, 'card')).toBe('/images/species/betta-card.webp');
            expect(getAbsoluteImageUrl(bettaUrl, 'mini')).toBe('https://pezcode.me/images/species/betta-mini.webp');
        } finally {
            LOCAL_IMAGE_MANIFEST.betta = originalBetta;
        }
    });

    it('usa el origen indicado para rutas locales y conserva URLs absolutas', () => {
        expect(getAbsoluteImageUrl('/images/species/betta-hero.webp', undefined, 'https://preview.example/'))
            .toBe('https://preview.example/images/species/betta-hero.webp');
        expect(getAbsoluteImageUrl(null)).toBe('https://pezcode.me/pezcode_banner.png');
        expect(getAbsoluteImageUrl('https://example.com/fish.png')).toBe('https://example.com/fish.png');
        expect(getAbsoluteImageUrl(bettaUrl, 'hero')).toBe('https://pezcode.me/images/species/betta-hero.webp');
    });
});

describe('getSpeciesImageSrc', () => {
    it('nunca devuelve una foto perdida de Cloudinary para ninguna especie del catálogo', () => {
        for (const fish of fishBackup) {
            const isReady = AI_IMAGE_IDS.includes(fish.id);
            expect(getSpeciesImageSrc(fish.image, 'card'), fish.id).toBe(isReady ? `/images/species/${fish.id}-card.webp` : null);
            expect(getSpeciesShareImageUrl(fish.image), fish.id).toBe(
                isReady ? `https://pezcode.me/images/species/${fish.id}-hero.webp` : 'https://pezcode.me/pezcode_banner.png'
            );
        }
    });

    it('usa la foto local en cuanto la especie se marca como disponible', () => {
        const betta = fishBackup.find((fish) => fish.id === 'betta');
        const original = LOCAL_IMAGE_MANIFEST.betta;
        LOCAL_IMAGE_MANIFEST.betta = { ...original, available: true };
        try {
            expect(getSpeciesImageSrc(betta?.image, 'card')).toBe('/images/species/betta-card.webp');
            expect(getSpeciesShareImageUrl(betta?.image)).toBe('https://pezcode.me/images/species/betta-hero.webp');
        } finally {
            LOCAL_IMAGE_MANIFEST.betta = original;
        }
    });

    it('rotula como IA solo las imágenes publicadas creadas con IA', () => {
        expect(isAiSpeciesImage('betta')).toBe(true);
        expect(isAiSpeciesImage('desconocida')).toBe(false);
        expect(getSpeciesImageAlt('betta', 'Betta Splendens')).toBe('Betta Splendens, imagen creada con IA');
        expect(getSpeciesImageAlt('desconocida', 'Pez sin imagen')).toBe('Pez sin imagen');
    });

    it('conserva otras imágenes y tolera valores vacíos', () => {
        expect(getSpeciesImageSrc(undefined)).toBeNull();
        expect(getSpeciesImageSrc('  ')).toBeNull();
        expect(getSpeciesImageSrc('/images/otra.webp', 'card')).toBe('/images/otra.webp');
    });
});
