import { describe, it, expect } from 'vitest';
import {
    isValidDbFish,
    isVettedFishId,
    reconcileFishFields,
    reconcileFishCatalog,
    fallbackFishList,
    fallbackFishMap,
    getAllFish,
    getFishById,
    DbFish
} from './fishService';

describe('fishService - Catalog Resilience & Scientific Integrity', () => {
    describe('isValidDbFish & isVettedFishId', () => {
        it('debe validar positivamente un objeto que posea un ID no vacío', () => {
            const validFish: DbFish = {
                id: 'betta',
                title: 'Pez Betta',
                scientific: 'Betta splendens'
            };
            expect(isValidDbFish(validFish)).toBe(true);
        });

        it('debe rechazar null, undefined, primitivos, arrays o IDs vacíos', () => {
            expect(isValidDbFish(null)).toBe(false);
            expect(isValidDbFish(undefined)).toBe(false);
            expect(isValidDbFish('betta')).toBe(false);
            expect(isValidDbFish(123)).toBe(false);
            expect(isValidDbFish([])).toBe(false);
            expect(isValidDbFish({ id: '' })).toBe(false);
            expect(isValidDbFish({ id: '   ' })).toBe(false);
            expect(isValidDbFish({ title: 'Betta sin ID' })).toBe(false);
        });

        it('isVettedFishId debe reconocer las 66 especies curadas y rechazar IDs inesperados', () => {
            expect(isVettedFishId('betta')).toBe(true);
            expect(isVettedFishId('ancistrus')).toBe(true);
            expect(isVettedFishId('corydoras-panda')).toBe(true);
            expect(isVettedFishId('pez-tiburon-alienigena-999')).toBe(false);
            expect(isVettedFishId('')).toBe(false);
        });
    });

    describe('reconcileFishFields - Preservación de Parámetros Específicos sin Valores Inventados', () => {
        it('debe preservar los parámetros taxonómicos exactos del respaldo cuando Supabase omite params', () => {
            const bettaBackup = fallbackFishMap.get('betta')!;
            expect(bettaBackup).toBeDefined();

            // Supabase entrega título actualizado pero params nulo o ausente
            const dbBetta: DbFish = {
                id: 'betta',
                title: 'Pez Betta Enriquecido',
            };

            const reconciled = reconcileFishFields(bettaBackup, dbBetta);

            // Debe actualizar el título
            expect(reconciled.title).toBe('Pez Betta Enriquecido');
            // Debe PRESERVAR los parámetros exactos de Betta (24°C - 30°C), NO inventar genéricos 22-28°C
            expect(reconciled.params.temp).toBe(bettaBackup.params.temp);
            expect(reconciled.params.ph).toBe(bettaBackup.params.ph);
            expect(reconciled.params.gh).toBe(bettaBackup.params.gh);
            expect(reconciled.params.temp).not.toBe('22°C - 28°C');
        });

        it('debe realizar reconciliación campo por campo sin sobrescribir el objeto completo', () => {
            const coryBackup = fallbackFishMap.get('corydoras-panda')!;
            expect(coryBackup).toBeDefined();

            // Supabase actualiza únicamente la temperatura
            const dbCory: DbFish = {
                id: 'corydoras-panda',
                params: {
                    temp: '20°C - 24°C',
                    // ph y gh ausentes
                }
            };

            const reconciled = reconcileFishFields(coryBackup, dbCory);

            // Temperatura actualizada por DB
            expect(reconciled.params.temp).toBe('20°C - 24°C');
            // pH y GH preservados fielmente desde el respaldo de Corydoras Panda
            expect(reconciled.params.ph).toBe(coryBackup.params.ph);
            expect(reconciled.params.gh).toBe(coryBackup.params.gh);
        });

        it('no debe permitir cadenas vacías que pisen campos válidos del respaldo', () => {
            const barboBackup = fallbackFishMap.get('barbo-tigre')!;

            const dbBarbo: DbFish = {
                id: 'barbo-tigre',
                title: '   ', // Inválido / espacio en blanco
                image: '',    // Vacío
                origin: '',   // Vacío
            };

            const reconciled = reconcileFishFields(barboBackup, dbBarbo);

            expect(reconciled.title).toBe(barboBackup.title);
            expect(reconciled.image).toBe(barboBackup.image);
            expect(reconciled.origin).toBe(barboBackup.origin);
        });
    });

    describe('reconcileFishCatalog - Integridad Editorial y Control de Publicación', () => {
        it('debe retornar exactamente las 66 especies curadas cuando la base de datos es un array vacío', () => {
            const result = reconcileFishCatalog([]);
            expect(result.length).toBe(66);
            expect(result.map(f => f.id)).toContain('betta');
            expect(result.map(f => f.id)).toContain('ancistrus');
            expect(result.map(f => f.id)).toContain('barbo-tigre');
        });

        it('REGLA CRÍTICA: NO debe añadir silenciosamente IDs inesperados no curados editorialmente', () => {
            const dataWithUnexpectedSpecies = [
                {
                    id: 'betta',
                    title: 'Pez Betta Curado'
                },
                {
                    id: 'pez-fantasma-no-aprobado',
                    title: 'Pez Fantasma',
                    scientific: 'Ghostus fishus'
                },
                {
                    id: 'tiburon-blanco-infiltrado',
                    title: 'Gran Tiburón Blanco'
                }
            ];

            const result = reconcileFishCatalog(dataWithUnexpectedSpecies);

            // El catálogo debe mantenerse estrictamente en 66 especies curadas
            expect(result.length).toBe(66);
            expect(result.find(f => f.id === 'pez-fantasma-no-aprobado')).toBeUndefined();
            expect(result.find(f => f.id === 'tiburon-blanco-infiltrado')).toBeUndefined();

            // La especie curada sí se reconcilió
            const betta = result.find(f => f.id === 'betta');
            expect(betta?.title).toBe('Pez Betta Curado');
        });

        it('debe ignorar registros corruptos sin degradar ninguna de las 66 especies', () => {
            const corruptedData = [
                null,
                undefined,
                { id: '' },
                { id: '   ' },
                { noId: true },
                12345
            ];

            const result = reconcileFishCatalog(corruptedData);
            expect(result.length).toBe(66);
            expect(result.find(f => f.id === 'betta')).toBeDefined();
        });
    });

    describe('getAllFish & getFishById - Coherencia Global', () => {
        it('fallbackFishList debe contener exactamente 66 especies taxonómicas', () => {
            expect(fallbackFishList.length).toBe(66);
        });

        it('getAllFish debe resolver siempre con exactamente al menos 66 especies', async () => {
            const fish = await getAllFish();
            expect(fish.length).toBe(66);
        });

        it('getFishById debe retornar la especie para IDs curados', async () => {
            const betta = await getFishById('betta');
            expect(betta).not.toBeNull();
            expect(betta?.scientific).toBe('Betta splendens');
            expect(betta?.params.temp).toBeTruthy();
        });

        it('getFishById debe retornar null para IDs no curados o inexistentes', async () => {
            const nonExistent = await getFishById('pez-inexistente-xyz-999');
            expect(nonExistent).toBeNull();

            const emptyId = await getFishById('');
            expect(emptyId).toBeNull();
        });
    });
});
