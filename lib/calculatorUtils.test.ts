import { describe, it, expect } from 'vitest';
import { calculateVolume, calculateGravel, calculateHeaterPower, calculateCO2 } from './calculatorUtils';

describe('Calculator Utilities', () => {
    describe('calculateVolume', () => {
        it('debería calcular el volumen correcto para dimensiones estándar', () => {
            expect(calculateVolume(100, 40, 50)).toBe(200);
        });

        it('debería retornar 0 si alguna dimensión es 0 o negativa', () => {
            expect(calculateVolume(0, 40, 50)).toBe(0);
            expect(calculateVolume(100, -1, 50)).toBe(0);
        });
    });

    describe('calculateGravel', () => {
        it('debería calcular la grava para una capa de 5 cm por defecto', () => {
            expect(calculateGravel(100, 40)).toBeCloseTo(30, 5);
            expect(calculateGravel(60, 30)).toBeCloseTo(13.5, 5);
        });

        it('debería ajustarse a la profundidad indicada', () => {
            expect(calculateGravel(100, 40, 10)).toBeCloseTo(60, 5);
            expect(calculateGravel(100, 40, 0)).toBe(0);
        });

        it('debería retornar 0 si alguna dimensión es 0 o negativa', () => {
            expect(calculateGravel(0, 40)).toBe(0);
            expect(calculateGravel(100, -5)).toBe(0);
        });
    });

    describe('calculateHeaterPower', () => {
        it('debería retornar al menos 5W incluso para volúmenes pequeños', () => {
            expect(calculateHeaterPower(2)).toBe(5);
        });

        it('debería retornar el volumen redondeado hacia arriba como Watts', () => {
            expect(calculateHeaterPower(100.2)).toBe(101);
        });

        it('debería retornar 0 para volúmenes de 0 o negativos', () => {
            expect(calculateHeaterPower(0)).toBe(0);
            expect(calculateHeaterPower(-10)).toBe(0);
        });
    });

    describe('calculateCO2', () => {
        it('debería calcular el nivel de CO2 basado en pH y KH', () => {
            // pH 7, KH 4 -> 3 * 4 * 10^(7-7) = 12 * 1 = 12
            expect(calculateCO2(7, 4)).toBeCloseTo(12, 1);

            // pH 6.7, KH 4 -> 3 * 4 * 10^(7-6.7) = 12 * 10^0.3 = 12 * 1.995 = 23.94
            expect(calculateCO2(6.7, 4)).toBeCloseTo(23.94, 1);
        });

        it('debería retornar 0 si pH o KH son 0 o negativos', () => {
            expect(calculateCO2(0, 4)).toBe(0);
            expect(calculateCO2(7, 0)).toBe(0);
            expect(calculateCO2(-1, 4)).toBe(0);
        });

        it('debería manejar valores extremos de pH', () => {
            // pH muy alto (muy básico) -> CO2 casi 0
            expect(calculateCO2(10, 4)).toBeLessThan(1);
            // pH muy bajo (muy ácido) -> CO2 muy alto
            expect(calculateCO2(4, 4)).toBeGreaterThan(1000);
        });
    });
});
