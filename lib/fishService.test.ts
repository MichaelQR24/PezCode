import { describe, it, expect } from 'vitest';
import {
    isValidDbFish,
    mapDbToFish,
    reconcileFishCatalog,
    fallbackFishList,
    getAllFish,
    getFishById,
    DbFish
} from './fishService';

describe('fishService - Catalog Resilience & Reconciliation', () => {
    describe('isValidDbFish', () => {
        it('debe validar positivamente un registro válido de pez', () => {
            const validFish: DbFish = {
                id: 'betta',
                title: 'Pez Betta',
                scientific: 'Betta splendens'
            };
            expect(isValidDbFish(validFish)).toBe(true);
        });

        it('debe rechazar null, undefined, primitivos o arrays', () => {
            expect(isValidDbFish(null)).toBe(false);
            expect(isValidDbFish(undefined)).toBe(false);
            expect(isValidDbFish('betta')).toBe(false);
            expect(isValidDbFish(123)).toBe(false);
            expect(isValidDbFish([])).toBe(false);
        });

        it('debe rechazar objetos con id, title o scientific vacíos o ausentes', () => {
            expect(isValidDbFish({ id: '', title: 'Betta', scientific: 'Betta splendens' })).toBe(false);
            expect(isValidDbFish({ id: 'betta', title: '  ', scientific: 'Betta splendens' })).toBe(false);
            expect(isValidDbFish({ id: 'betta', title: 'Betta', scientific: '' })).toBe(false);
            expect(isValidDbFish({ id: 'betta' })).toBe(false);
        });
    });

    describe('mapDbToFish', () => {
        it('debe mapear correctamente y proveer defaults seguros cuando faltan campos opcionales', () => {
            const mapped = mapDbToFish({
                id: 'test-fish',
                title: 'Pez Test',
                scientific: 'Species testus'
            });

            expect(mapped.id).toBe('test-fish');
            expect(mapped.title).toBe('Pez Test');
            expect(mapped.scientific).toBe('Species testus');
            expect(mapped.origin).toBe('Desconocido');
            expect(mapped.params.temp).toBe('22°C - 28°C');
            expect(mapped.params.ph).toBe('6.5 - 7.5');
            expect(mapped.difficulty).toBe('Intermedio');
        });
    });

    describe('reconcileFishCatalog', () => {
        it('debe retornar exactamente las 66 especies de respaldo si dbData es un array vacío', () => {
            const result = reconcileFishCatalog([]);
            expect(result.length).toBe(66);
            expect(result.map(f => f.id)).toContain('betta');
            expect(result.map(f => f.id)).toContain('ancistrus');
            expect(result.map(f => f.id)).toContain('barbo-tigre');
        });

        it('debe preservar las 66 especies completas aunque la base de datos devuelva un conjunto parcial', () => {
            const partialData = [
                {
                    id: 'betta',
                    title: 'Pez Betta Enriquecido',
                    scientific: 'Betta splendens',
                    popularity: 'Muy Alta'
                }
            ];

            const result = reconcileFishCatalog(partialData);
            expect(result.length).toBe(66);
            const betta = result.find(f => f.id === 'betta');
            expect(betta).toBeDefined();
            expect(betta?.title).toBe('Pez Betta Enriquecido');
            expect(betta?.popularity).toBe('Muy Alta');
            // Garantiza que otra especie no se haya perdido
            expect(result.find(f => f.id === 'corydoras-panda')).toBeDefined();
        });

        it('debe ignorar registros corruptos o nulos sin degradar las 66 especies de respaldo', () => {
            const corruptedData = [
                null,
                undefined,
                { id: '', title: 'Sin ID' },
                { id: 'corrupto', title: '' },
                { fake: true }
            ];

            const result = reconcileFishCatalog(corruptedData);
            expect(result.length).toBe(66);
            expect(result.find(f => f.id === 'betta')).toBeDefined();
        });

        it('debe preservar las imágenes y categorías existentes si el registro remoto las omite', () => {
            const partialUpdate = [
                {
                    id: 'barbo-tigre',
                    title: 'Barbo Tigre Actualizado',
                    scientific: 'Puntigrus tetrazona',
                    image: '',
                    category: ''
                }
            ];

            const result = reconcileFishCatalog(partialUpdate);
            const barbo = result.find(f => f.id === 'barbo-tigre');
            expect(barbo?.title).toBe('Barbo Tigre Actualizado');
            expect(barbo?.image).toBeTruthy();
            expect(barbo?.category).toBeTruthy();
        });
    });

    describe('getAllFish & getFishById resilient fallback', () => {
        it('debe retornar 66 especies en fallbackFishList', () => {
            expect(fallbackFishList.length).toBe(66);
        });

        it('getAllFish debe resolver exitosamente con al menos 66 especies', async () => {
            const fish = await getAllFish();
            expect(fish.length).toBeGreaterThanOrEqual(66);
        });

        it('getFishById debe retornar la especie correcta del catálogo', async () => {
            const betta = await getFishById('betta');
            expect(betta).not.toBeNull();
            expect(betta?.scientific).toBe('Betta splendens');
        });

        it('getFishById debe retornar null para un ID inexistente', async () => {
            const nonExistent = await getFishById('pez-inexistente-xyz-999');
            expect(nonExistent).toBeNull();
        });
    });
});

